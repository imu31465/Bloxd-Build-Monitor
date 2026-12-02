# Changed — Bundle Modifications Report (Part 027 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `27 / 83` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/643.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/643.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2)

#### 19. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L243-L250` → after: `L590-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L590-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L590-L601) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L243-L250)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
-         const SV = new Float32Array(tV),
-           gV = new Uint16Array(pV, PV);
-         let jV = 0;
-         for (let ZV = 0; ZV < XV; ZV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = 4 * (XV + ZV * VV);
-             SV[jV] = (0, IV.e)(gV[PV]), SV[jV + 1] = (0, IV.e)(gV[PV + 1]), SV[jV + 2] = (0, IV.e)(gV[PV + 2]), LV.StoreLODInAlphaChannel ? SV[jV + 3] = fV : SV[jV + 3] = (0, IV.e)(gV[PV + 3]), jV += 4
+     }
+     const Go = {
+       position: 80,
+       render(UU) {
+         const oU = Oo.get(UU);
+         if (!oU) return null;
+         const yU = document.createElement("span");
+         return yU.className = "cm-completionDetail", yU.textContent = oU.knownType.get(oU.typeKey) || "\xa0", oU.whenVisible(yU, (() => {
+           const UU = oU.details();
+           if (UU) {
+             const qU = mU().displayPartsToString(UU.displayParts);
+             oU.knownType.set(oU.typeKey, qU), yU.textContent = qU || "\xa0"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L252` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L603) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L252)

```diff
-         return SV
+         })), yU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L254-L264` → after: `L605-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L605-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L605-L614) · [Before (L254-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L254-L264)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
-         if (LV.StoreLODInAlphaChannel) {
-           const SV = new Uint16Array(tV),
-             gV = new Uint16Array(pV, PV);
-           let jV = 0;
-           for (let PV = 0; PV < XV; PV++)
-             for (let XV = 0; XV < VV; XV++) {
-               const tV = 4 * (XV + PV * VV);
-               SV[jV] = gV[tV], SV[jV + 1] = gV[tV + 1], SV[jV + 2] = gV[tV + 2], SV[jV + 3] = (0, IV.m)(fV), jV += 4
-             }
-           return SV
+     };
+     class Yo {
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
+           for (const qU of UU) {
+             var oU, yU;
+             if (qU.isIntersecting) null === (oU = this.observer) || void 0 === oU || oU.unobserve(qU.target), null === (yU = this.callbacks.get(qU.target)) || void 0 === yU || yU()
+           }
+         })), this.whenVisible = (UU, oU) => {
+           this.observer ? (this.callbacks.set(UU, oU), this.observer.observe(UU)) : oU()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L268-L276` → after: `L617-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L617-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L617-L645) · [Before (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L268-L276)

```diff
-       static _GetFloatRGBAArrayBuffer(VV, XV, PV, tV, pV, fV) {
-         if (LV.StoreLODInAlphaChannel) {
-           const IV = new Float32Array(tV),
-             SV = new Float32Array(pV, PV);
-           let gV = 0;
-           for (let PV = 0; PV < XV; PV++)
-             for (let XV = 0; XV < VV; XV++) {
-               const tV = 4 * (XV + PV * VV);
-               IV[gV] = SV[tV], IV[gV + 1] = SV[tV + 1], IV[gV + 2] = SV[tV + 2], IV[gV + 3] = fV, gV += 4
+       disconnect() {
+         var UU;
+         null === (UU = this.observer) || void 0 === UU || UU.disconnect()
+       }
+     }
+     var Qo = yU(1548);
+     const Ao = new Set(["(", "{", "[", "<"]),
+       Ho = new Set([")", "}", "]", ">"]),
+       bo = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L278` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L647) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L278)

```diff
-           return IV
+           })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L290-L299` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L651-L657) · [Before (L290-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L290-L299)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(VV, XV, PV, pV, fV, IV) {
-         const SV = new Uint8Array(pV),
-           gV = new Float32Array(fV, PV);
-         let jV = 0;
-         for (let ZV = 0; ZV < XV; ZV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = 4 * (XV + ZV * VV);
-             SV[jV] = 255 * (0, tV.Clamp)(gV[PV]), SV[jV + 1] = 255 * (0, tV.Clamp)(gV[PV + 1]), SV[jV + 2] = 255 * (0, tV.Clamp)(gV[PV + 2]), LV.StoreLODInAlphaChannel ? SV[jV + 3] = IV : SV[jV + 3] = 255 * (0, tV.Clamp)(gV[PV + 3]), jV += 4
-           }
-         return SV
+       const qU = [];
+       if (qU.push(...yU(UU.prefixDisplayParts, bo.text)), UU.parameters.length > 0) {
+         qU.push("\n");
+         for (let RU = 0; RU < UU.parameters.length; RU++) {
+           const DU = UU.parameters[RU];
+           qU.push("\t"), qU.push(...yU(DU.displayParts, bo.parameter, null !== oU && RU !== oU)), qU.push("\n")
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L301-L310` → after: `L659-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L659-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L659-L685) · [Before (L301-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L301-L310)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(VV, XV, PV, pV, fV, SV) {
-         const gV = new Uint8Array(pV),
-           jV = new Uint16Array(fV, PV);
-         let ZV = 0;
-         for (let cV = 0; cV < XV; cV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = 4 * (XV + cV * VV);
-             gV[ZV] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV])), gV[ZV + 1] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 1])), gV[ZV + 2] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 2])), LV.StoreLODInAlphaChannel ? gV[ZV + 3] = SV : gV[ZV + 3] = 255 * (0, tV.Clamp)((0, IV.e)(jV[PV + 3])), ZV … [truncated]
-           }
-         return gV
+       return qU.push(...yU(UU.suffixDisplayParts, bo.suffix)), UU.documentation && (qU.push("\n\n"), qU.push(...yU(UU.documentation, bo.docs))), qU
+     }
+     var No = function(UU) {
+       return UU[UU.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", UU[UU.DuplicateIdentifier = 2300] = "DuplicateIdentifier", UU
+     }(No || {});
+     const zo = new Set([No.DuplicateIdentifier]),
+       vo = new Set([No.VariableDefinedElsewhere]),
+       to = new Set([]),
+       go = "/index.js";
+ 
+     function Lo(UU) {
+       return "/" + UU
+     }
+ 
+     function Io(UU) {
+       return !!UU && ((0, lU.l)(UU) || (0, lU.j)(UU))
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L312-L319` → after: `L687-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L687-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L687-L703) · [Before (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L312-L319)

```diff
-       static _GetRGBAArrayBuffer(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
-         const jV = new Uint8Array(tV),
-           ZV = new Uint8Array(pV, PV);
-         let cV = 0;
-         for (let bV = 0; bV < XV; bV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = 4 * (XV + bV * VV);
-             jV[cV] = ZV[PV + fV], jV[cV + 1] = ZV[PV + IV], jV[cV + 2] = ZV[PV + SV], jV[cV + 3] = ZV[PV + gV], cV += 4
+     }
+ 
+     function jo(UU) {
+       return oU => {
+         const yU = document.createElement("div");
+         yU.className = "CodeEditorTooltip";
+         let qU = !1;
+         return queueMicrotask((() => {
+           qU || (kU.render((0, Qo.jsx)(hU.c, {
+             text: UU
+           }), yU), oU.requestMeasure())
+         })), {
+           dom: yU,
+           destroy() {
+             qU = !0, queueMicrotask((() => {
+               kU.unmountComponentAtNode(yU)
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L321` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L705) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L321)

```diff
-         return jV
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L323-L324` → after: `L707-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L707-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L707-L728) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(VV) {
-         return 0 === VV || 255 === VV || -16777216 === VV ? 0 : 1 + LV._ExtractLongWordOrder(VV >> 8)
+     }
+ 
+     function So(UU, oU, yU) {
+       return qU => {
+         var RU;
+         if (!oU) return [];
+         const DU = null === (RU = qU.selection.JC[0]) || void 0 === RU ? void 0 : RU.head;
+         if (void 0 === DU) return [];
+         const VU = UU.languageService.getSignatureHelpItems(yU, DU, {});
+         if (!VU || !VU.items.length) return [];
+         const kU = VU.applicableSpan.start - VU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
+           MU = VU.applicableSpan.start,
+           ZU = qU.doc.lineAt(DU),
+           nU = ZU.from,
+           TU = Math.min(ZU.to, DU);
+         let hU, PU;
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L326-L333` → after: `L730-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L730-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L730-L776) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(VV, XV, PV, tV, pV, fV, IV, SV) {
-         const gV = new Uint8Array(tV),
-           jV = new Uint8Array(pV, PV);
-         let ZV = 0;
-         for (let cV = 0; cV < XV; cV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = 3 * (XV + cV * VV);
-             gV[ZV] = jV[PV + fV], gV[ZV + 1] = jV[PV + IV], gV[ZV + 2] = jV[PV + SV], ZV += 3
+     }
+ 
+     function uo(UU, oU) {
+       return (yU, qU, RU) => {
+         const DU = UU.languageService.getQuickInfoAtPosition(oU, qU);
+         if (!DU) return [];
+         const VU = DU.textSpan.start,
+           kU = DU.textSpan.start + DU.textSpan.length;
+         if (qU < VU || qU >= kU) return [];
+         if (DU.kind === mU().ScriptElementKind.memberFunctionElement || DU.kind === mU().ScriptElementKind.variableElement && "declare" === DU.kindModifiers) {
+           const UU = DU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (DU.displayParts = DU.displayParts.slice(UU));
+           const oU = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L335` → after: `L778-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L778-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L778-L793) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L335)

```diff
-         return gV
+         });
+         if (DU.documentation) {
+           MU.push("\n\n");
+           for (const UU of DU.documentation) MU.push({
+             str: UU.text,
+             style: {
+               color: bo.docs
+             }
+           })
+         }
+         return [{
+           pos: VU,
+           end: kU,
+           above: !0,
+           create: jo(MU)
+         }]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L337-L339` → after: `L795-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L795-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L795-L965) · [Before (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L337-L339)

```diff
-       static _GetLuminanceArrayBuffer(VV, XV, PV, tV, pV) {
-         const fV = new Uint8Array(tV),
-           IV = new Uint8Array(pV, PV);
+     }
+     const Xo = {
+       indentSize: 4,
+       tabSize: 4,
+       newLineCharacter: "\n",
+       convertTabsToSpaces: !0,
+       insertSpaceAfterCommaDelimiter: !0,
+       insertSpaceAfterSemicolonInForStatements: !0,
+       insertSpaceBeforeAndAfterBinaryOperators: !0,
+       insertSpaceAfterKeywordsInControlFlowStatements: !0,
+       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
+       insertSpaceBeforeFunctionParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
+       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
+ ... (155 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L341-L344` → after: `L967-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L967-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L967-L989) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L341-L344)

```diff
-         for (let gV = 0; gV < XV; gV++)
-           for (let XV = 0; XV < VV; XV++) {
-             const PV = XV + gV * VV;
-             fV[SV] = IV[PV], SV++
+         if (oU && WU)
+           for (const [oU, kU] of Object.entries(WU)) oU !== (null !== cU && void 0 !== cU ? cU : eU.i) && (RU += kU.length);
+         const DU = function(UU, oU, yU, qU, RU) {
+           const DU = UU.languageService.getFormattingEditsForDocument(qU, Xo);
+           if (!DU.length) return OU.d.error("Code is already formatted.");
+           DU.sort(((UU, oU) => oU.span.start - UU.span.start));
+           let VU = UU.getSourceFile(qU).getFullText();
+           for (const kU of DU) VU = VU.slice(0, kU.span.start) + kU.Nn + VU.slice(kU.span.start + kU.span.length);
+           return VU !== (yU ? (0, sU.o)(VU, RU) : (0, sU.l)(VU)) ? OU.d.error("Formatting the code will go beyond the character limit.") : OU.d.value(VU)
+         }(UU, 0, oU, Yo, RU);
+         if (DU.isError()) return void pU({
+           message: DU.asError().message,
+           type: "warning"
+         });
+         const VU = DU.getValue();
+         VU && (Po.current.dispatch({
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L346-L393` → after: `L991-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L991-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L991-L1015) · [Before (L346-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L346-L393)

```diff
-         return fV
-       }
-       static UploadDDSLevels(VV, XV, PV, tV, IV, gV) {
-         let jV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           TV = arguments.length > 7 ? arguments[7] : void 0,
-           wV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           nV = null;
-         tV.sphericalPolynomial && (nV = []);
-         const eV = !!VV.getCaps().s3tc;
-         XV.generateMipMaps = IV;
-         const sV = new Int32Array(PV.buffer, PV.byteOffset, 31);
-         let YV, UV, CV, lV, EV, OV, FV, KV = 0,
-           rV = 0,
-           WV = 1;
-         if (542327876 !== sV[0]) return void pV.d.Error("Invalid magic number in DDS header");
-         if (!tV.isFourCC && !tV.isRGB && !tV.isLuminance) return void pV.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
- ... (32 more removed lines; see GitHub link above)
+         }), ao(UU, Yo, VU), kU(VU))
+       }));
+       const bo = (0, VU.useMemo)((() => {
+         if (!ko) return [];
+         const {
+           GT: UU,
+           fsMap: yU
+         } = ko;
+         ! function(UU, oU, yU, qU) {
+           if (UU.getSourceFile(yU)) return;
+           const RU = qU || "\n";
+           oU.set(yU, RU), UU.createFile(yU, RU)
+         }(UU, yU, Yo, (fU ? Oo.current : so.current) || "\n");
+         const VU = oU && Io(fU ? null !== Uo && void 0 !== Uo ? Uo : "index.ts" : cU),
+           kU = [(0, RU.b)({
+             jsx: !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L395-L440` → after: `L1017-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L1017-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L1017-L1107) · [Before (L395-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L395-L440)

```diff
-             if (VV) break
-           }
-           default:
-             return void pV.d.Error(["Unsupported FourCC code:", (iV = YV, String.fromCharCode(255 & iV, iV >> 8 & 255, iV >> 16 & 255, iV >> 24 & 255))])
-         }
-         var iV;
-         const zV = LV._ExtractLongWordOrder(sV[23]),
-           uV = LV._ExtractLongWordOrder(sV[24]),
-           vV = LV._ExtractLongWordOrder(sV[25]),
-           DV = LV._ExtractLongWordOrder(sV[26]);
-         aV && (rV = VV._getRGBABufferInternalSizedFormat(tV.textureType)), OV = 1, sV[2] & SV && !1 !== IV && (OV = Math.max(1, sV[7]));
-         const BV = TV || 0,
-           QV = VV.getCaps();
-         for (let pV = BV; pV < gV; pV++) {
-           for (UV = sV[4], CV = sV[3], FV = 0; FV < OV; ++FV) {
-             if (-1 === jV || jV === FV) {
- ... (30 more removed lines; see GitHub link above)
+             update(UU) {
+               (UU.docChanged || UU.viewportChanged) && this.scheduleParse()
+             }
+             destroy() {
+               null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
+             }
+             scheduleParse() {
+               null === this.timeout && (this.timeout = setTimeout((() => {
+                 this.timeout = null;
+                 const UU = this.view.viewport.to;
+                 (0, vU.db)(this.view.state, UU) || (0, vU.I)(this.view, UU, tU) || this.scheduleParse()
+               }), gU))
+             }
+           }), ...iU, DU.b.lineWrapping, DU.j.define({
+             create: So(UU, SU, Yo),
+             update(oU, yU) {
+ ... (75 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L442-L448` → after: `L1109-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L1109-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L1109-L1208) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L442-L448)

```diff
-                 tV && VV._uploadDataToTextureDirectly(XV, tV, pV, fV)
-               } else if (tV.isRGB) XV.type = 0, 24 === dV ? (XV.format = 4, KV = UV * CV * 3, EV = LV._GetRGBArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer, zV, uV, vV), VV._uploadDataToTextureDirectly(XV, EV, pV, fV)) : (XV.format = 5, KV = UV * CV * 4, EV = LV._GetRGBAAr … [truncated]
-               else if (tV.isLuminance) {
-                 const tV = VV._getUnpackAlignement(),
-                   IV = UV;
-                 KV = Math.floor((UV + tV - 1) / tV) * tV * (CV - 1) + IV, EV = LV._GetLuminanceArrayBuffer(UV, CV, PV.byteOffset + lV, KV, PV.buffer), XV.format = 1, XV.type = 0, VV._uploadDataToTextureDirectly(XV, EV, pV, fV)
-               } else KV = Math.max(4, UV) / 4 * Math.max(4, CV) / 4 * WV, EV = new Uint8Array(PV.buffer, PV.byteOffset + lV, KV), XV.type = 0, VV._uploadCompressedDataToTextureDirectly(XV, rV, UV, CV, EV, pV, fV)
+                 pull() {
+                   if (this.destroyed) return;
+                   if (this.pulling) return void(this.pullPending = !0);
+                   this.pulling = !0, this.pullPending = !1;
+                   const UU = (0, JU.d)(this.view.state);
+                   (0, bU.postJsonWithMetricsCookiesAndJsonResponse)(`${qU.gsUrl}/code/collab-pull`, AU.l["collab-pull"].toBuffer({
+                     gameNameWithVariation: qU.gameNameWithVariation,
+                     lobbyName: qU.lobbyName,
+                     docKey: VU,
+                     fromVersion: UU
+                   }), {
+                     retries: 1
+                   }).then((UU => {
+                     this.destroyed || (UU.fullDoc ? HU.m.MT("codeCollabRejoin", {
+                       docKey: VU,
+                       doc: UU.fullDoc,
+ ... (84 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L450-L452` → after: `L1210-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L1210-L1230) · [Before (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L450-L452)

```diff
-             lV += dV ? UV * CV * (dV / 8) : KV, UV *= .5, CV *= .5, UV = Math.max(1, UV), CV = Math.max(1, CV)
-           }
-           if (void 0 !== TV) break
+           }(MU.docKey, MU.existingCursors);
+           kU.push(...UU.extensions), Fo.current = UU.connect
+         } else Fo.current = null;
+         return kU
+       }), [oU, ko, SU, Zo, no, Yo, cU, fU, Uo, hU, Do, Vo]);
+       if (!ko || !XU && !fU) return (0, Qo.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, Qo.jsx)(KU.b, {})
+       });
+       const xo = fU ? `plugin-${fU}-${null!==Uo&&void 0!==Uo?Uo:"index.ts"}` : XU ? `collab-${XU.clientID}` : `local-${oU}`;
+       return (0, Qo.jsx)(DU.o, {
+         value: fU ? null !== yo && void 0 !== yo ? yo : "" : yU,
+         onChange: kU,
+         extensions: bo,
+         className: "CodeEditorContent",
+         theme: dU ? Co : "dark",
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/643.js` (Changed code · before: `L454-L466` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d737fca56af6b5928026f2288fefa40f57998248ce270676916482412cd985f2) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/643.js#L1232) · [Before (L454-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/643.js#L454-L466)

```diff
-         nV && nV.length > 0 ? tV.sphericalPolynomial = fV.c.ConvertCubeMapToSphericalPolynomial({
-           size: sV[4],
-           right: nV[0],
-           left: nV[1],
-           up: nV[2],
-           down: nV[3],
-           front: nV[4],
-           back: nV[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : tV.sphericalPolynomial = void 0
-       }
+       }, xo)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/644.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/644.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69)

#### 1. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L4-L21` → after: `L4-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L4-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L4-L14768) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L4-L21)

```diff
-   55547: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _ENVTextureLoader: () => OV
-     });
-     var tV = PV(43274),
-       pV = PV(39969),
-       fV = PV(40003),
-       IV = PV(43320),
-       SV = PV(43171),
-       gV = PV(43328),
-       jV = (PV(43431), PV(55549)),
-       ZV = PV(41666),
-       cV = (PV(55558), PV(55584), PV(43405));
-     const bV = "image/png",
-       kV = [134, 22, 135, 150, 246, 214, 150, 54];
- 
- ... (2 more removed lines; see GitHub link above)
+   55781: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => xo,
+       e: () => Oo,
+       i: () => Ko,
+       j: () => MU,
+       k: () => No,
+       n: () => ZU,
+       o: () => ho
+     });
+     var qU = yU(55785),
+       RU = yU(55788),
+       DU = yU(55802);
+     class VU {
+       constructor(UU, oU, yU, qU) {
+         this.state = UU, this.pos = oU, this.explicit = yU, this.view = qU, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (14749 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L23-L28` → after: `L14770-L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R14770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L14770-L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L14770-L15774) · [Before (L23-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L23-L28)

```diff
-       for (let IV = 0; IV < kV.length; IV++)
-         if (XV.getUint8(PV++) !== kV[IV]) return ZV.d.Error("Not a babylon environment map"), null;
-       let tV, pV = "";
-       for (; tV = XV.getUint8(PV++);) pV += String.fromCharCode(tV);
-       let fV = JSON.parse(pV);
-       return fV = TV(fV), fV.binaryDataPosition = PV, fV.specular && (fV.specular.lodGenerationScale = fV.specular.lodGenerationScale || .8), fV
+       for (let PU = qU; PU < RU; PU++) ZU += AU(UU, oU[PU]);
+       let nU = Math.ceil(1.5 * ZU / 8),
+         TU = [],
+         hU = [];
+       return function oU(yU, qU, RU, VU, kU) {
+         for (let ZU = RU; ZU < VU;) {
+           let RU = ZU,
+             PU = qU[ZU],
+             pU = AU(UU, yU[ZU]);
+           for (ZU++; ZU < VU; ZU++) {
+             let oU = AU(UU, yU[ZU]);
+             if (pU + oU >= nU) break;
+             pU += oU
+           }
+           if (ZU == RU + 1) {
+             if (pU > nU) {
+ ... (989 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L32-L37` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15778) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L32-L37)

```diff
-       if (VV.version > 2) throw new Error(`Unsupported babylon environment map version "${VV.version}". Latest supported version is "2".`);
-       return 2 === VV.version ? VV : VV = {
-         ...VV,
-         version: 2,
-         imageType: bV
-       }
+       return UU.textDirectionAt(UU.state.selection.main.head) == kU.c.LTR
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L41-L50` → after: `L15784-L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15784-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15784-L15800) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L41-L50)

```diff
-       const PV = (XV = TV(XV)).specular;
-       let tV = Math.log2(XV.width);
-       if (tV = Math.round(tV) + 1, PV.mipmaps.length !== 6 * tV) throw new Error(`Unsupported specular mipmaps number "${PV.mipmaps.length}"`);
-       const pV = new Array(tV);
-       for (let fV = 0; fV < tV; fV++) {
-         pV[fV] = new Array(6);
-         for (let tV = 0; tV < 6; tV++) {
-           const IV = PV.mipmaps[6 * fV + tV];
-           pV[fV][tV] = new Uint8Array(VV.buffer, VV.byteOffset + XV.binaryDataPosition + IV.position, IV.length)
-         }
+       return jU(UU, (yU => yU.empty ? UU.moveByGroup(yU, oU) : SU(yU, oU)))
+     }
+     "undefined" != typeof Intl && Intl.Segmenter;
+ 
+     function cU(UU, oU, yU) {
+       if (oU.type.prop(yU)) return !0;
+       let qU = oU.to - oU.from;
+       return qU && (qU > 2 || /[^\s,.;:]/.test(UU.sliceDoc(oU.from, oU.to))) || oU.firstChild
+     }
+ 
+     function iU(UU, oU, yU) {
+       let qU, RU, DU = (0, MU.eb)(UU).resolveInner(oU.head),
+         kU = yU ? ZU.h.closedBy : ZU.h.openedBy;
+       for (let VU = oU.head;;) {
+         let oU = yU ? DU.childAfter(VU) : DU.childBefore(VU);
+         if (!oU) break;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L52` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15802) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L52)

```diff
-       return pV
+       return RU = DU.type.prop(kU) && (qU = yU ? (0, MU.W)(UU, DU.from, 1) : (0, MU.W)(UU, DU.to, -1)) && qU.matched ? yU ? qU.end.to : qU.end.from : yU ? DU.to : DU.from, VU.h.cursor(RU, yU ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L56-L58` → after: `L15806-L15818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15806-L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15806-L15818) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L56-L58)

```diff
-       XV = TV(XV);
-       const PV = new Array(6),
-         tV = XV.irradiance?.irradianceTexture;
+       return jU(UU, (yU => {
+         if (!yU.empty) return SU(yU, oU);
+         let qU = UU.moveVertically(yU, oU);
+         return qU.head != yU.head ? qU : UU.moveToLineBoundary(yU, oU)
+       }))
+     }
+     const Uo = UU => fU(UU, !1),
+       oo = UU => fU(UU, !0);
+ 
+     function yo(UU) {
+       let oU, yU = UU.scrollDOM.clientHeight < UU.scrollDOM.scrollHeight - 2,
+         qU = 0,
+         RU = 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L60-L63` → after: `L15820-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15820-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15820-L15822) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L60-L63)

```diff
-         if (6 !== tV.faces.length) throw new Error(`Incorrect irradiance texture faces number "${tV.faces.length}"`);
-         for (let pV = 0; pV < 6; pV++) {
-           const fV = tV.faces[pV];
-           PV[pV] = new Uint8Array(VV.buffer, VV.byteOffset + XV.binaryDataPosition + fV.position, fV.length)
+         for (let oU of UU.state.facet(kU.g.scrollMargins)) {
+           let yU = oU(UU);
+           (null === yU || void 0 === yU ? void 0 : yU.top) && (qU = Math.max(null === yU || void 0 === yU ? void 0 : yU.top, qU)), (null === yU || void 0 === yU ? void 0 : yU.bottom) && (RU = Math.max(null === yU || void 0 === yU ? void 0 : yU.bottom, RU))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L70-L80` → after: `L15869-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15869-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15869-L15963) · [Before (L70-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L70-L80)

```diff
-       const tV = (PV = TV(PV)).specular;
-       if (!tV) return Promise.resolve([]);
-       VV._lodGenerationScale = tV.lodGenerationScale;
-       const fV = [],
-         IV = wV(XV, PV);
-       fV.push(YV(VV, IV, PV.imageType));
-       const SV = PV.irradiance?.irradianceTexture;
-       if (SV) {
-         const tV = nV(XV, PV);
-         let IV = null;
-         PV.irradiance?.irradianceTexture?.dominantDirection && (IV = pV.o.FromArray(PV.irradiance.irradianceTexture.dominantDirection)), fV.push(UV(VV, tV, SV.size, PV.imageType, IV))
+       let qU = !1,
+         RU = IU(UU.selection, (oU => {
+           let RU = (0, MU.W)(UU, oU.head, -1) || (0, MU.W)(UU, oU.head, 1) || oU.head > 0 && (0, MU.W)(UU, oU.head - 1, 1) || oU.head < UU.doc.length && (0, MU.W)(UU, oU.head + 1, -1);
+           if (!RU || !RU.end) return oU;
+           qU = !0;
+           let DU = RU.start.from == oU.head ? RU.end.to : RU.end.from;
+           return yU ? VU.h.range(oU.anchor, DU) : VU.h.cursor(DU)
+         }));
+       return !!qU && (oU(BU(UU, RU)), !0)
+     }
+ 
+     function Mo(UU, oU) {
+       let yU = IU(UU.state.selection, (UU => {
+         let yU = oU(UU);
+         return VU.h.range(UU.anchor, yU.head, yU.goalColumn, yU.bidiLevel || void 0, yU.assoc)
+       }));
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L82` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15965) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L82)

```diff
-       return Promise.all(fV)
+       return RU.length != qU.JC.length && (UU.dispatch(BU(yU, VU.h.create(RU, RU.length - 1))), !0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L84-L100` → after: `L15967-L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15967-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15967-L15990) · [Before (L84-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L84-L100)

```diff
-     async function sV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
-       return await new Promise(((cV, bV) => {
-         if (PV) {
-           const PV = XV.createTexture(null, !0, !0, null, 1, null, (VV => {
-             bV(VV)
-           }), VV);
-           tV?.onEffectCreatedObservable.addOnce((SV => {
-             SV.executeWhenCompiled((() => {
-               tV.externalTextureSamplerBinding = !0, tV.onApply = tV => {
-                 tV._bindTexture("textureSampler", PV), tV.setFloat2("scale", 1, XV._features.needsInvertingBitmap && VV instanceof ImageBitmap ? -1 : 1)
-               }, XV.scenes.length && (XV.scenes[0].postProcessManager.directRender([tV], jV, !0, fV, IV), XV.restoreDefaultFramebuffer(), PV.dispose(), URL.revokeObjectURL(pV), cV())
-             }))
-           }))
-         } else {
-           if (XV._uploadImageToTexture(ZV, VV, fV, IV), SV) {
-             const PV = gV[IV];
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Oo(UU, oU) {
+       if (UU.state.readOnly) return !1;
+       let yU = "delete.selection",
+         {
+           state: qU
+         } = UU,
+         RU = qU.changeByRange((qU => {
+           let {
+             from: RU,
+             to: DU
+           } = qU;
+           if (RU == DU) {
+             let VU = oU(qU);
+             VU < RU ? (yU = "delete.backward", VU = Jo(UU, VU, !1)) : VU > RU && (yU = "delete.forward", VU = Jo(UU, VU, !0)), RU = Math.min(RU, VU), DU = Math.max(DU, VU)
+           } else RU = Jo(UU, RU, !1), DU = Jo(UU, DU, !0);
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L102-L104` → after: `L15992-L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15992-L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15992-L15997) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L102-L104)

```diff
-           cV()
-         }
-       }))
+         }));
+       return !RU.changes.empty && (UU.dispatch(qU.update(RU, {
+         scrollIntoView: !0,
+         userEvent: yU,
+         effects: "delete.selection" == yU ? kU.g.announce.of(qU.phrase("Selection deleted")) : void 0
+       })), !0)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L106-L188` → after: `L15999-L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L15999-L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L15999-L16033) · [Before (L106-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L106-L188)

```diff
-     async function YV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bV;
-       const tV = VV.QL();
-       VV.format = 5, VV.type = 0, VV.generateMipMaps = !0, VV._cachedAnisotropicFilteringLevel = null, tV.updateTextureSamplingMode(3, VV), await CV(VV, XV, !0, PV), VV.isReady = !0
-     }
-     async function UV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bV,
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const fV = VV.QL(),
-         IV = new SV.e(fV, 5),
-         jV = new gV.b(fV, IV);
-       VV._irradianceTexture = jV, jV._dominantDirection = pV, IV.isCube = !0, IV.format = 5, IV.type = 0, IV.generateMipMaps = !0, IV._cachedAnisotropicFilteringLevel = null, IV.generateMipMaps = !0, IV.width = PV, IV.height = PV, fV.updateTextureSamplingMode(3, IV), await CV(IV, … [truncated]
-     }
-     async function CV(VV, XV, pV) {
-       let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bV;
-       if (!(0, tV.d)(VV.width)) throw new Error("Texture size must be a power of two");
- ... (67 more removed lines; see GitHub link above)
+ 
+     function Jo(UU, oU, yU) {
+       if (UU instanceof kU.g)
+         for (let qU of UU.state.facet(kU.g.atomicRanges).map((oU => oU(UU)))) qU.between(oU, oU, ((UU, qU) => {
+           UU < oU && qU > oU && (oU = yU ? qU : UU)
+         }));
+       return oU
+     }
+     const Go = (UU, oU, yU) => Oo(UU, (qU => {
+         let RU, DU, kU = qU.from,
+           {
+             state: ZU
+           } = UU,
+           nU = ZU.doc.lineAt(kU);
+         if (yU && !oU && kU > nU.from && kU < nU.from + 200 && !/[^ \t]/.test(RU = nU.text.slice(0, kU - nU.from))) {
+           if ("\t" == RU[RU.length - 1]) return kU - 1;
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L190-L204` → after: `L16035-L16039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16035-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16035-L16039) · [Before (L190-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L190-L204)

```diff
-           CV.push(jV)
-         }
-       if (await Promise.all(CV), XV.length < ZV) {
-         let PV;
-         const tV = Math.pow(2, ZV - 1 - XV.length),
-           pV = tV * tV * 4;
-         switch (VV.type) {
-           case 0:
-             PV = new Uint8Array(pV);
-             break;
-           case 2:
-             PV = new Uint16Array(pV);
-             break;
-           case 1:
-             PV = new Float32Array(pV)
+           let MU = (0, VU.Y)(DU.text, qU - DU.from, oU) + DU.from,
+             ZU = DU.text.slice(Math.min(qU, MU) - DU.from, Math.max(qU, MU) - DU.from),
+             nU = kU(ZU);
+           if (null != UU && nU != UU) break;
+           " " == ZU && qU == yU.head || (UU = nU), qU = MU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L206-L207` → after: `L16041-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16041-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16041-L16059) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L206-L207)

```diff
-         for (let fV = XV.length; fV < ZV; fV++)
-           for (let XV = 0; XV < 6; XV++) kV._uploadArrayBufferViewToTexture(nV?.texture || VV, PV, XV, fV)
+         return qU
+       })),
+       Ho = UU => Ao(UU, !1);
+ 
+     function bo(UU) {
+       let oU = [],
+         yU = -1;
+       for (let qU of UU.selection.JC) {
+         let RU = UU.doc.lineAt(qU.from),
+           DU = UU.doc.lineAt(qU.to);
+         if (qU.empty || qU.to != DU.from || (DU = UU.doc.lineAt(qU.to - 1)), yU >= RU.number) {
+           let UU = oU[oU.length - 1];
+           UU.to = DU.to, UU.JC.push(qU)
+         } else oU.push({
+           from: RU.from,
+           to: DU.to,
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L209-L211` → after: `L16061-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16061-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16061-L16090) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L209-L211)

```diff
-       if (nV) {
-         const XV = VV._irradianceTexture;
-         VV._irradianceTexture = null, kV._releaseTexture(VV), nV._swapAndDie(VV), VV._irradianceTexture = XV
+       return oU
+     }
+ 
+     function xo(UU, oU, yU) {
+       if (UU.readOnly) return !1;
+       let qU = [],
+         RU = [];
+       for (let DU of bo(UU)) {
+         if (yU ? DU.to == UU.doc.length : 0 == DU.from) continue;
+         let oU = UU.doc.lineAt(yU ? DU.to + 1 : DU.from - 1),
+           kU = oU.length + 1;
+         if (yU) {
+           qU.push({
+             from: DU.to,
+             to: oU.to
+           }, {
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L213` → after: `L16092-L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16092-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16092-L16097) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L213)

```diff
-       wV && wV.dispose(), TV && (VV._lodTextureHigh && VV._lodTextureHigh._texture && (VV._lodTextureHigh._texture.isReady = !0), VV._lodTextureMid && VV._lodTextureMid._texture && (VV._lodTextureMid._texture.isReady = !0), VV._lodTextureLow && VV._lodTextureLow._texture && (VV._ … [truncated]
+       return !!qU.length && (oU(UU.update({
+         changes: qU,
+         scrollIntoView: !0,
+         selection: VU.h.create(RU, UU.selection.mainIndex),
+         userEvent: "move.line"
+       })), !0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L216-L220` → after: `L16100-L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16100-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16100-L16116) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L216-L220)

```diff
-     function lV(VV, XV) {
-       const PV = (XV = TV(XV)).irradiance;
-       if (!PV) return;
-       const tV = new IV.f;
-       pV.o.FromArrayToRef(PV.x, 0, tV.x), pV.o.FromArrayToRef(PV.y, 0, tV.y), pV.o.FromArrayToRef(PV.z, 0, tV.z), pV.o.FromArrayToRef(PV.xx, 0, tV.xx), pV.o.FromArrayToRef(PV.yy, 0, tV.yy), pV.o.FromArrayToRef(PV.zz, 0, tV.zz), pV.o.FromArrayToRef(PV.yz, 0, tV.yz), pV.o.FromArray … [truncated]
+     function No(UU, oU, yU) {
+       if (UU.readOnly) return !1;
+       let qU = [];
+       for (let DU of bo(UU)) yU ? qU.push({
+         from: DU.from,
+         insert: UU.doc.slice(DU.from, DU.to) + UU.lineBreak
+       }) : qU.push({
+         from: DU.to,
+         insert: UU.lineBreak + UU.doc.slice(DU.from, DU.to)
+       });
+       let RU = UU.changes(qU);
+       return oU(UU.update({
+         changes: RU,
+         selection: UU.selection.map(RU, yU ? 1 : -1),
+         scrollIntoView: !0,
+         userEvent: "input.copyline"
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L222-L239` → after: `L16118-L16162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16118-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16118-L16162) · [Before (L222-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L222-L239)

```diff
-     var EV = PV(55587);
-     class OV {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(VV, XV, PV, tV, pV) {
-         if (Array.isArray(VV)) return;
-         const fV = LV(VV);
-         if (fV) {
-           XV.width = fV.width, XV.height = fV.width;
-           try {
-             (0, EV.b)(), lV(XV, fV), eV(XV, VV, fV).then((() => {
-               XV.isReady = !0, XV.onLoadedObservable.notifyObservers(XV), XV.onLoadedObservable.clear(), tV && tV()
-             }), (VV => {
-               pV?.("Can not upload environment levels", VV)
-             }))
- ... (2 more removed lines; see GitHub link above)
+     const zo = vo(!1);
+ 
+     function vo(UU) {
+       return oU => {
+         let {
+           state: yU,
+           dispatch: qU
+         } = oU;
+         if (yU.readOnly) return !1;
+         let RU = yU.changeByRange((oU => {
+           let {
+             from: qU,
+             to: RU
+           } = oU, DU = yU.doc.lineAt(qU), kU = !UU && qU == RU && function(UU, oU) {
+             if (/\(\)|\[\]|\{\}/.test(UU.sliceDoc(oU - 1, oU + 1))) return {
+               from: oU,
+ ... (29 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L241-L244` → after: `L16164-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16164-L16168) · [Before (L241-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L241-L244)

```diff
-         } else pV && pV("Can not parse the environment file", null)
-       }
-       loadData() {
-         throw ".env not supported in 2d."
+         }));
+         return qU(yU.update(RU, {
+           scrollIntoView: !0,
+           userEvent: "input"
+         })), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L256-L273` → after: `L16172-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16172-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16172-L16184) · [Before (L256-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L256-L273)

```diff
-     function IV() {
-       fV || (fV = !0, pV.b.prototype._sphericalPolynomialTargetSize = 0, pV.b.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(pV.b.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tV.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(VV) {
-           this._texture && (this._texture._sphericalPolynomial = VV)
-         },
- ... (2 more removed lines; see GitHub link above)
+     function to(UU, oU) {
+       let yU = -1;
+       return UU.changeByRange((qU => {
+         let RU = [];
+         for (let VU = qU.from; VU <= qU.to;) {
+           let DU = UU.doc.lineAt(VU);
+           DU.number > yU && (qU.empty || qU.to > DU.from) && (oU(DU, RU, qU), yU = DU.number), VU = DU.to + 1
+         }
+         let DU = UU.changes(RU);
+         return {
+           changes: RU,
+           range: VU.h.range(DU.mapPos(qU.anchor, 1), DU.mapPos(qU.head, 1))
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L276-L279` → after: `L16187-L16831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16187-L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16187-L16831) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L276-L279)

```diff
-   },
-   55521: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => jV
+     const go = UU => {
+         let {
+           state: oU,
+           dispatch: yU
+         } = UU;
+         return !oU.readOnly && (yU(oU.update(to(oU, ((UU, yU) => {
+           yU.push({
+             from: UU.from,
+             insert: oU.facet(MU.U)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       Lo = UU => {
+         let {
+ ... (629 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L287-L288` → after: `L16834-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16834-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16834-L16857) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L287-L288)

```diff
-       constructor(VV, XV, PV, tV) {
-         this.name = VV, this.worldAxisForNormal = XV, this.worldAxisForFileX = PV, this.worldAxisForFileY = tV
+       constructor(UU, oU) {
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = oU, this.timeoutMS = oU, this.callbacks.push(UU)
+       }
+       NT() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var UU = this.callbacks.slice();
+           this.callbacks.length = 0, UU.forEach((UU => {
+             try {
+               UU()
+             } catch (oU) {
+               console.error("TimeoutLatch callback error:", oU)
+             }
+           }))
+         }
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L292-L293` → after: `L16861-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16861-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16861-L16862) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L292-L293)

```diff
-       static _NearestPow2Floor(VV) {
-         return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L295-L332` → after: `L16864-L16873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16864-L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16864-L16873) · [Before (L295-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L295-L332)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(VV) {
-         if (!VV.isCube) return null;
-         VV.xJ()?.QL().flushFramebuffer();
-         const XV = VV.getSize().width,
-           PV = VV._sphericalPolynomialTargetSize,
-           tV = PV > 0 ? this._NearestPow2Floor(PV) : 0,
-           pV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
-           fV = tV > 0 && tV < XV && pV,
-           IV = fV ? Math.max(0, Math.round(Math.log2(XV / tV))) : 0,
-           SV = fV ? Math.max(1, Math.floor(XV / Math.pow(2, IV))) : XV,
-           gV = VV.readPixels(0, IV, void 0, !1),
-           jV = VV.readPixels(1, IV, void 0, !1);
-         let ZV, cV;
-         VV.isRenderTarget ? (ZV = VV.readPixels(3, IV, void 0, !1), cV = VV.readPixels(2, IV, void 0, !1)) : (ZV = VV.readPixels(2, IV, void 0, !1), cV = VV.readPixels(3, IV, void 0, !1));
-         const bV = VV.readPixels(4, IV, void 0, !1),
-           kV = VV.readPixels(5, IV, void 0, !1),
- ... (22 more removed lines; see GitHub link above)
+       add(UU) {
+         this.latches.add(UU), this.start()
+       }
+       remove(UU) {
+         this.latches.delete(UU), 0 === this.latches.size && this.stop()
+       }
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((UU => {
+             UU.NT(), UU.isDone && this.remove(UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L334` → after: `L16875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16875) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L334)

```diff
-         }))
+         }), 1))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L336-L356` → after: `L16877-L16930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16877-L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16877-L16930) · [Before (L336-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L336-L356)

```diff
-       static _AreaElement(VV, XV) {
-         return Math.atan2(VV * XV, Math.sqrt(VV * VV + XV * XV + 1))
-       }
-       static _DownsampleFace(VV, XV, PV, tV) {
-         const pV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
-           fV = PV * PV * tV,
-           IV = new Float32Array(fV),
-           SV = XV / PV,
-           gV = 1 / (SV * SV);
-         for (let ZV = 0; ZV < PV; ZV++) {
-           const VV = Math.floor(ZV * SV),
-             fV = Math.floor((ZV + 1) * SV);
-           for (let jV = 0; jV < PV; jV++) {
-             const cV = Math.floor(jV * SV),
-               bV = Math.floor((jV + 1) * SV),
-               kV = (ZV * PV + jV) * tV;
- ... (5 more removed lines; see GitHub link above)
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       }
+     }
+     var Ky = null,
+       Fy = VU.c.define(),
+       ey = [];
+ 
+     function ly(UU) {
+       var {
+         value: oU,
+         selection: yU,
+         onChange: qU,
+         onStatistics: RU,
+         onCreateEditor: MU,
+         onUpdate: ZU,
+ ... (38 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L358` → after: `L16932-L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16932-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16932-L16935) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L358)

```diff
-           }
+             bU.current = null
+           }), 200), ("undefined" === typeof window ? new wy : (Ky || (Ky = new wy), Ky)).add(bU.current));
+           var oU = UU.state.doc.toString();
+           qU(oU, UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L360-L376` → after: `L16937-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16937-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16937-L16996) · [Before (L360-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L360-L376)

```diff
-         if (VV instanceof Float32Array) return IV;
-         const jV = new(0, VV.constructor)(fV);
-         for (let ZV = 0; ZV < fV; ZV++) jV[ZV] = IV[ZV] + .5 | 0;
-         return jV
-       }
-       static ConvertCubeMapToSphericalPolynomial(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const PV = XV > 0 ? this._NearestPow2Floor(XV) : 0;
-         if (PV > 0 && VV.size > PV) {
-           const XV = 5 === VV.format ? 4 : 3,
-             tV = ["right", "left", "up", "down", "front", "back"],
-             pV = {};
-           for (const fV of tV) pV[fV] = this._DownsampleFace(VV[fV], VV.size, PV, XV);
-           VV = {
-             ...VV,
-             ...pV,
- ... (1 more removed lines; see GitHub link above)
+         RU && RU((UU => ({
+           line: UU.state.doc.lineAt(UU.state.selection.main.from),
+           lineCount: UU.state.doc.lines,
+           lineBreak: UU.state.lineBreak,
+           length: UU.state.doc.length,
+           readOnly: UU.state.readOnly,
+           tabSize: UU.state.tabSize,
+           selection: UU.state.selection,
+           selectionAsSingle: UU.state.selection.asSingle().main,
+           JC: UU.state.selection.JC,
+           selectionCode: UU.state.sliceDoc(UU.state.selection.main.from, UU.state.selection.main.to),
+           selections: UU.state.selection.JC.map((oU => UU.state.sliceDoc(oU.from, oU.to))),
+           selectedText: UU.state.selection.JC.some((UU => !UU.empty))
+         }))(UU))
+       })), vU = function(UU) {
+         void 0 === UU && (UU = {});
+ ... (44 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L379-L411` → after: `L16999-L17026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L16999-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L16999-L17026) · [Before (L379-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L379-L411)

```diff
-         const tV = new fV.c;
-         let gV = 0;
-         const jV = 2 / VV.size,
-           ZV = jV,
-           cV = .5 * jV,
-           bV = cV - 1;
-         for (let fV = 0; fV < 6; fV++) {
-           const XV = this._FileFaces[fV],
-             PV = VV[XV.name];
-           let kV = bV;
-           const LV = 5 === VV.format ? 4 : 3;
-           for (let fV = 0; fV < VV.size; fV++) {
-             let TV = bV;
-             for (let ZV = 0; ZV < VV.size; ZV++) {
-               const bV = XV.worldAxisForFileX.scale(TV).add(XV.worldAxisForFileY.scale(kV)).add(XV.worldAxisForNormal);
-               bV.normalize();
- ... (17 more removed lines; see GitHub link above)
+         return () => {
+           YU && (HU(void 0), QU(void 0))
+         }
+       }), [JU, AU]), (0, DU.useEffect)((() => {
+         UU.container && GU(UU.container)
+       }), [UU.container]), (0, DU.useEffect)((() => () => {
+         YU && (YU.destroy(), QU(void 0)), bU.current && (bU.current.cancel(), bU.current = null)
+       }), [YU]), (0, DU.useEffect)((() => {
+         TU && YU && YU.focus()
+       }), [TU, YU]), (0, DU.useEffect)((() => {
+         YU && YU.dispatch({
+           effects: VU.F.reconfigure.of(tU)
+         })
+       }), [hU, nU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, qU, ZU]), (0, DU.useEffect)((() => {
+         if (void 0 !== oU) {
+           var UU = YU ? YU.state.doc.toString() : "";
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L414-L415` → after: `L17029-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17029-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17029-L17035) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L414-L415)

```diff
-         const kV = 6 * (4 * Math.PI) / 6 / gV;
-         return tV.scaleInPlace(kV), tV.convertIncidentRadianceToIrradiance(), tV.convertIrradianceToLambertianRadiance(), fV.f.FromHarmonics(tV)
+       }), [oU, YU]), {
+         state: AU,
+         setState: HU,
+         view: YU,
+         setView: QU,
+         container: JU,
+         setContainer: GU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L418` → after: `L17038-L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17038-L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17038-L17110) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L418)

```diff
-     jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), ne … [truncated]
+     var sy = yU(1548),
+       ry = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
+       ay = (0, DU.forwardRef)(((UU, oU) => {
+         var {
+           className: yU,
+           value: VU = "",
+           selection: kU,
+           extensions: MU = [],
+           onChange: ZU,
+           onStatistics: nU,
+           onCreateEditor: TU,
+           onUpdate: hU,
+           autoFocus: PU,
+           theme: pU = "light",
+           height: mU,
+           minHeight: CU,
+ ... (57 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L420` → after: `L17112-L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17112-L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17112-L17137) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L420)

```diff
-   55558: (VV, XV, PV) => {
+   55795: (UU, oU, yU) => {
+     function qU() {
+       var UU = arguments[0];
+       "string" == typeof UU && (UU = document.createElement(UU));
+       var oU = 1,
+         yU = arguments[1];
+       if (yU && "object" == typeof yU && null == yU.nodeType && !Array.isArray(yU)) {
+         for (var qU in yU)
+           if (Object.prototype.hasOwnProperty.call(yU, qU)) {
+             var DU = yU[qU];
+             "string" == typeof DU ? UU.setAttribute(qU, DU) : null != DU && (UU[qU] = DU)
+           } oU++
+       }
+       for (; oU < arguments.length; oU++) RU(UU, arguments[oU]);
+       return UU
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L422` → after: `L17139-L17144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17139-L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17139-L17144) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L422)

```diff
-       e: () => fV
+       c: () => qU
+     })
+   },
+   55793: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L424-L425` → after: `L17146-L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17146-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17146-L17148) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L424-L425)

```diff
-     var tV = PV(55549),
-       pV = PV(55567);
+     const qU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       RU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       DU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L427-L457` → after: `L17150-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17150-L17174) · [Before (L427-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L427-L457)

```diff
-       static ExpandRGBDTexture(VV) {
-         const XV = VV._texture;
-         if (!XV || !VV.isRGBD) return;
-         const pV = XV.QL(),
-           fV = pV.getCaps(),
-           IV = XV.isReady;
-         let SV = !1;
-         fV.textureHalfFloatRender && fV.textureHalfFloatLinearFiltering ? (SV = !0, XV.type = 2) : fV.textureFloatRender && fV.textureFloatLinearFiltering && (SV = !0, XV.type = 1), SV && (XV.isReady = !1, XV._isRGBD = !1, XV.invertY = !1);
-         const gV = async () => {
-           const fV = pV.isWebGPU,
-             IV = fV ? 1 : 0;
-           XV.isReady = !1, fV ? await PV.e(678).then((() => PV(65996))) : await PV.e(660).then((() => PV(66e3)));
-           const SV = new tV.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, pV, !1, void 0, XV.type, void 0, null, !1, void 0, IV);
-           SV.externalTextureSamplerBinding = !0;
-           const gV = pV.createRenderTargetTexture(XV.width, {
-             generateDepthBuffer: !1,
- ... (15 more removed lines; see GitHub link above)
+       constructor(UU, oU) {
+         this.rules = [];
+         let {
+           finish: yU
+         } = oU || {};
+ 
+         function qU(UU) {
+           return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
+         }
+ 
+         function RU(UU, oU, DU, VU) {
+           let kU = [],
+             MU = /^@(\w+)\b/.exec(UU[0]),
+             ZU = MU && "keyframes" == MU[1];
+           if (MU && null == oU) return DU.push(UU[0] + ";");
+           for (let yU in oU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/644.js` (Changed code · before: `L459-L461` → after: `L17176-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-29d47d5e65d1e0751d356523951a1fa47035f268c9daccb37c30c360b2e79e69) · [After (L17176-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/644.js#L17176-L17226) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/644.js#L459-L461)

```diff
-       static async EncodeTextureToRGBD(VV, XV) {
-         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return XV.QL().isWebGPU ? await PV.e(679).then((() => PV(66012))) : await PV.e(661).then((() => PV(66008))), await (0, pV.d)("rgbdEncode", VV, XV, tV, 1, 5)
+       getRules() {
+         return this.rules.join("\n")
+       }
+       static newName() {
+         let UU = DU[qU] || 1;
+         return DU[qU] = UU + 1, "\u037c" + UU.toString(36)
+       }
+       static mount(UU, oU, yU) {
+         let qU = UU[RU],
+           DU = yU && yU.nonce;
+         qU ? DU && qU.setNonce(DU) : qU = new MU(UU, DU), qU.mount(Array.isArray(oU) ? oU : [oU], UU)
+       }
+     }
+     let kU = new Map;
+     class MU {
+       constructor(UU, oU) {
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/645.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/645.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85)

#### 1. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L4-L6)

```diff
-   55524: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _IESTextureLoader: () => SV
+   55785: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => Ko,
+       d: () => HU,
+       ChangeSet: () => bU,
+       f: () => Ao,
+       h: () => IU,
+       l: () => No,
+       n: () => SU,
+       q: () => AU,
+       u: () => Ro,
+       z: () => Bo,
+       w: () => jo,
+       C: () => vo,
+       F: () => so,
+       G: () => iU,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L8` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L30-L31) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L8)

```diff
-     var tV = PV(40003);
+     let qU = [],
+       RU = [];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L11` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L34-L55) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L11)

```diff
-       return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
+       if (UU < 768) return !1;
+       for (let oU = 0, yU = qU.length;;) {
+         let DU = oU + yU >> 1;
+         if (UU < qU[DU]) yU = DU;
+         else {
+           if (!(UU >= RU[DU])) return !0;
+           oU = DU + 1
+         }
+         if (oU == yU) return !1
+       }
+     }
+ 
+     function VU(UU) {
+       return UU >= 127462 && UU <= 127487
+     }(() => {
+       let UU = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L15-L17` → after: `L59-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L59-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L59-L74) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L15-L17)

```diff
-       for (; PV.length !== XV;) {
-         const XV = pV(VV.lines[VV.index++]);
-         PV.push(...XV)
+       if (oU == UU.length) return oU;
+       oU && hU(UU.charCodeAt(oU)) && PU(UU.charCodeAt(oU - 1)) && oU--;
+       let qU = TU(UU, oU);
+       for (oU += pU(qU); oU < UU.length;) {
+         let RU = TU(UU, oU);
+         if (qU == kU || RU == kU || yU && DU(RU)) oU += pU(RU), qU = RU;
+         else {
+           if (!VU(RU)) break;
+           {
+             let yU = 0,
+               qU = oU - 2;
+             for (; qU >= 0 && VU(TU(UU, qU));) yU++, qU -= 2;
+             if (yU % 2 == 0) break;
+             oU += 2
+           }
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L22-L44` → after: `L80-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L80-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L80-L104) · [Before (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L22-L44)

```diff
-       let pV = 0,
-         fV = 0,
-         IV = 0,
-         SV = 0,
-         gV = 0,
-         jV = 0;
-       for (let tV = 0; tV < VV.numberOfHorizontalAngles - 1; tV++)
-         if (PV < VV.horizontalAngles[tV + 1] || tV === VV.numberOfHorizontalAngles - 2) {
-           fV = tV, IV = VV.horizontalAngles[tV], SV = VV.horizontalAngles[tV + 1];
-           break
-         } for (let tV = 0; tV < VV.numberOfVerticalAngles - 1; tV++)
-         if (XV < VV.verticalAngles[tV + 1] || tV === VV.numberOfVerticalAngles - 2) {
-           pV = tV, gV = VV.verticalAngles[tV], jV = VV.verticalAngles[tV + 1];
-           break
-         } const ZV = SV - IV,
-         cV = jV - gV;
- ... (7 more removed lines; see GitHub link above)
+       for (; oU > 0;) {
+         let qU = ZU(UU, oU - 2, yU);
+         if (qU < oU) return qU;
+         oU--
+       }
+       return 0
+     }
+ 
+     function TU(UU, oU) {
+       let yU = UU.charCodeAt(oU);
+       if (!PU(yU) || oU + 1 == UU.length) return yU;
+       let qU = UU.charCodeAt(oU + 1);
+       return hU(qU) ? qU - 56320 + (yU - 55296 << 10) + 65536 : yU
+     }
+ 
+     function hU(UU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L47-L73` → after: `L107-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L107-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L107-L173) · [Before (L47-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L47-L73)

```diff
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".ies not supported in Cube."
-       }
-       loadData(VV, XV, PV) {
-         const tV = function(VV) {
-           const XV = {
-               lines: new TextDecoder("utf-8").decode(VV).split("\n"),
-               index: 0
-             },
-             PV = {
-               version: XV.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
- ... (11 more removed lines; see GitHub link above)
+       lineAt(UU) {
+         if (UU < 0 || UU > this.length) throw new RangeError(`Invalid position ${UU} in document of length ${this.length}`);
+         return this.lineInner(UU, !1, 1, 0)
+       }
+       line(UU) {
+         if (UU < 1 || UU > this.lines) throw new RangeError(`Invalid line number ${UU} in ${this.lines}-line document`);
+         return this.lineInner(UU, !0, 1, 0)
+       }
+       replace(UU, oU, yU) {
+         [UU, oU] = aU(this, UU, oU);
+         let qU = [];
+         return this.decompose(0, UU, qU, 2), yU.length && yU.decompose(0, yU.length, qU, 3), this.decompose(oU, this.length, qU, 1), wU.from(qU, this.length - (oU - UU) + yU.length)
+       }
+       append(UU) {
+         return this.replace(this.length, this.length, UU)
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/645.js` (Changed code · before: `L75-L98` → after: `L175-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e9efd8a4ad680d88cd23533baf4b08f7ca3586b3c3dc9508b88220fa1a70be85) · [After (L175-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/645.js#L175-L1763) · [Before (L75-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/645.js#L75-L98)

```diff
-           for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
-             for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) SV = Math.max(SV, PV.candelaValues[pV][VV]);
-           if (SV > 0)
-             for (let pV = 0; pV < PV.numberOfHorizontalAngles; pV++)
-               for (let VV = 0; VV < PV.numberOfVerticalAngles; VV++) PV.candelaValues[pV][VV] /= SV;
-           const gV = 180,
-             jV = 360,
-             ZV = new Float32Array(64800),
-             cV = PV.horizontalAngles[0],
-             bV = PV.horizontalAngles[PV.numberOfHorizontalAngles - 1];
-           for (let pV = 0; pV < 64800; pV++) {
-             let VV = pV % jV;
-             const XV = Math.floor(pV / jV);
-             bV - cV !== 0 && (VV < cV || VV >= bV) && (VV %= 2 * bV, VV > bV && (VV = 2 * bV - VV)), ZV[XV + VV * gV] = IV(PV, XV, VV)
-           }
-           return {
- ... (8 more removed lines; see GitHub link above)
+           for (let yU of UU) oU += yU.length + 1;
+           return oU
+         }(UU);
+         super(), this.text = UU, this.length = oU
+       }
+       get lines() {
+         return this.text.length
+       }
+       get children() {
+         return null
+       }
+       lineInner(UU, oU, yU, qU) {
+         for (let RU = 0;; RU++) {
+           let DU = this.text[RU],
+             VU = qU + DU.length;
+           if ((oU ? yU : VU) >= UU) return new rU(qU, VU, yU, DU);
+ ... (1573 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/646.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/646.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L4-L6` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/646.js#L4-L24) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/646.js#L4-L6)

```diff
-   55539: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _BasisTextureLoader: () => eV
+   55854: UU => {
+     function oU(UU) {
+       var oU = new Error("Cannot find module '" + UU + "'");
+       throw oU.code = "MODULE_NOT_FOUND", oU
+     }
+     oU.keys = () => [], oU.resolve = oU, oU.id = 55854, UU.exports = oU
+   },
+   55921: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       f: () => RU
+     });
+     const qU = "Sends one question to the AI",
+       RU = {
+         title: qU,
+         "data-asks-ai": !0
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L8-L11` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/646.js#L26-L35) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/646.js#L8-L11)

```diff
-     var tV, pV = PV(43439),
-       fV = PV(41666),
-       IV = PV(43789),
-       SV = PV(43171);
+     const qU = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L13-L23` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/646.js#L37-L41) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/646.js#L13-L23)

```diff
-     function gV() {
-       const VV = 0,
-         XV = 1,
-         PV = 2,
-         tV = 3,
-         pV = 6,
-         fV = 8,
-         IV = 9,
-         SV = 10,
-         gV = 14;
-       let jV = null;
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L25-L284` → after: `L43-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L43-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/646.js#L43-L4313) · [Before (L25-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/646.js#L25-L284)

```diff
-       function ZV(VV, XV, PV, tV, pV) {
-         const fV = VV.getImageTranscodedSizeInBytes(XV, PV, tV);
-         let IV = new Uint8Array(fV);
-         if (!VV.transcodeImage(IV, XV, PV, tV, 1, 0)) return null;
-         if (pV) {
-           IV = function(VV, XV, PV, tV) {
-             const pV = new Uint16Array(4),
-               fV = new Uint16Array(PV * tV),
-               IV = PV / 4,
-               SV = tV / 4;
-             for (let gV = 0; gV < SV; gV++)
-               for (let tV = 0; tV < IV; tV++) {
-                 const SV = XV + 8 * (gV * IV + tV);
-                 pV[0] = VV[SV] | VV[SV + 1] << 8, pV[1] = VV[SV + 2] | VV[SV + 3] << 8, pV[2] = (2 * (31 & pV[0]) + 1 * (31 & pV[1])) / 3 | (2 * (2016 & pV[0]) + 1 * (2016 & pV[1])) / 3 & 2016 | (2 * (63488 & pV[0]) + 1 * (63488 & pV[1])) / 3 & 63488, pV[3] = (2 * (31 & pV[1]) +  … [truncated]
-                 for (let XV = 0; XV < 4; XV++) {
-                   const IV = VV[SV + 4 + XV];
- ... (244 more removed lines; see GitHub link above)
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
+ ... (4255 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/646.js` (Changed code · before: `L286` → after: `L4315-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cbR4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6829bc66aabab5d6fcf84477a29a36a789bd10a1109f3111542472f1897148cb) · [After (L4315-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/646.js#L4315-L4324) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/646.js#L286)

```diff
-   }
+     oU.keys = () => [], oU.resolve = oU, oU.id = 55904, UU.exports = oU
+   },
+   55845: () => {},
+   55892: () => {},
+   55873: () => {},
+   55909: () => {},
+   55884: () => {},
+   55880: () => {},
+   55868: () => {},
+   55900: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/647.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/647.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608)

#### 1. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L4)

```diff
-   55569: (VV, XV, PV) => {
+   55836: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L6)

```diff
-       e: () => nV
+       c: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L8-L759` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L8-L1403) · [Before (L8-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L8-L759)

```diff
-     var tV = PV(39997),
-       pV = PV(39969),
-       fV = PV(43789),
-       IV = PV(43486),
-       SV = PV(43274),
-       gV = PV(41666),
-       jV = PV(43472),
-       ZV = PV(43496),
-       cV = PV(39982),
-       bV = PV(43232),
-       kV = PV(43448),
-       LV = PV(43531);
-     class TV {
-       get renderList() {
-         return this._renderList
-       }
- ... (736 more removed lines; see GitHub link above)
+     const qU = String.raw`interface Map<K, V> {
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
+ ... (1380 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L761-L1075` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L1405-L1413) · [Before (L761-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L761-L1075)

```diff
-     class jV {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gV;
-         this._fullscreenViewport = new pV.b(0, 0, 1, 1);
-         const PV = XV.positions ?? gV.positions,
-           fV = XV.indices ?? gV.indices;
-         this.engine = VV, this._vertexBuffers = {
-           [tV.k.PositionKind]: new tV.k(VV, PV, tV.k.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = VV.createIndexBuffer(fV), this._indexBufferLength = fV.length, this._onContextRestoredObserver = VV.BL.add((() => {
-           this._indexBuffer = VV.createIndexBuffer(fV);
-           for (const VV in this._vertexBuffers) {
-             this._vertexBuffers[VV]._rebuild()
-           }
-         }))
-       }
-       setViewport() {
- ... (299 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L1077` → after: `L1415-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L1415-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L1415-L5285) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L1077)

```diff
-     let YV = !1;
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (3855 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L1079-L1953` → after: `L5287-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L5287-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L5287-L6410) · [Before (L1079-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L1079-L1953)

```diff
-     function UV() {
-       if (YV) return;
-       YV = !0;
-       fV.i.DumpData = nV, fV.i.DumpDataAsync = wV, fV.i.DumpFramebuffer = TV
-     }
-   },
-   55567: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => kV,
-       f: () => LV,
-       i: () => TV
-     });
-     var tV = PV(43789),
-       pV = PV(55569),
-       fV = PV(43335),
-       IV = PV(55549),
- ... (859 more removed lines; see GitHub link above)
+     /**
+      * Calls the specified callback function for all the elements in an array, in descending order.
+      * The return value of the callback function is the accumulated result, and is provided as an
+      * argument in the next call to the callback function.
+      * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
+      * the callbackfn function one time for each element in the array.
+      * @param initialValue If initialValue is specified, it is used as the initial value to start
+      * the accumulation. The first call to the callbackfn function provides this value as an
+      * argument instead of an array value.
+      */
+     reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
+     reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;
+ 
+     /**
+      * Calls the specified callback function for all the elements in an array, in descending order.
+      * The return value of the callback function is the accumulated result, and is provided as an
+ ... (1108 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L1955` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L6412) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L1955)

```diff
-   55578: (VV, XV, PV) => {
+   55833: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L1957-L1958` → after: `L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L6414) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L1957-L1958)

```diff
-       d: () => IV,
-       f: () => fV
+       c: () => qU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/647.js` (Changed code · before: `L1960-L2020` → after: `L6416-L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-de8385313e20168a664d0381240365186d8e2b14806cf05fe33f44416a525608) · [After (L6416-L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/647.js#L6416-L7370) · [Before (L1960-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/647.js#L1960-L2020)

```diff
-     var tV = PV(55555),
-       pV = PV(39991);
-     class fV extends tV.g {
-       _gatherImports(VV, XV) {
-         VV ? (this._webGPUReady = !0, XV.push(Promise.all([PV.e(706).then((() => PV(66054)))]))) : XV.push(Promise.all([PV.e(707).then((() => PV(66061)))])), super._gatherImports(VV, XV)
-       }
-       constructor(VV) {
-         let XV = arguments.length > 2 ? arguments[2] : void 0;
-         const PV = {
-           name: VV,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || pV.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: fV.FragmentUrl,
-           ...XV
-         };
- ... (45 more removed lines; see GitHub link above)
+     const qU = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (939 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/648.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/648.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873)

#### 1. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/648.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/648.js#L4-L6)

```diff
-   55596: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _HDRTextureLoader: () => ZV
+   55842: (UU, oU, yU) => {
+     function qU() {
+       return qU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+           for (var qU in yU)({}).hasOwnProperty.call(yU, qU) && (UU[qU] = yU[qU])
+         }
+         return UU
+       }, qU.apply(null, arguments)
+     }
+     yU.d(oU, {
+       e: () => hU,
+       i: () => kU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L8-L50` → after: `L18-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L18-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/648.js#L18-L75) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/648.js#L8-L50)

```diff
-     var tV = PV(39969);
-     class pV {
-       static ConvertPanoramaToCubemap(VV, XV, PV, tV) {
-         let pV, fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (VV.length != XV * PV * 3) {
-           if (VV.length != XV * PV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           pV = 4
-         } else pV = 3;
-         return {
-           front: this.CreateCubemapTexture(tV, this.FACE_FRONT, VV, XV, PV, fV, IV, pV),
-           back: this.CreateCubemapTexture(tV, this.FACE_BACK, VV, XV, PV, fV, IV, pV),
-           left: this.CreateCubemapTexture(tV, this.FACE_LEFT, VV, XV, PV, fV, IV, pV),
-           right: this.CreateCubemapTexture(tV, this.FACE_RIGHT, VV, XV, PV, fV, IV, pV),
-           up: this.CreateCubemapTexture(tV, this.FACE_UP, VV, XV, PV, fV, IV, pV),
- ... (27 more removed lines; see GitHub link above)
+     var RU = !1;
+     try {
+       RU = "undefined" !== typeof localStorage
+     } catch (pU) {}
+     var DU = "undefined" !== typeof process,
+       VU = RU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || DU && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(UU) {
+         return ""
+       };
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L52` → after: `L77-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L77-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/648.js#L77-L218) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/648.js#L52)

```diff
-             wV += TV * cV
+             };
+           return mU
+         }(UU, oU, VU, yU, DU),
+         MU = kU.languageServiceHost,
+         ZU = kU.updateFile,
+         TU = kU.deleteFile,
+         hU = yU.createLanguageService(MU),
+         pU = hU.getCompilerOptionsDiagnostics();
+       if (pU.length) {
+         var mU = PU(UU, RU, yU);
+         throw new Error(yU.formatDiagnostics(pU, mU.compilerHost))
+       }
+       return {
+         name: "vfs",
+         sys: UU,
+         languageService: hU,
+ ... (126 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/648.js` (Changed code · before: `L54-L170` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-af4b80dc652343b58b6f1f9628996b0b715655c363902abbac1cdb186572f873) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/648.js#L220-L228) · [Before (L54-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/648.js#L54-L170)

```diff
-         return jV
-       }
-       static CalcProjectionSpherical(VV, XV, PV, tV, pV, fV) {
-         let IV = Math.atan2(VV.z, VV.x);
-         const SV = Math.acos(VV.y);
-         for (; IV < -Math.PI;) IV += 2 * Math.PI;
-         for (; IV > Math.PI;) IV -= 2 * Math.PI;
-         let gV = IV / Math.PI;
-         const jV = SV / Math.PI;
-         gV = .5 * gV + .5;
-         let ZV = Math.round(gV * PV);
-         ZV < 0 ? ZV = 0 : ZV >= PV && (ZV = PV - 1);
-         let cV = Math.round(jV * tV);
-         cV < 0 ? cV = 0 : cV >= tV && (cV = tV - 1);
-         const bV = fV ? tV - cV - 1 : cV;
-         return {
- ... (101 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(oU) {
+           var yU = RU.has(oU.fileName);
+           return UU.writeFile(oU.fileName, oU.text), RU.set(oU.fileName, oU), yU
+         },
+         deleteFile: function(oU) {
+           var yU = RU.has(oU.fileName);
+           return RU.delete(oU.fileName), UU.deleteFile(oU.fileName), yU
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/649.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/649.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L70` → after: `L4-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L4-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L4-L2276) · [Before (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L4-L70)

```diff
-   55598: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _KTXTextureLoader: () => LV
-     });
-     var tV = PV(41666);
-     class pV {
-       constructor(VV, XV) {
-         if (this.data = VV, this.isInvalid = !1, !pV.IsValid(VV)) return this.isInvalid = !0, void tV.d.Error("texture missing KTX identifier");
-         const PV = Uint32Array.BYTES_PER_ELEMENT,
-           fV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * PV),
-           IV = 67305985 === fV.getUint32(0, !0);
-         return this.glType = fV.getUint32(1 * PV, IV), this.glTypeSize = fV.getUint32(2 * PV, IV), this.glFormat = fV.getUint32(3 * PV, IV), this.glInternalFormat = fV.getUint32(4 * PV, IV), this.glBaseInternalFormat = fV.getUint32(5 * PV, IV), this.pixelWidth = fV.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(VV, XV) {
-         switch (this.loadType) {
-           case pV.COMPRESSED_2D:
- ... (51 more removed lines; see GitHub link above)
+   55863: (UU, oU, yU) => {
+     var qU = "/index.js",
+       RU = {};
+     (UU => {
+       var oU = Object.defineProperty,
+         RU = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (UU, yU) => {
+           for (var qU in yU) oU(UU, qU, {
+             get: yU[qU],
+             enumerable: !0
+           })
+         }),
+         DU = {};
+       RU(DU, {
+         ANONYMOUS: () => E3,
+         AccessFlags: () => MD,
+         AssertionLevel: () => ly,
+ ... (2257 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L72-L93` → after: `L2278-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2278-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2278-L2299) · [Before (L72-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L72-L93)

```diff
-           case "setDefaultDecoderOptions":
-             VV.KTX2Decoder.DefaultDecoderOptions = PV.data.options;
-             break;
-           case "decode":
-             XV.decode(PV.data.data, PV.data.caps, PV.data.options).then((VV => {
-               const XV = [];
-               for (let PV = 0; PV < VV.mipmaps.length; ++PV) {
-                 const tV = VV.mipmaps[PV];
-                 tV && tV.data && XV.push(tV.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: VV
-               }, XV)
-             })).catch((VV => {
- ... (6 more removed lines; see GitHub link above)
+       }
+ 
+       function PU(UU, oU) {
+         if (void 0 !== UU)
+           for (let yU = UU.length - 1; yU >= 0; yU--) {
+             const qU = oU(UU[yU], yU);
+             if (qU) return qU
+           }
+       }
+ 
+       function pU(UU, oU) {
+         if (void 0 !== UU)
+           for (let yU = 0; yU < UU.length; yU++) {
+             const qU = oU(UU[yU], yU);
+             if (void 0 !== qU) return qU
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L96-L107` → after: `L2302-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2302-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2302-L2309) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L96-L107)

```diff
-     }! function(VV) {
-       VV[VV.ETC1S = 0] = "ETC1S", VV[VV.UASTC4x4 = 1] = "UASTC4x4", VV[VV.RGBA32 = 2] = "RGBA32"
-     }(fV || (fV = {})),
-     function(VV) {
-       VV[VV.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", VV[VV.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", VV[VV.BC7_RGBA = 1] = "BC7_RGBA", VV[VV.BC3_RGBA = 2] = "BC3_RGBA", VV[VV.BC1_RGB = 3] = "BC1_RGB", VV[VV.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", VV[VV.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(IV || (IV = {})),
-     function(VV) {
-       VV[VV.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", VV[VV.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", VV[VV.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", VV[VV.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(SV || (SV = {}));
-     class bV {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+ 
+       function CU(UU, oU, yU) {
+         let qU = yU;
+         if (UU) {
+           let yU = 0;
+           for (const RU of UU) qU = oU(qU, RU, yU), yU++
+         }
+         return qU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L109-L144` → after: `L2311-L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2311-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2311-L2316) · [Before (L109-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L109-L144)

```diff
-       static _Initialize(VV) {
-         if (bV._WorkerPoolPromise || bV._DecoderModulePromise) return;
-         const XV = {
-           wasmBaseUrl: jV.i.ScriptBaseUrl,
-           jsDecoderModule: jV.i.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: jV.i.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
-           wasmZSTDDecoder: jV.i.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
-         };
-         VV && "function" === typeof Worker && "undefined" !== typeof URL ? bV._WorkerPoolPromise = new Promise((PV => {
- ... (20 more removed lines; see GitHub link above)
+ 
+       function wU(UU, oU, yU) {
+         const qU = [];
+         Fq.assertEqual(UU.length, oU.length);
+         for (let RU = 0; RU < UU.length; RU++) qU.push(yU(UU[RU], oU[RU], RU));
+         return qU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L146-L195` → after: `L2318-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2318-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2318-L2398) · [Before (L146-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L146-L195)

```diff
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bV.DefaultNumWorkers;
-         this._engine = VV;
-         const PV = "object" === typeof XV && XV.workerPool || bV.WorkerPool;
-         if (PV) bV._WorkerPoolPromise = Promise.resolve(PV);
-         else {
-           "object" === typeof XV ? bV._KTX2DecoderModule = XV?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (bV._KTX2DecoderModule = KTX2DECODER);
-           const VV = "number" === typeof XV ? XV : XV.numWorkers ?? bV.DefaultNumWorkers;
-           bV._Initialize(VV)
-         }
-       }
-       async _uploadAsync(VV, XV, PV) {
-         const tV = await this._decodeAsync(VV, PV);
-         this._createTexture(tV, XV, PV)
-       }
-       async _decodeAsync(VV, XV) {
- ... (34 more removed lines; see GitHub link above)
+ 
+       function KU(UU, oU) {
+         if (UU.length <= 1) return UU;
+         const yU = [];
+         for (let qU = 0, RU = UU.length; qU < RU; qU++) 0 !== qU && yU.push(oU), yU.push(UU[qU]);
+         return yU
+       }
+ 
+       function FU(UU, oU) {
+         if (void 0 !== UU)
+           for (let yU = 0; yU < UU.length; yU++)
+             if (!oU(UU[yU], yU)) return !1;
+         return !0
+       }
+ 
+       function eU(UU, oU, yU) {
+ ... (65 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L197-L207` → after: `L2400-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2400-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2400-L2417) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L197-L207)

```diff
-         if (bV._DecoderModulePromise) {
-           const tV = await bV._DecoderModulePromise;
-           return bV.DefaultDecoderOptions.isDirty && (bV._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = bV.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((pV, fV) => {
-             tV.decode(VV, PV, XV).then((VV => {
-               pV(VV)
-             })).catch((VV => {
-               fV({
-                 message: VV
-               })
-             }))
-           }))
+         return UU
+       }
+ 
+       function YU(UU, oU) {
+         let yU = 0;
+         for (let qU = 0; qU < UU.length; qU++) oU(UU[qU], qU, UU) && (UU[yU] = UU[qU], yU++);
+         UU.length = yU
+       }
+ 
+       function QU(UU) {
+         UU.length = 0
+       }
+ 
+       function AU(UU, oU) {
+         let yU;
+         if (void 0 !== UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L209` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2419) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L209)

```diff
-         throw new Error("KTX2 decoder module is not available")
+         return yU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L211-L403` → after: `L2421-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2421-L2423) · [Before (L211-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L211-L403)

```diff
-       _createTexture(VV, XV, PV) {
-         if ((VV.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, XV), PV && (PV.transcodedFormat = VV.transcodedFormat, PV.isInGammaSpace = VV.isInGammaSpace, PV.hasAlpha = VV.hasAlpha, PV.transcoderName = VV.transcoderName);
-         let tV = !0;
-         switch (VV.transcodedFormat) {
-           case 32856:
-             XV.type = 0, XV.format = 5;
-             break;
-           case 33321:
-             XV.type = 0, XV.format = 6;
-             break;
-           case 33323:
-             XV.type = 0, XV.format = 7;
-             break;
-           default:
-             XV.format = VV.transcodedFormat, tV = !1
- ... (177 more removed lines; see GitHub link above)
+ 
+       function* HU(UU, oU) {
+         for (const yU of UU) yield oU(yU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L405-L409` → after: `L2425-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2425-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2425-L2548) · [Before (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L405-L409)

```diff
-       dispose() {
-         for (const VV of this._workerInfos) VV.workerPromise.then((VV => {
-           VV.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
+ 
+       function bU(UU, oU) {
+         if (void 0 !== UU)
+           for (let yU = 0; yU < UU.length; yU++) {
+             const qU = UU[yU],
+               RU = oU(qU, yU);
+             if (qU !== RU) {
+               const qU = UU.slice(0, yU);
+               for (qU.push(RU), yU++; yU < UU.length; yU++) qU.push(oU(UU[yU], yU));
+               return qU
+             }
+           }
+         return UU
+       }
+ 
+       function xU(UU) {
+ ... (108 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L411-L412` → after: `L2550-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2550-L2557) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L411-L412)

```diff
-       push(VV) {
-         this._executeOnIdleWorker(VV) || this._pendingActions.push(VV)
+ 
+       function uU(UU, oU) {
+         if (void 0 === UU) return;
+         const yU = new Map;
+         return UU.forEach(((UU, qU) => {
+           const [RU, DU] = oU(qU, UU);
+           yU.set(RU, DU)
+         })), yU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L414-L416` → after: `L2559-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2559-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2559-L2565) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L414-L416)

```diff
-       _executeOnIdleWorker(VV) {
-         for (const XV of this._workerInfos)
-           if (XV.idle) return this._execute(XV, VV), !0;
+ 
+       function XU(UU, oU) {
+         if (void 0 !== UU) {
+           if (void 0 === oU) return UU.length > 0;
+           for (let yU = 0; yU < UU.length; yU++)
+             if (oU(UU[yU])) return !0
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L419-L425` → after: `L2568-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2568-L2572) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L419-L425)

```diff
-       _execute(VV, XV) {
-         VV.idle = !1, VV.workerPromise.then((PV => {
-           XV(PV, (() => {
-             const XV = this._pendingActions.shift();
-             XV ? this._execute(VV, XV) : VV.idle = !0
-           }))
-         }))
+ 
+       function EU(UU, oU, yU) {
+         let qU;
+         for (let RU = 0; RU < UU.length; RU++) oU(UU[RU]) ? qU = void 0 === qU ? RU : qU : void 0 !== qU && (yU(qU, RU), qU = void 0);
+         void 0 !== qU && yU(qU, UU.length)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L427-L431` → after: `L2574-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2574-L2576) · [Before (L427-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L427-L431)

```diff
-     }
-     class pV extends tV {
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.DefaultOptions;
-         super([]), this._maxWorkers = VV, this._createWorkerAsync = XV, this._options = PV
+ 
+       function WU(UU, oU) {
+         return void 0 === oU || 0 === oU.length ? UU : void 0 === UU || 0 === UU.length ? oU : [...UU, ...oU]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L433-L453` → after: `L2578-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L2578-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L2578-L125584) · [Before (L433-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L433-L453)

```diff
-       push(VV) {
-         if (!this._executeOnIdleWorker(VV))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const XV = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(XV), this._execute(XV, VV)
-           } else this._pendingActions.push(VV)
-       }
-       _execute(VV, XV) {
-         VV.timeoutId && (clearTimeout(VV.timeoutId), delete VV.timeoutId), super._execute(VV, ((PV, tV) => {
-           XV(PV, (() => {
-             tV(), VV.idle && (VV.timeoutId = setTimeout((() => {
-               VV.workerPromise.then((VV => {
-                 VV.terminate()
- ... (5 more removed lines; see GitHub link above)
+ 
+       function cU(UU, oU) {
+         return oU
+       }
+ 
+       function iU(UU) {
+         return UU.map(cU)
+       }
+ 
+       function fU(UU, oU, yU) {
+         const qU = iU(UU);
+         ! function(UU, oU, yU) {
+           oU.sort(((oU, qU) => yU(UU[oU], UU[qU]) || Jy(oU, qU)))
+         }(UU, qU, yU);
+         let RU = UU[qU[0]];
+         const DU = [qU[0]];
+ ... (122991 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/649.js` (Changed code · before: `L455-L458` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c64017a2ccd0e6af8d334787a7c37b3f491306c9efe23c77cea899670d3b02c7) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/649.js#L125586) · [Before (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/649.js#L455-L458)

```diff
-     }
-     pV.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/650.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/650.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L4-L6)

```diff
-   55612: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       _TGATextureLoader: () => SV
+   55947: (UU, oU, yU) => {
+     yU.d(oU, {
+       collectImportedWorldCodePluginNames: () => ZU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L8)

```diff
-     var tV = PV(41666);
+     var qU = yU(3756),
+       RU = yU(39730),
+       DU = yU(55863),
+       VU = yU.n(DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L11-L24` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L14-L22) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L11-L24)

```diff
-       let XV = 0;
-       return {
-         id_length: VV[XV++],
-         colormap_type: VV[XV++],
-         image_type: VV[XV++],
-         colormap_index: VV[XV++] | VV[XV++] << 8,
-         colormap_length: VV[XV++] | VV[XV++] << 8,
-         colormap_size: VV[XV++],
-         origin: [VV[XV++] | VV[XV++] << 8, VV[XV++] | VV[XV++] << 8],
-         width: VV[XV++] | VV[XV++] << 8,
-         height: VV[XV++] | VV[XV++] << 8,
-         pixel_size: VV[XV++],
-         flags: VV[17]
-       }
+       return VU().isImportDeclaration(UU) && VU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
+         const oU = UU.importClause;
+         if (!oU) return !0;
+         if (oU.isTypeOnly) return !1;
+         const yU = oU.namedBindings;
+         return !(yU && !VU().isNamespaceImport(yU)) || !!oU.name || yU.elements.some((UU => !UU.isTypeOnly))
+       }(UU) || VU().isExportDeclaration(UU) && UU.moduleSpecifier && VU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
+         return !UU.isTypeOnly && (!UU.exportClause || !VU().isNamedExports(UU.exportClause) || 0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly)))
+       }(UU) ? UU.moduleSpecifier.text : VU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && VU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && VU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : VU().i … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L27-L49` → after: `L25-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L25-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L25-L61) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L27-L49)

```diff
-     function fV(VV, XV) {
-       if (XV.length < 19) return void tV.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let PV = 18;
-       const fV = pV(XV);
-       if (fV.id_length + PV > XV.length) return void tV.d.Error("Unable to load TGA file - Not enough data");
-       PV += fV.id_length;
-       let SV, gV = !1,
-         jV = !1,
-         ZV = !1;
-       switch (fV.image_type) {
-         case 9:
-           gV = !0;
-         case 1:
-           jV = !0;
-           break;
-         case 10:
- ... (7 more removed lines; see GitHub link above)
+     function MU(UU, oU, yU) {
+       if (!oU.startsWith("./") && !oU.startsWith("../")) return;
+       const RU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + oU).split("/"),
+         DU = [];
+       for (const qU of RU)
+         if ("" !== qU && "." !== qU)
+           if (".." !== qU) DU.push(qU);
+           else {
+             if (0 === DU.length) return;
+             DU.pop()
+           } const VU = DU.join("/");
+       for (const kU of [VU, `${VU}.ts`, `${VU}.js`])
+         if (kU in yU && !(0, qU.j)(kU)) return kU
+     }
+ 
+     function ZU(UU) {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L51-L85` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L63) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L51-L85)

```diff
-       const cV = fV.pixel_size >> 3,
-         bV = fV.width * fV.height * cV;
-       let kV, LV, TV, wV, nV, eV, sV;
-       if (jV && (kV = XV.subarray(PV, PV += fV.colormap_length * (fV.colormap_size >> 3))), gV) {
-         let VV, tV, pV;
-         SV = new Uint8Array(bV);
-         let fV = 0;
-         const IV = new Uint8Array(cV);
-         for (; PV < bV && fV < bV;)
-           if (VV = XV[PV++], tV = 1 + (127 & VV), 128 & VV) {
-             for (pV = 0; pV < cV; ++pV) IV[pV] = XV[PV++];
-             for (pV = 0; pV < tV; ++pV) SV.set(IV, fV + pV * cV);
-             fV += cV * tV
-           } else {
-             for (tV *= cV, pV = 0; pV < tV; ++pV) SV[fV + pV] = XV[PV++];
-             fV += tV
- ... (19 more removed lines; see GitHub link above)
+       return [...oU].sort()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L87-L171` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L65-L69) · [Before (L87-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L87-L171)

```diff
-     const IV = {
-       GetTGAHeader: pV,
-       UploadContent: fV,
-       _getImageData8bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
-         const jV = PV,
-           ZV = XV,
-           cV = VV.width,
-           bV = VV.height;
-         let kV, LV, TV, wV = 0;
-         const nV = new Uint8Array(cV * bV * 4);
-         for (TV = tV; TV !== fV; TV += pV)
-           for (LV = IV; LV !== gV; LV += SV, wV++) kV = jV[wV], nV[4 * (LV + cV * TV) + 3] = 255, nV[4 * (LV + cV * TV) + 2] = ZV[3 * kV + 0], nV[4 * (LV + cV * TV) + 1] = ZV[3 * kV + 1], nV[4 * (LV + cV * TV) + 0] = ZV[3 * kV + 2];
-         return nV
-       },
-       _getImageData16bits: function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
-         const jV = PV,
- ... (69 more removed lines; see GitHub link above)
+   },
+   55904: UU => {
+     function oU(UU) {
+       var oU = new Error("Cannot find module '" + UU + "'");
+       throw oU.code = "MODULE_NOT_FOUND", oU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/650.js` (Changed code · before: `L173` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0a405e55047d7150cf626ac714782daaab60fe218e479138d9cf5fc6606000c9) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/650.js#L71-L79) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/650.js#L173)

```diff
-   }
+     oU.keys = () => [], oU.resolve = oU, oU.id = 55904, UU.exports = oU
+   },
+   55892: () => {},
+   55873: () => {},
+   55909: () => {},
+   55884: () => {},
+   55880: () => {},
+   55868: () => {},
+   55900: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/651.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/651.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L4)

```diff
-   55621: (VV, XV, PV) => {
+   55924: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L6-L7)

```diff
-       ReadExrDataAsync: () => cX,
-       _ExrTextureLoader: () => ZX
+       default: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L9-L165` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L8-L18) · [Before (L9-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L9-L165)

```diff
-     var tV = PV(41666),
-       pV = PV(40003),
-       fV = PV(43410);
-     const IV = 4,
-       SV = 4,
-       gV = 1,
-       jV = 2,
-       ZV = 8,
-       cV = 65536,
-       bV = cV >> 3,
-       kV = 14,
-       LV = 65537,
-       TV = 1 << kV,
-       wV = TV - 1,
-       nV = 59,
-       eV = 63,
- ... (141 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(6242),
+       DU = yU(2028),
+       VU = yU(1350),
+       kU = yU.n(VU),
+       MU = yU(1799),
+       ZU = yU(1440),
+       nU = yU(6233),
+       TU = yU(6238),
+       hU = yU(6240),
+       PU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L168-L171` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L21) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L168-L171)

```diff
-       for (let XV = 1; XV < VV.length; XV++) {
-         const PV = VV[XV - 1] + VV[XV] - 128;
-         VV[XV] = PV
-       }
+       return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L175-L214` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L26-L27) · [Before (L175-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L175-L214)

```diff
-       let PV = 0,
-         tV = Math.floor((VV.length + 1) / 2),
-         pV = 0;
-       const fV = VV.length - 1;
-       for (; !(pV > fV) && (XV[pV++] = VV[PV++], !(pV > fV));) XV[pV++] = VV[tV++]
-     }! function(VV) {
-       VV[VV.NO_COMPRESSION = 0] = "NO_COMPRESSION", VV[VV.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", VV[VV.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", VV[VV.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", VV[VV.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", VV[VV.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(YV || (YV = {})),
-     function(VV) {
-       VV[VV.INCREASING_Y = 0] = "INCREASING_Y", VV[VV.DECREASING_Y = 1] = "DECREASING_Y"
-     }(UV || (UV = {}));
-     const vV = 20000630;
- 
-     function DV(VV, XV) {
-       if (VV.getUint32(0, !0) != vV) throw new Error("Incorrect OpenEXR format");
-       const PV = VV.getUint8(4),
- ... (24 more removed lines; see GitHub link above)
+       const yU = pU(UU).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${oU}" title="${yU}" aria-label="${yU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L219-L239` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L30-L39) · [Before (L219-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L219-L239)

```diff
-     function oV(VV, XV, PV, tV, pV) {
-       for (; PV < VV;) XV = XV << 8 | KV(tV, pV), PV += 8;
-       return {
-         l: XV >> (PV -= VV) & (1 << VV) - 1,
-         c: XV,
-         lc: PV
-       }
-     }
- 
-     function hV(VV, XV, PV, tV) {
-       return {
-         c: VV = VV << 8 | KV(PV, tV),
-         lc: XV += 8
-       }
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+     function CU(UU, oU) {
+       const yU = [],
+         qU = UU.toLowerCase(),
+         RU = oU.toLowerCase();
+       let DU = 0;
+       for (; DU < UU.length;) {
+         const VU = qU.indexOf(RU, DU);
+         if (-1 === VU) {
+           yU.push(UU.slice(DU));
+           break
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L241-L251` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L41-L44) · [Before (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L241-L251)

```diff
-         let VV = PV >> (tV -= 8);
-         if (VV = new Uint8Array([VV])[0], SV.value + VV > gV) return null;
-         const XV = IV[SV.value - 1];
-         for (; VV-- > 0;) IV[SV.value++] = XV
-       } else {
-         if (!(SV.value < gV)) return null;
-         IV[SV.value++] = VV
-       }
-       return {
-         c: PV,
-         lc: tV
+         VU > DU && yU.push(UU.slice(DU, VU)), yU.push((0, PU.jsx)("mark", {
+           className: "DocsHighlight",
+           children: UU.slice(VU, VU + oU.length)
+         }, VU)), DU = VU + oU.length
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L254-L287` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L48-L69) · [Before (L254-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L254-L287)

```diff
-     const GV = new Array(59);
- 
-     function JV(VV, XV, PV, tV, pV, fV) {
-       const IV = XV;
-       let SV = 0,
-         gV = 0;
-       for (; tV <= pV; tV++) {
-         if (IV.value - XV.value > PV) return;
-         let jV = oV(6, SV, gV, VV, IV);
-         const ZV = jV.l;
-         if (SV = jV.c, gV = jV.lc, fV[tV] = ZV, ZV == eV) {
-           if (IV.value - XV.value > PV) throw new Error("Error in HufUnpackEncTable");
-           jV = oV(8, SV, gV, VV, IV);
-           let ZV = jV.l + sV;
-           if (SV = jV.c, gV = jV.lc, tV + ZV > pV + 1) throw new Error("Error in HufUnpackEncTable");
-           for (; ZV--;) fV[tV++] = 0;
- ... (18 more removed lines; see GitHub link above)
+     var wU = yU(1721),
+       KU = yU(1695),
+       FU = yU(39795),
+       eU = yU(39804);
+     const lU = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L289-L332` → after: `L71-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L71-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L71-L103) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L289-L332)

```diff
-       }(fV)
-     }
- 
-     function NV(VV) {
-       return 63 & VV
-     }
- 
-     function RV(VV) {
-       return VV >> 6
-     }
- 
-     function MV(VV, XV, PV, tV, pV, fV) {
-       const IV = PV.value,
-         SV = EV(XV, PV),
-         gV = EV(XV, PV);
-       PV.value += 4;
- ... (28 more removed lines; see GitHub link above)
+       },
+       sU = (0, qU.memo)((function(UU) {
+         var oU, yU, VU, TU, hU, sU, rU;
+         let {
+           popOutDocs: aU,
+           hideDocs: OU,
+           tutorialEnabled: JU
+         } = UU;
+         const [GU, YU] = (0, qU.useState)(RU.e[0].id), QU = (0, qU.useRef)(null), AU = (0, qU.useRef)(null), [HU, bU] = (0, qU.useState)(""), [xU, NU] = (0, qU.useState)(0), [zU, vU] = (0, qU.useState)(null), [tU, gU] = (0, qU.useState)(!1), [LU, IU] = (0, qU.useState)(160), BU = … [truncated]
+         (0, qU.useEffect)((() => {
+           XU && HU.length > 0 && (bU(""), uU((UU => UU + 1)))
+         }), [XU, HU]);
+         const EU = HU.length > 0,
+           WU = (0, qU.useMemo)((() => function(UU) {
+             if (!UU) return [];
+             const oU = UU.toLowerCase(),
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L334-L360` → after: `L105-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L105-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L105-L154) · [Before (L334-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L334-L360)

```diff
-           }
-         }
-       }(ZV, SV, gV, cV),
-       function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
-         let jV = 0,
-           ZV = 0;
-         const cV = IV,
-           bV = Math.trunc(tV.value + (pV + 7) / 8);
-         for (; tV.value < bV;) {
-           let pV = hV(jV, ZV, PV, tV);
-           for (jV = pV.c, ZV = pV.lc; ZV >= kV;) {
-             const IV = XV[jV >> ZV - kV & wV];
-             if (IV.len) {
-               ZV -= IV.len;
-               const VV = qV(IV.lit, fV, jV, ZV, PV, tV, SV, gV, cV);
-               VV && (jV = VV.c, ZV = VV.lc)
- ... (11 more removed lines; see GitHub link above)
+             return yU.sort(((UU, oU) => oU.matchCount - UU.matchCount)), yU
+           }(HU)), [HU]),
+           cU = EU ? null !== (oU = null !== (yU = null === (VU = WU.find((UU => UU.doc.id === GU))) || void 0 === VU ? void 0 : VU.doc) && void 0 !== yU ? yU : null === (TU = WU[0]) || void 0 === TU ? void 0 : TU.doc) && void 0 !== oU ? oU : null : null !== (hU = RU.e.find((UU => … [truncated]
+           {
+             t: iU
+           } = (0, ZU.J)(),
+           fU = iU("codeEditor:copySnippet"),
+           Uo = (0, qU.useMemo)((() => cU ? function(UU, oU, yU, qU) {
+             let RU = oU;
+             RU = RU.replace(/\r\n/g, "\n");
+             const DU = [];
+             RU = RU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, oU, qU) => {
+               const RU = DU.length;
+               let VU = pU(qU);
+               try {
+                 VU = nU.e.highlight(qU.trimEnd(), {
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L363-L430` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L160-L163) · [Before (L363-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L363-L430)

```diff
-               if (XV == IV.lit) throw new Error("HufDecode issues")
-             }
-           }
-         }
-         const LV = 8 - pV & 7;
-         for (jV >>= LV, ZV -= LV; ZV > 0;) {
-           const VV = XV[jV << kV - ZV & wV];
-           if (!VV.len) throw new Error("HufDecode issues");
-           {
-             ZV -= VV.len;
-             const XV = qV(VV.lit, fV, jV, ZV, PV, tV, SV, gV, cV);
-             XV && (jV = XV.c, ZV = XV.lc)
-           }
-         }
-       }(ZV, cV, VV, PV, jV, gV, fV, pV, {
-         value: 0
- ... (52 more removed lines; see GitHub link above)
+               for (; DU.length > 0;) RU += `</${VU}>`, DU.pop(), DU.length > 0 && (RU += "</li>");
+               return RU
+             }(UU, oU))), RU = RU.replace(/\n{2,}/g, "\n<br/>\n");
+             for (let VU = 0; VU < DU.length; VU++) RU = RU.replace(`\0PLACEHOLDER_${VU}\0`, DU[VU]);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L432-L436` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L165-L167) · [Before (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L432-L436)

```diff
-               let IV = xV(VV[pV + XV], VV[tV + XV]);
-               TV = IV.a, nV = IV.b, IV = xV(VV[PV + XV], VV[fV + XV]), wV = IV.a, eV = IV.b, IV = xV(TV, wV), VV[pV + XV] = IV.a, VV[PV + XV] = IV.b, IV = xV(nV, eV), VV[tV + XV] = IV.a, VV[fV + XV] = IV.b
-             } else {
-               let IV = HV(VV[pV + XV], VV[tV + XV]);
-               TV = IV.a, nV = IV.b, IV = HV(VV[PV + XV], VV[fV + XV]), wV = IV.a, eV = IV.b, IV = HV(TV, wV), VV[pV + XV] = IV.a, VV[PV + XV] = IV.b, IV = HV(nV, eV), VV[tV + XV] = IV.a, VV[fV + XV] = IV.b
+               const UU = pU(qU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
+                 oU = new RegExp(UU, "gi");
+               RU = RU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(oU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L439-L442` → after: `L191-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L191-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L191-L255) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L439-L442)

```diff
-           if (PV & cV) {
-             const PV = pV + gV;
-             let tV;
-             tV = SV ? xV(VV[pV + XV], VV[PV + XV]) : HV(VV[pV + XV], VV[PV + XV]), TV = tV.a, VV[PV + XV] = tV.b, VV[pV + XV] = TV
+         }), []);
+         const [oo, yo] = (0, qU.useState)(0);
+         (0, qU.useEffect)((() => {
+           if (!EU || !AU.current) return void yo(0);
+           const UU = AU.current.querySelectorAll(".DocsHighlight").length;
+           yo(UU)
+         }), [EU, Uo]), (0, qU.useEffect)((() => {
+           if (null === zU || !AU.current) return;
+           vU(null);
+           const UU = AU.current.querySelectorAll(".DocsHighlight");
+           if (0 === UU.length) return;
+           const oU = Math.min(zU, UU.length - 1);
+           NU(oU), UU.forEach((UU => {
+             UU.classList.remove("DocsHighlightActive")
+           })), UU[oU].classList.add("DocsHighlightActive"), UU[oU].scrollIntoView({
+             block: "center",
+ ... (49 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L444-L451` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L257-L264) · [Before (L444-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L444-L451)

```diff
-         }
-         if (pV & cV) {
-           let pV = ZV;
-           const fV = ZV + tV * (PV - jV);
-           for (; pV <= fV; pV += LV) {
-             const PV = pV + kV;
-             let tV;
-             tV = SV ? xV(VV[pV + XV], VV[PV + XV]) : HV(VV[pV + XV], VV[PV + XV]), TV = tV.a, VV[PV + XV] = tV.b, VV[pV + XV] = TV
+         }), [Vo, ko]);
+         const Zo = (0, qU.useCallback)((UU => {
+           if (UU) {
+             const [oU, yU] = UU.slice(1).split("-");
+             yU && (jU.current = {
+               docId: oU,
+               subsection: yU
+             }), oU && Ro(oU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L453-L740` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L266-L277) · [Before (L453-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L453-L740)

```diff
-         }
-         jV = cV, cV >>= 1
-       }
-       return ZV
-     }
- 
-     function VX(VV) {
-       return new DataView(VV.array.buffer, VV.offset.value, VV.size)
-     }
- 
-     function XX(VV) {
-       const XV = VV.viewer.buffer.slice(VV.offset.value, VV.offset.value + VV.size),
-         PV = new Uint8Array(function(VV) {
-           let XV = VV.byteLength;
-           const PV = [];
-           let tV = 0;
- ... (272 more removed lines; see GitHub link above)
+         }), [Ro]);
+         (0, qU.useEffect)((() => {
+           const UU = jU.current;
+           UU && GU === UU.docId && (setTimeout((() => {
+             Do(UU.subsection)
+           }), 0), jU.current = null)
+         })), (0, qU.useEffect)((() => {
+           if (!AU.current) return;
+           AU.current.querySelectorAll("a.DocsAnchor").forEach((UU => {
+             UU.addEventListener("click", (oU => {
+               oU.preventDefault(), Zo(UU.dataset.id)
+             }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L742-L762` → after: `L279-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L279-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L279-L421) · [Before (L742-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L742-L762)

```diff
-         })).catch((VV => {
-           tV.d.Error("Failed to load EXR texture: ", VV)
-         }))
-       }
-     }
-     async function cX(VV) {
-       const XV = new DataView(VV),
-         PV = {
-           value: 0
-         },
-         pV = DV(XV, PV);
-       try {
-         const VV = await gX(pV, XV, PV, fX.Float);
-         return jX(VV, pV, XV, PV), VV.byteArray ? {
-           width: pV.dataWindow.xMax - pV.dataWindow.xMin + 1,
-           height: pV.dataWindow.yMax - pV.dataWindow.yMin + 1,
- ... (5 more removed lines; see GitHub link above)
+         }), [GU, Zo]);
+         const no = Object.values(lU).find((UU => (null === UU || void 0 === UU ? void 0 : UU.pageStep) === SU));
+         return (0, PU.jsx)(FU.i, {
+           tutorial: "docsOverview",
+           step: null !== (sU = null === no || void 0 === no ? void 0 : no.pageStep) && void 0 !== sU ? sU : "docsPanel",
+           text: iU(null !== (rU = null === no || void 0 === no ? void 0 : no.pageText) && void 0 !== rU ? rU : "codeEditor:tutorialDocsPanel"),
+           enabled: JU,
+           placement: "left",
+           onPrevious: no ? void 0 : OU,
+           children: (0, PU.jsxs)("div", {
+             className: "DocsPanel",
+             ref: QU,
+             children: [(0, PU.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, PU.jsx)("span", {
+ ... (127 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/651.js` (Changed code · before: `L764-L772` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fb86d65457021a6950bb0ba28a66599ebc8525c821f7a4e651e26fb4b4b7a) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/651.js#L423) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/651.js#L764-L772)

```diff
-       } catch (fV) {
-         tV.d.Error("Failed to load EXR data: ", fV)
-       }
-       return {
-         width: 0,
-         height: 0,
-         data: null
-       }
-     }
+       }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/652.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/652.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/652.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/652.js#L4-L6)

```diff
-   55782: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   55936: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       openSeasonPassRewardsCreditedPopup: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/652.js` (Changed code · before: `L8-L104` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b48d1dd08293b46de02c20b452381f566562cf32b85e894c9cfcba75e81deb3b) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/652.js#L8-L36) · [Before (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/652.js#L8-L104)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55698: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bumpVertexDeclaration",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
- ... (81 more removed lines; see GitHub link above)
+     var qU = yU(1687),
+       RU = yU(1691),
+       DU = yU(1548);
+ 
+     function VU(UU) {
+       qU.NotificationProvider.showCustomPopup({
+         body: oU => (0, DU.jsx)(RU.g, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: oU
+           },
+           children: (0, DU.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/653.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/653.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74)

#### 1. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L4)

```diff
-   55760: (VV, XV, PV) => {
+   55949: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L6)

```diff
-       b: () => IV
+       ensureLocalBloxdTypes: () => wU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L14` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L20) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(6261),
+       RU = yU(55836),
+       DU = yU(55833),
+       VU = yU(39716),
+       kU = yU(39730),
+       MU = yU(39743);
+     const ZU = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function nU(UU) {
+       return UU.replace(/^\//, "")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L16-L27` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L22-L24) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L16-L27)

```diff
-   },
-   55665: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function TU(UU) {
+       return nU((0, kU.w)(UU.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L29-L40` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L26-L28) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L29-L40)

```diff
-   },
-   55663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function hU(UU) {
+       return UU.typesVfsPath.slice(UU.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L42-L53` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L30-L35) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L42-L53)

```diff
-   },
-   55753: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesVertex",
-       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function PU(UU) {
+       return JSON.stringify({
+         name: UU.specifier,
+         types: hU(UU)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L55-L66` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L37-L44) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L55-L66)

```diff
-   },
-   55789: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     async function pU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const yU = [];
+       for await (const [qU, RU] of UU.entries()) {
+         const UU = oU ? `${oU}/${qU}` : qU;
+         "directory" !== RU.kind ? yU.push(UU) : yU.push(...await pU(RU, UU))
+       }
+       return yU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L68-L79` → after: `L46-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L46-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L46-L67) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L68-L79)

```diff
-   },
-   55704: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     async function mU(UU, oU, yU) {
+       const qU = TU(oU),
+         RU = await (0, MU.k)(UU, qU);
+       if (!RU) return;
+       const DU = new Set([hU(oU), "package.json"]);
+       if (yU)
+         for (const MU of Object.keys(oU.files)) DU.add(MU);
+       const VU = await pU(RU),
+         kU = new Set;
+       for (const TU of VU) {
+         if (DU.has(TU)) continue;
+         await (0, MU.y)(UU, `${qU}/${TU}`);
+         const oU = TU.split("/");
+         for (let UU = 1; UU < oU.length; UU++) kU.add(oU.slice(0, UU).join("/"))
+       }
+       const ZU = [...kU].sort(((UU, oU) => oU.split("/").length - UU.split("/").length));
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L81-L92` → after: `L69-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L69-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L69-L94) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L81-L92)

```diff
-   },
-   55627: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "decalVertexDeclaration",
-       fV = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function CU(UU) {
+       const oU = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const qU of Object.values(VU.e)) oU[qU.specifier] = [`.${qU.typesVfsPath}`];
+       const yU = [];
+       for (const qU of UU)
+         for (const UU of Object.keys(qU.files)) yU.push(nU((0, kU.w)(qU.name, UU)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/653.js` (Changed code · before: `L94-L404` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-860d2375b3b4073c698014a3998131e435c047f985276f84026483977321bd74) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/653.js#L96-L107) · [Before (L94-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/653.js#L94-L404)

```diff
-   },
-   55797: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55706: (VV, XV, PV) => {
-     PV.d(XV, {
- ... (295 more removed lines; see GitHub link above)
+     async function wU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const yU = new Set(oU.map((UU => UU.name))),
+         hU = Object.values(VU.e).flatMap((oU => {
+           const qU = nU(oU.typesVfsPath),
+             RU = `${TU(oU)}/package.json`;
+           return [...yU.has(oU.name) ? Object.entries(oU.files).map((yU => {
+             let [qU, RU] = yU;
+             return (0, MU.F)(UU, nU((0, kU.w)(oU.name, qU)), RU)
+           })) : [], (0, MU.F)(UU, qU, oU.types), (0, MU.F)(UU, RU, PU(oU))]
+         }));
+       await Promise.all([(0, MU.F)(UU, "node_modules/@bloxd/index.d.ts", qU.default), (0, MU.F)(UU, "node_modules/@bloxd/globals.d.ts", DU.c), (0, MU.F)(UU, "node_modules/@bloxd/lib.d.ts", RU.c), (0, MU.F)(UU, "node_modules/@bloxd/package.json", ZU), (0, MU.F)(UU, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/654.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/654.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/654.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/654.js#L4-L6)

```diff
-   55819: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   56073: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       installImageBitmapTextureLoader: () => ZU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L8-L14` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/654.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "decalFragmentDeclaration",
-       fV = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(43259),
+       RU = yU(56075),
+       DU = yU(5050);
+ 
+     function VU(UU, oU) {
+       if ("string" === typeof UU) {
+         const yU = (0, DU.n)(UU);
+         return yU ? new Blob([(0, DU.c)(yU.base64)], {
+           type: yU.mimeType || oU
+         }) : null
+       }
+       return UU instanceof Blob ? UU : new Blob([UU], {
+         type: oU
+       })
+     }
+     const kU = function(UU, oU, yU, qU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L17` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/654.js#L66) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/654.js#L17)

```diff
-   55913: (VV, XV, PV) => {
+   56075: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L19` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/654.js#L68-L69) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/654.js#L19)

```diff
-       c: () => IV
+       b: () => qU.h,
+       f: () => qU.q
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/654.js` (Changed code · before: `L21-L184` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaffR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-6e5e8bfcdd4a96e17e3d28248b5711e4cd7b74e97883511b6000d3fbb461eaff) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/654.js#L71-L72) · [Before (L21-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/654.js#L21-L184)

```diff
-     var tV = PV(43189);
-     const pV = "depthPrePass",
-       fV = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55840: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "lightFragmentDeclaration",
-       fV = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
- ... (148 more removed lines; see GitHub link above)
+     var qU = yU(43432);
+     (0, qU.x)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/655.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/655.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L4)

```diff
-   55904: (VV, XV, PV) => {
+   56169: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L6)

```diff
-       e: () => IV
+       b: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L14` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L20) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragment",
-       fV = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56155),
+       RU = yU(56175);
+ 
+     function DU(UU) {
+       (0, RU.e)(UU), (0, qU.y)(UU);
+       const oU = UU._surfaces;
+       for (const yU of oU) yU._renderingContexts.length = 0, yU._ro?.disconnect(), yU._context.unconfigure();
+       oU.length = 0;
+       try {
+         UU._disposeManagedResources?.(), UU._disposeStorageBuffers?.()
+       } finally {
+         UU._device.destroy()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L17` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L23) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L17)

```diff
-   55891: (VV, XV, PV) => {
+   56155: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L19` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L25-L31) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L19)

```diff
-       c: () => IV
+       e: () => hU,
+       i: () => wU,
+       m: () => PU,
+       o: () => pU,
+       s: () => eU,
+       u: () => KU,
+       y: () => FU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L21-L28` → after: `L33-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L33-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L33-L220) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L21-L28)

```diff
-     var tV = PV(43189);
-     PV(55857);
-     const pV = "bumpFragmentFunctions",
-       fV = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56099);
+     var RU = "Babylon Lite v1.32.0",
+       DU = yU(56163);
+ 
+     function VU(UU) {
+       return "clientWidth" in UU
+     }
+     var kU = 1;
+ 
+     function MU(UU, oU, yU) {
+       const MU = oU.getContext("webgpu");
+       MU || (0, qU.c)(54), VU(oU) && oU.setAttribute("data-engine", RU);
+       const ZU = yU?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         nU = yU?.srgb ? (TU = ZU).endsWith("-srgb") ? TU : `${TU}-srgb` : ZU;
+       var TU;
+       const hU = yU?.alphaMode ?? "opaque";
+ ... (172 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L31` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L223) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L31)

```diff
-   55883: (VV, XV, PV) => {
+   56107: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L33` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L225-L227) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L33)

```diff
-       c: () => IV
+       d: () => RU,
+       h: () => DU,
+       l: () => qU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L35-L41` → after: `L229-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L229-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L229-L244) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L35-L41)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragmentMainFunctions",
-       fV = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = globalThis.GPUTextureUsage,
+       RU = globalThis.GPUBufferUsage,
+       DU = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   56175: (UU, oU, yU) => {
+     function qU(UU) {
+       RU(UU.splice(0))
+     }
+ 
+     function RU(UU) {
+       for (const yU of UU) try {
+         yU()
+       } catch (oU) {
+         console.error("GPU resource retirement failed.", oU)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L44` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L273) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L44)

```diff
-   55899: (VV, XV, PV) => {
+   56163: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L46` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L275-L277) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L46)

```diff
-       d: () => IV
+       e: () => DU,
+       g: () => VU,
+       j: () => kU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L48-L54` → after: `L279-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L279-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L279-L339) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L48-L54)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56107);
+ 
+     function RU(UU) {
+       const oU = UU.size;
+       return "canvas" in oU ? oU.canvas : oU
+     }
+ 
+     function DU(UU) {
+       return {
+         _descriptor: UU,
+         _resolveSize: RU,
+         _colorTexture: null,
+         _colorView: null,
+         _depthTexture: null,
+         _depthView: null,
+         _width: 0,
+ ... (45 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L57` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L342) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L57)

```diff
-   55894: (VV, XV, PV) => {
+   56184: (UU, oU, yU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L59` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L344-L346) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L59)

```diff
-       c: () => IV
+       c: () => qU,
+       g: () => RU,
+       j: () => DU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L61-L68` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L348-L350) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L61-L68)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+     var qU = Float32Array,
+       RU = Float64Array,
+       DU = Uint32Array
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L70` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L352) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L70)

```diff
-   55655: (VV, XV, PV) => {
+   56188: (UU, oU, yU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L72` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L354) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L72)

```diff
-       d: () => IV
+       b: () => qU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L74-L81` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L356) · [Before (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L74-L81)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+     var qU = 16
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L83` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L358) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L83)

```diff
-   55824: (VV, XV, PV) => {
+   56099: (UU, oU, yU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L87-L93` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L362-L367) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L87-L93)

```diff
-     var tV = PV(43189);
-     const pV = "objectIdFunctions",
-       fV = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = null;
+ 
+     function RU(UU) {
+       for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), RU = 1; RU < oU; RU++) yU[RU - 1] = arguments[RU];
+       const DU = new Error(qU?.(UU, yU) ?? `#${UU}`);
+       throw DU.lite = yU, DU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L96` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L370) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L96)

```diff
-   66322: (VV, XV, PV) => {
+   56139: (UU, oU, yU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L100-L106` → after: `L374-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L374-L382) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L100-L106)

```diff
-     var tV = PV(43189);
-     const pV = "openpbrDielectricReflectance",
-       fV = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56119);
+ 
+     function RU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const yU = oU.compare,
+         RU = oU.lodMinClamp ?? 0,
+         DU = oU.lodMaxClamp ?? 32,
+         VU = void 0 !== yU || 0 !== RU || 32 !== DU ? `${yU??""}:${RU}:${DU}` : "";
+       return (0, qU.e)(UU, oU, VU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L109` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L385) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L109)

```diff
-   66327: (VV, XV, PV) => {
+   56115: (UU, oU, yU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L113-L119` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L389-L393) · [Before (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L113-L119)

```diff
-     var tV = PV(43189);
-     const pV = "openpbrGeometryInfo",
-       fV = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = null;
+ 
+     function RU(UU) {
+       const oU = qU ??= new WeakMap;
+       oU.set(UU, (oU.get(UU) ?? 0) + 1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L121-L132` → after: `L395-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L395-L397) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L121-L132)

```diff
-   },
-   66331: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "openpbrIblFunctions",
-       fV = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function DU(UU) {
+       RU(UU.texture)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L135` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L400) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L135)

```diff
-   66341: (VV, XV, PV) => {
+   56119: (UU, oU, yU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L137` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L402) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L137)

```diff
-       b: () => IV
+       e: () => kU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L139-L145` → after: `L404-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L404-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L404-L430) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L139-L145)

```diff
-     var tV = PV(43189);
-     const pV = "openpbrSubsurfaceLayerData",
-       fV = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = null,
+       RU = "nearest",
+       DU = "clamp-to-edge",
+       VU = {
+         minFilter: RU,
+         magFilter: RU,
+         mipmapFilter: RU,
+         addressModeU: DU,
+         addressModeV: DU,
+         addressModeW: DU,
+         maxAnisotropy: 1
+       };
+ 
+     function kU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L148` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L433) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L148)

```diff
-   66334: (VV, XV, PV) => {
+   56181: (UU, oU, yU) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L150` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L435-L436) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L150)

```diff
-       d: () => IV
+       d: () => vU,
+       e: () => LU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L152-L158` → after: `L438-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L438-L447) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L152-L158)

```diff
-     var tV = PV(43189);
-     const pV = "openpbrTransmissionLayerData",
-       fV = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56163),
+       RU = yU(56155);
+ 
+     function DU(UU, oU) {
+       oU._passes.length = 0, UU._currentProcessedTask = oU;
+       try {
+         oU.record()
+       } finally {
+         UU._currentProcessedTask = null
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L160-L171` → after: `L449-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L449-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L449-L460) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L160-L171)

```diff
-   },
-   66118: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "pbrBRDFFunctions",
-       fV = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var VU = yU(56184);
+ 
+     function kU(UU) {
+       const oU = UU.worldMatrixVersion;
+       if (UU._viewVer === oU) return UU._viewCache;
+       const yU = UU._viewCache,
+         qU = UU.worldMatrix,
+         RU = UU._useFloatingOrigin,
+         DU = RU ? 0 : qU[12],
+         VU = RU ? 0 : qU[13],
+         kU = RU ? 0 : qU[14];
+       return yU[0] = qU[0], yU[1] = qU[4], yU[2] = qU[8], yU[3] = 0, yU[4] = qU[1], yU[5] = qU[5], yU[6] = qU[9], yU[7] = 0, yU[8] = qU[2], yU[9] = qU[6], yU[10] = qU[10], yU[11] = 0, yU[12] = -(qU[0] * DU + qU[1] * VU + qU[2] * kU), yU[13] = -(qU[4] * DU + qU[5] * VU + qU[6] * k … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L173-L184` → after: `L462-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L462-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L462-L893) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L173-L184)

```diff
-   },
-   66151: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "pbrFragmentReflectionDeclaration",
-       fV = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var MU = null;
+ 
+     function ZU(UU) {
+       return UU._projFov === UU.fov && UU._projNear === UU.nearPlane && UU._projFar === UU.farPlane || (UU._projFov = UU.fov, UU._projNear = UU.nearPlane, UU._projFar = UU.farPlane, UU._projRev = (UU._projRev ?? 0) + 1), UU.worldMatrixVersion + (UU._projRev ?? 0)
+     }
+ 
+     function nU(UU, oU) {
+       const yU = ZU(UU);
+       if (UU._projVer === yU && UU._projAspect === oU) return UU._projCache;
+       const qU = UU._projCache;
+       return null !== MU && UU.ortho ? MU(UU, oU, qU) : function(UU, oU, yU, qU, RU) {
+         const DU = 1 / Math.tan(.5 * oU),
+           VU = RU - qU;
+         UU[0] = DU / yU, UU[5] = DU, UU[10] = -qU / VU, UU[11] = 1, UU[14] = RU * qU / VU
+       }(qU, UU.fov, oU, UU.nearPlane, UU.farPlane), UU._projVer = yU, UU._projAspect = oU, qU
+     }
+ ... (416 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L187` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1018) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L187)

```diff
-   66197: (VV, XV, PV) => {
+   56148: (UU, oU, yU) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L189` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1020-L1021) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L189)

```diff
-       c: () => IV
+       b: () => ZU,
+       f: () => nU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L191-L197` → after: `L1023-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1023-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1023-L1086) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L191-L197)

```diff
-     var tV = PV(43189);
-     const pV = "pbrIBLFunctions",
-       fV = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56099),
+       RU = yU(56107),
+       DU = yU(56115),
+       VU = yU(56119),
+       kU = yU(56125),
+       MU = yU(56134);
+ 
+     function ZU(UU, oU, yU) {
+       let kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       (oU < 1 || yU < 1) && (0, qU.c)(676, oU, yU);
+       const ZU = UU._device,
+         nU = kU.mipMaps ?? !1,
+         TU = kU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         hU = nU ? (0, MU.d)(oU, yU) : 1,
+         PU = ZU.createTexture({
+           size: {
+ ... (48 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L200` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1089) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L200)

```diff
-   55864: (VV, XV, PV) => {
+   56142: (UU, oU, yU) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L202` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1091) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L202)

```diff
-       c: () => IV
+       e: () => MU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L204-L210` → after: `L1093-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1093-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1093-L1191) · [Before (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L204-L210)

```diff
-     var tV = PV(43189);
-     const pV = "reflectionFunction",
-       fV = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56099),
+       RU = yU(56107),
+       DU = yU(56115),
+       VU = yU(56119),
+       kU = yU(56134);
+     async function MU(UU, oU) {
+       let MU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const [ZU, nU] = function(UU) {
+         const oU = UU,
+           yU = [
+             [oU.displayWidth, oU.displayHeight],
+             [oU.videoWidth, oU.videoHeight],
+             [oU.naturalWidth, oU.naturalHeight],
+             [oU.width, oU.height]
+           ];
+         for (const [qU, RU] of yU)
+ ... (83 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L213-L215` → after: `L1194-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1194-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1194-L1197) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L213-L215)

```diff
-   55857: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   56125: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       generateMipmaps: () => PU,
+       recordMipmaps: () => pU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L217-L223` → after: `L1199-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1199-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1199-L1306) · [Before (L217-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L217-L223)

```diff
-     var tV = PV(43189);
-     const pV = "samplerFragmentDeclaration",
-       fV = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56107),
+       RU = yU(56119),
+       DU = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var VU = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       kU = null,
+       MU = null,
+       ZU = null,
+       nU = null,
+       TU = null;
+ 
+     function hU(UU) {
+       const oU = UU._device;
+       oU !== TU && (kU?.clear(), kU = null, MU = null, ZU = null, nU = null, TU = null, TU = oU), MU ??= oU.createShaderModule({
+ ... (92 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L226-L236` → after: `L1309-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1309-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1309-L1311) · [Before (L226-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L226-L236)

```diff
-   66313: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "sceneFragmentDeclaration",
-       fV = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+   56134: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return Math.floor(Math.log2(Math.max(UU, oU))) + 1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L239` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1317) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L239)

```diff
-   55633: (VV, XV, PV) => {
+   56092: (UU, oU, yU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L241` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1319-L1320) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L241)

```diff
-       b: () => IV
+       e: () => ZU,
+       g: () => nU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L243-L249` → after: `L1322-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1322-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1322-L1363) · [Before (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L243-L249)

```diff
-     var tV = PV(43189);
-     const pV = "sceneUboDeclaration",
-       fV = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56099),
+       RU = yU(56107),
+       DU = yU(56115),
+       VU = yU(56119),
+       kU = yU(56125),
+       MU = yU(56134);
+ 
+     function ZU(UU, oU, yU, kU) {
+       let ZU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       (oU < 1 || yU < 1 || kU < 1) && (0, qU.c)(722, oU, yU, kU);
+       const nU = UU._device,
+         TU = ZU.mipMaps ?? !0,
+         hU = ZU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         PU = nU.createTexture({
+           size: {
+             width: oU,
+ ... (26 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/655.js` (Changed code · before: `L251-L290` → after: `L1365-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ddefa9d447a1e96c7f1173fcf8f2ea4e7eb082cd98b5a10234faff11dfb934e8) · [After (L1365-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/655.js#L1365-L1378) · [Before (L251-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/655.js#L251-L290)

```diff
-   },
-   66412: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       geometryPixelShader: () => WV
-     });
-     var tV = PV(43189),
-       pV = PV(55824),
-       fV = PV(55894);
-     const IV = "mrtFragmentDeclaration",
-       SV = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     tV.d.IncludesShadersStore[IV] || (tV.d.IncludesShadersStore[IV] = SV);
-     const gV = {
-       name: IV,
-       shader: SV
-     };
-     var jV = PV(55883),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function nU(UU, oU, yU, RU) {
+       let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       (yU < 0 || yU >= oU.layers || (0 | yU) !== yU) && (0, qU.c)(723, oU.layers, yU);
+       const VU = DU.invertY ?? !0,
+         MU = DU.premultiplyAlpha ?? !1;
+       UU._device.queue.copyExternalImageToTexture({
+         source: RU,
+         flipY: VU
+       }, {
+         texture: oU.texture,
+         origin: [0, 0, yU],
+         premultipliedAlpha: MU
+       }, [oU.width, oU.height, 1]), oU.texture.mipLevelCount > 1 && (0, kU.generateMipmaps)(UU, oU.texture, yU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/656.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/656.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L4-L17)

```diff
-   55760: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55665: (VV, XV, PV) => {
+   56214: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L21-L27` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L8-L16) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L21-L27)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L30` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L147) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L30)

```diff
-   55663: (VV, XV, PV) => {
+   56209: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L32` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L149) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L32)

```diff
-       d: () => IV
+       DDSTools: () => pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L34-L40` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L151-L159) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L34-L40)

```diff
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(40012),
+       RU = yU(41680),
+       DU = yU(56214),
+       VU = yU(43452);
+     const kU = 131072,
+       MU = 131072;
+ 
+     function ZU(UU) {
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L42-L53` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L161-L427) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L42-L53)

```diff
-   },
-   55753: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesVertex",
-       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     const nU = ZU("DXT1"),
+       TU = ZU("DXT3"),
+       hU = ZU("DXT5"),
+       PU = ZU("DX10");
+     class pU {
+       static GetDDSInfo(UU) {
+         const oU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           yU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let qU = 1;
+         oU[2] & kU && (qU = Math.max(1, oU[7]));
+         const RU = oU[21],
+           DU = RU === PU ? yU[32] : 0;
+         let VU = 0;
+         switch (RU) {
+           case 113:
+             VU = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L55-L241` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/656.js#L429) · [Before (L55-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/656.js#L55-L241)

```diff
-   },
-   55782: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55789: (VV, XV, PV) => {
-     PV.d(XV, {
- ... (171 more removed lines; see GitHub link above)
+     pU.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/657.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/657.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/657.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/657.js#L2)

```diff
- export const ids = [657];
+ export const ids = [656, 657];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/657.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/657.js#L4-L6)

```diff
-   55639: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   56225: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _DDSTextureLoader: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L15` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L40) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L15)

```diff
-     var tV = PV(43189);
-     PV(55633), PV(55635);
-     const pV = "defaultUboDeclaration",
-       fV = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(43371),
+       RU = yU(56209);
+     class DU {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(UU, oU, yU, DU) {
+         const VU = oU.Ep();
+         let kU, MU = !1,
+           ZU = 1e3;
+         if (Array.isArray(UU))
+           for (let qU = 0; qU < UU.length; qU++) {
+             const yU = UU[qU];
+             kU = RU.DDSTools.GetDDSInfo(yU), oU.width = kU.width, oU.height = kU.height, MU = (kU.isRGB || kU.isLuminance || kU.mipmapCount > 1) && oU.generateMipMaps, VU._unpackFlipY(kU.isCompressed), RU.DDSTools.UploadDDSLevels(VU, oU, yU, kU, MU, 6, -1, qU), kU.isFourCC || 1 ! … [truncated]
+           } else {
+             const DU = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L18-L20` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/657.js#L43-L45) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/657.js#L18-L20)

```diff
-   55816: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       defaultPixelShader: () => mV
+   56214: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L22-L90` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/657.js#L47-L55) · [Before (L22-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/657.js#L22-L90)

```diff
-     var tV = PV(43189),
-       pV = PV(55819);
-     const fV = "defaultFragmentDeclaration",
-       IV = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     tV.d.IncludesShadersStore[fV] || (tV.d.IncludesShadersStore[fV] = IV);
-     const SV = {
-       name: fV,
-       shader: IV
-     };
-     var gV = PV(55633),
-       jV = PV(55635),
-       ZV = PV(55639),
-       cV = PV(55824),
-       bV = PV(55829),
-       kV = PV(55836),
-       LV = PV(55686),
- ... (53 more removed lines; see GitHub link above)
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/658.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/658.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L4-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L4-L248) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L4)

```diff
-   55899: (VV, XV, PV) => {
+   56237: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _ENVTextureLoader: () => OU
+     });
+     var qU = yU(43315),
+       RU = yU(39975),
+       DU = yU(40012),
+       VU = yU(43371),
+       kU = yU(43224),
+       MU = yU(43375),
+       ZU = (yU(43476), yU(56240)),
+       nU = yU(41680),
+       TU = (yU(56249), yU(56269), yU(43449));
+     const hU = "image/png",
+       PU = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+ ... (229 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L6` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L250) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L6)

```diff
-       d: () => IV
+       e: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L14` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L252-L274) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(56214),
+       RU = yU(43375);
+     let DU = !1;
+ 
+     function VU() {
+       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L17` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L277) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L17)

```diff
-   55894: (VV, XV, PV) => {
+   56214: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L19` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L279) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L19)

```diff
-       c: () => IV
+       e: () => ZU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L21-L28` → after: `L281-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L281-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L281-L418) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L21-L28)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
+     }
+     class ZU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+ ... (122 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L30` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L420) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L30)

```diff
-   55932: (VV, XV, PV) => {
+   56249: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L32` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L422) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L32)

```diff
-       c: () => IV
+       e: () => DU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L34-L145` → after: `L424-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L424-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/658.js#L424-L462) · [Before (L34-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/658.js#L34-L145)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55897: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
- ... (96 more removed lines; see GitHub link above)
+     var qU = yU(56240),
+       RU = yU(56252);
+     class DU {
+       static ExpandRGBDTexture(UU) {
+         const oU = UU._texture;
+         if (!oU || !UU.isRGBD) return;
+         const RU = oU.Ep(),
+           DU = RU.getCaps(),
+           VU = oU.isReady;
+         let kU = !1;
+         DU.textureHalfFloatRender && DU.textureHalfFloatLinearFiltering ? (kU = !0, oU.type = 2) : DU.textureFloatRender && DU.textureFloatLinearFiltering && (kU = !0, oU.type = 1), kU && (oU.isReady = !1, oU._isRGBD = !1, oU.invertY = !1);
+         const MU = async () => {
+           const DU = RU.isWebGPU,
+             VU = DU ? 1 : 0;
+           oU.isReady = !1, DU ? await yU.e(692).then((() => yU(66897))) : await yU.e(674).then((() => yU(66903)));
+           const kU = new qU.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, RU, !1, void 0, oU.type, void 0, null, !1, void 0, VU);
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/659.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/659.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842)

#### 1. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/659.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/659.js#L4-L6)

```diff
-   55899: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   56223: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _IESTextureLoader: () => kU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(40012);
+ 
+     function RU(UU) {
+       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/659.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/659.js#L16-L27)

```diff
-   },
-   55894: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function DU(UU, oU, yU) {
+       for (; yU.length !== oU;) {
+         const oU = RU(UU.lines[UU.index++]);
+         yU.push(...oU)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/659.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/659.js#L29-L40)

```diff
-   },
-   55932: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function VU(UU, oU, yU) {
+       let RU = 0,
+         DU = 0,
+         VU = 0,
+         kU = 0,
+         MU = 0,
+         ZU = 0;
+       for (let qU = 0; qU < UU.numberOfHorizontalAngles - 1; qU++)
+         if (yU < UU.horizontalAngles[qU + 1] || qU === UU.numberOfHorizontalAngles - 2) {
+           DU = qU, VU = UU.horizontalAngles[qU], kU = UU.horizontalAngles[qU + 1];
+           break
+         } for (let qU = 0; qU < UU.numberOfVerticalAngles - 1; qU++)
+         if (oU < UU.verticalAngles[qU + 1] || qU === UU.numberOfVerticalAngles - 2) {
+           RU = qU, MU = UU.verticalAngles[qU], ZU = UU.verticalAngles[qU + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L42-L121` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/659.js#L46-L100) · [Before (L42-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/659.js#L42-L121)

```diff
-   },
-   55897: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55655: (VV, XV, PV) => {
-     PV.d(XV, {
- ... (64 more removed lines; see GitHub link above)
+     class kU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(UU, oU, yU) {
+         const qU = function(UU) {
+           const oU = {
+               lines: new TextDecoder("utf-8").decode(UU).split("\n"),
+               index: 0
+             },
+             yU = {
+               version: oU.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/660.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/660.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/660.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/660.js#L4-L6)

```diff
-   55655: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   56233: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _BasisTextureLoader: () => KU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU, RU = yU(43483),
+       DU = yU(41680),
+       VU = yU(43857),
+       kU = yU(43224);
+ 
+     function MU() {
+       const UU = 0,
+         oU = 1,
+         yU = 2,
+         qU = 3,
+         RU = 6,
+         DU = 8,
+         VU = 9,
+         kU = 10,
+         MU = 14;
+       let ZU = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L13-L30` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/660.js#L137-L284) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/660.js#L13-L30)

```diff
-       name: pV,
-       shader: fV
-     }
-   },
-   66e3: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       rgbdDecodePixelShader: () => gV
-     });
-     var tV = PV(43189),
-       pV = PV(55655);
-     const fV = "rgbdDecodePixelShader",
-       IV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     tV.d.ShadersStore[fV] || (tV.d.ShadersStore[fV] = IV);
-     const SV = [pV.d];
-     for (const jV of SV) tV.d.IncludesShadersStore[jV.name] || (tV.d.IncludesShadersStore[jV.name] = jV.shader);
-     const gV = {
- ... (2 more removed lines; see GitHub link above)
+       JSModuleURL: `${RU.m._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${RU.m._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let nU = null,
+       TU = null,
+       hU = 0;
+     const PU = async () => (nU || (nU = new Promise(((UU, oU) => {
+       TU ? UU(TU) : RU.m.LoadFileAsync(RU.m.GetBabylonScriptURL(ZU.WasmModuleURL)).then((yU => {
+         if ("function" !== typeof URL) return oU("Basis transcoder requires an environment with a URL constructor");
+         const qU = URL.createObjectURL(new Blob([`(${MU})()`], {
+           type: "application/javascript"
+         }));
+         TU = new Worker(qU), async function(UU, oU, yU) {
+           return await new Promise(((qU, DU) => {
+             const VU = oU => {
+               "init" === oU.data.action ? (UU.removeEventListener("message", VU), qU(UU)) : "error" === oU.data.action && DU(oU.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/661.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/661.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L4)

```diff
-   55655: (VV, XV, PV) => {
+   56255: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L11` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L752-L756) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "helperFunctions",
-       fV = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43520),
+       RU = yU(41034),
+       DU = yU(40003),
+       VU = yU(43240),
+       kU = yU(43693);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L13-L14` → after: `L758-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L758-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L758-L932) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L13-L14)

```diff
-       name: pV,
-       shader: fV
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class ZU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
+         this._fullscreenViewport = new RU.b(0, 0, 1, 1);
+         const yU = oU.positions ?? MU.positions,
+           DU = oU.indices ?? MU.indices;
+         this.engine = UU, this._vertexBuffers = {
+           [qU.n.PositionKind]: new qU.n(UU, yU, qU.n.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = UU.createIndexBuffer(DU), this._indexBufferLength = DU.length, this._onContextRestoredObserver = UU.Xp.add((() => {
+           this._indexBuffer = UU.createIndexBuffer(DU);
+           for (const UU in this._vertexBuffers) {
+             this._vertexBuffers[UU]._rebuild()
+           }
+ ... (159 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L17` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L936) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L17)

```diff
-   66008: (VV, XV, PV) => {
+   56269: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L19` → after: `L938-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L938-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L938-L1089) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L19)

```diff
-       rgbdEncodePixelShader: () => gV
+       Dispose: () => KU,
+       DumpData: () => wU,
+       DumpDataAsync: () => CU,
+       DumpFramebuffer: () => mU,
+       DumpTools: () => FU,
+       EncodeImageAsync: () => pU,
+       RegisterDumpTools: () => lU
+     });
+     var qU = yU(43384),
+       RU = yU(56242),
+       DU = yU(43483),
+       VU = yU(40012),
+       kU = yU(39996),
+       MU = yU(41680),
+       ZU = yU(43447),
+       nU = yU(43388);
+ ... (136 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L21-L27` → after: `L1091-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L1091-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L1091-L1367) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L21-L27)

```diff
-     var tV = PV(43189),
-       pV = PV(55655);
-     const fV = "rgbdEncodePixelShader",
-       IV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     tV.d.ShadersStore[fV] || (tV.d.ShadersStore[fV] = IV);
-     const SV = [pV.d];
-     for (const jV of SV) tV.d.IncludesShadersStore[jV.name] || (tV.d.IncludesShadersStore[jV.name] = jV.shader);
+     var qU = yU(43857),
+       RU = yU(56255),
+       DU = yU(43384),
+       VU = yU(56240),
+       kU = yU(43411),
+       MU = yU(56260),
+       ZU = yU(43388);
+     class nU extends VU.b {
+       getClassName() {
+         return "PassPostProcess"
+       }
+       constructor(UU, oU) {
+         let yU = arguments.length > 4 ? arguments[4] : void 0;
+         const qU = {
+           size: "number" === typeof oU ? oU : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (261 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L29-L30` → after: `L1369-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L1369-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/661.js#L1369-L2018) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/661.js#L29-L30)

```diff
-       name: fV,
-       shader: IV
+       CreateResizedCopy: function(UU, oU, yU) {
+         let DU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const VU = UU.iW(),
+           kU = VU.Ep(),
+           MU = new RU.c("resized" + UU.name, {
+             width: oU,
+             height: yU
+           }, VU, !UU.noMipmap, !0, UU._texture.type, !1, UU.samplingMode, !1);
+         MU.wrapU = UU.wrapU, MU.wrapV = UU.wrapV, MU.uOffset = UU.uOffset, MU.vOffset = UU.vOffset, MU.uScale = UU.uScale, MU.vScale = UU.vScale, MU.uAng = UU.uAng, MU.vAng = UU.vAng, MU.wAng = UU.wAng, MU.coordinatesIndex = UU.coordinatesIndex, MU.level = UU.level, MU.anisotropi … [truncated]
+         const ZU = new nU("pass", 1, null, DU ? qU.f.BILINEAR_SAMPLINGMODE : qU.f.NEAREST_SAMPLINGMODE, kU, !1, 0);
+         return ZU.externalTextureSamplerBinding = !0, ZU.onEffectCreatedObservable.addOnce((oU => {
+           oU.executeWhenCompiled((() => {
+             ZU.onApply = function(oU) {
+               oU.setTexture("textureSampler", UU)
+             };
+             const oU = MU.renderTarget;
+ ... (634 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/662.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/662.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L4-L6)

```diff
-   55760: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
+   56278: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _HDRTextureLoader: () => nU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L14)

```diff
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimation",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     var qU = yU(39975);
+     class RU {
+       static ConvertPanoramaToCubemap(UU, oU, yU, qU) {
+         let RU, DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           VU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (UU.length != oU * yU * 3) {
+           if (UU.length != oU * yU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           RU = 4
+         } else RU = 3;
+         return {
+           front: this.CreateCubemapTexture(qU, this.FACE_FRONT, UU, oU, yU, DU, VU, RU),
+           back: this.CreateCubemapTexture(qU, this.FACE_BACK, UU, oU, yU, DU, VU, RU),
+           left: this.CreateCubemapTexture(qU, this.FACE_LEFT, UU, oU, yU, DU, VU, RU),
+           right: this.CreateCubemapTexture(qU, this.FACE_RIGHT, UU, oU, yU, DU, VU, RU),
+           up: this.CreateCubemapTexture(qU, this.FACE_UP, UU, oU, yU, DU, VU, RU),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L16-L27)

```diff
-   },
-   55665: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bakedVertexAnimationDeclaration",
-       fV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function DU(UU, oU, yU, qU, RU, DU) {
+       RU > 0 ? (RU = function(UU, oU) {
+         return oU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, oU - 1023) : oU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, oU + 1074) : UU * Math.pow(2, oU)
+       }(1, RU - 136), UU[DU + 0] = oU * RU, UU[DU + 1] = yU * RU, UU[DU + 2] = qU * RU) : (UU[DU + 0] = 0, UU[DU + 1] = 0, UU[DU + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L29-L40)

```diff
-   },
-   55663: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesDeclaration",
-       fV = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function VU(UU, oU) {
+       let yU, qU = "";
+       for (let RU = oU; RU < UU.length - oU && (yU = String.fromCharCode(UU[RU]), "\n" != yU); RU++) qU += yU;
+       return qU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L42-L53)

```diff
-   },
-   55753: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bonesVertex",
-       fV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function kU(UU) {
+       let oU = VU(UU, 0);
+       if ("#" != oU[0] || "?" != oU[1]) throw "Bad HDR Format.";
+       let yU = !1,
+         qU = !1,
+         RU = 0;
+       do {
+         RU += oU.length + 1, oU = VU(UU, RU), "FORMAT=32-bit_rle_rgbe" == oU ? qU = !0 : 0 == oU.length && (yU = !0)
+       } while (!yU);
+       if (!qU) throw "HDR Bad header format, unsupported FORMAT";
+       RU += oU.length + 1, oU = VU(UU, RU);
+       const DU = /^-Y (.*) \+X (.*)$/g.exec(oU);
+       if (!DU || DU.length < 3) throw "HDR Bad header format, no size";
+       const kU = parseInt(DU[2]),
+         MU = parseInt(DU[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L55-L66)

```diff
-   },
-   55789: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function MU(UU, oU) {
+       return function(UU, oU) {
+         let yU = oU.height;
+         const qU = oU.width;
+         let RU, VU, kU, MU, nU, TU, hU, PU, pU = oU.dataPosition;
+         const mU = new ArrayBuffer(4 * qU),
+           CU = new Uint8Array(mU),
+           wU = new ArrayBuffer(oU.width * oU.height * 4 * 3),
+           KU = new Float32Array(wU);
+         for (; yU > 0;) {
+           if (RU = UU[pU++], VU = UU[pU++], kU = UU[pU++], MU = UU[pU++], 2 != RU || 2 != VU || 128 & kU || oU.width < 8 || oU.width > 32767) return ZU(UU, oU);
+           if ((kU << 8 | MU) != qU) throw "HDR Bad header format, wrong scan line width";
+           for (TU = 0, PU = 0; PU < 4; PU++)
+             for (hU = (PU + 1) * qU; TU < hU;)
+               if (RU = UU[pU++], VU = UU[pU++], RU > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L68-L79)

```diff
-   },
-   55704: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+ 
+     function ZU(UU, oU) {
+       let yU = oU.height;
+       const qU = oU.width;
+       let RU, VU, kU, MU, ZU, nU = oU.dataPosition;
+       const TU = new ArrayBuffer(oU.width * oU.height * 4 * 3),
+         hU = new Float32Array(TU);
+       for (; yU > 0;) {
+         for (ZU = 0; ZU < oU.width; ZU++) RU = UU[nU++], VU = UU[nU++], kU = UU[nU++], MU = UU[nU++], DU(hU, RU, VU, kU, MU, (oU.height - yU) * qU * 3 + 3 * ZU);
+         yU--
+       }
+       return hU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L81-L170` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/662.js#L152-L171) · [Before (L81-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/662.js#L81-L170)

```diff
-   },
-   55797: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55706: (VV, XV, PV) => {
-     PV.d(XV, {
- ... (74 more removed lines; see GitHub link above)
+     RU.FACE_LEFT = [new qU.q(-1, -1, -1), new qU.q(1, -1, -1), new qU.q(-1, 1, -1), new qU.q(1, 1, -1)], RU.FACE_RIGHT = [new qU.q(1, -1, 1), new qU.q(-1, -1, 1), new qU.q(1, 1, 1), new qU.q(-1, 1, 1)], RU.FACE_FRONT = [new qU.q(1, -1, -1), new qU.q(1, -1, 1), new qU.q(1, 1, -1), … [truncated]
+     class nU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(UU, oU, yU) {
+         const qU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
+           RU = kU(qU),
+           DU = MU(qU, RU),
+           VU = RU.width * RU.height,
+           ZU = new Float32Array(4 * VU);
+         for (let kU = 0; kU < VU; kU += 1) ZU[4 * kU] = DU[3 * kU], ZU[4 * kU + 1] = DU[3 * kU + 1], ZU[4 * kU + 2] = DU[3 * kU + 2], ZU[4 * kU + 3] = 1;
+         yU(RU.width, RU.height, oU.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/663.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/663.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L4` → after: `L4-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L4-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/663.js#L4-L394) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/663.js#L4)

```diff
-   55672: (VV, XV, PV) => {
+   56285: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _KTXTextureLoader: () => pU
+     });
+     var qU = yU(41680);
+     class RU {
+       constructor(UU, oU) {
+         if (this.data = UU, this.isInvalid = !1, !RU.IsValid(UU)) return this.isInvalid = !0, void qU.d.Error("texture missing KTX identifier");
+         const yU = Uint32Array.BYTES_PER_ELEMENT,
+           DU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * yU),
+           VU = 67305985 === DU.getUint32(0, !0);
+         return this.glType = DU.getUint32(1 * yU, VU), this.glTypeSize = DU.getUint32(2 * yU, VU), this.glFormat = DU.getUint32(3 * yU, VU), this.glInternalFormat = DU.getUint32(4 * yU, VU), this.glBaseInternalFormat = DU.getUint32(5 * yU, VU), this.pixelWidth = DU.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(UU, oU) {
+         switch (this.loadType) {
+           case RU.COMPRESSED_2D:
+ ... (375 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L6` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/663.js#L396) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/663.js#L6)

```diff
-       b: () => IV
+       c: () => RU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L8-L44` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/663.js#L398-L457) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L44)

```diff
-     var tV = PV(43189);
-     const pV = "instancesDeclaration",
-       fV = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55746: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "instancesVertex",
-       fV = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
- ... (21 more removed lines; see GitHub link above)
+     class qU {
+       constructor(UU) {
+         this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
+           workerPromise: Promise.resolve(UU),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
+           UU.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(UU) {
+         this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
+       }
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/664.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/664.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373)

#### 1. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/664.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/664.js#L4-L6)

```diff
-   55782: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   56301: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _TGATextureLoader: () => kU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(41680);
+ 
+     function RU(UU) {
+       let oU = 0;
+       return {
+         id_length: UU[oU++],
+         colormap_type: UU[oU++],
+         image_type: UU[oU++],
+         colormap_index: UU[oU++] | UU[oU++] << 8,
+         colormap_length: UU[oU++] | UU[oU++] << 8,
+         colormap_size: UU[oU++],
+         origin: [UU[oU++] | UU[oU++] << 8, UU[oU++] | UU[oU++] << 8],
+         width: UU[oU++] | UU[oU++] << 8,
+         height: UU[oU++] | UU[oU++] << 8,
+         pixel_size: UU[oU++],
+         flags: UU[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L13-L81` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/664.js#L88-L156) · [Before (L13-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/664.js#L13-L81)

```diff
-       name: pV,
-       shader: fV
-     }
-   },
-   55698: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "bumpVertexDeclaration",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
- ... (53 more removed lines; see GitHub link above)
+       GetTGAHeader: RU,
+       UploadContent: DU,
+       _getImageData8bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = yU,
+           nU = oU,
+           TU = UU.width,
+           hU = UU.height;
+         let PU, pU, mU, CU = 0;
+         const wU = new Uint8Array(TU * hU * 4);
+         for (mU = qU; mU !== DU; mU += RU)
+           for (pU = VU; pU !== MU; pU += kU, CU++) PU = ZU[CU], wU[4 * (pU + TU * mU) + 3] = 255, wU[4 * (pU + TU * mU) + 2] = nU[3 * PU + 0], wU[4 * (pU + TU * mU) + 1] = nU[3 * PU + 1], wU[4 * (pU + TU * mU) + 0] = nU[3 * PU + 2];
+         return wU
+       },
+       _getImageData16bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = yU,
+           nU = UU.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L83-L125` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/664.js#L158-L171) · [Before (L83-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/664.js#L83-L125)

```diff
-     var gV = PV(55633),
-       jV = PV(55635),
-       ZV = PV(66110),
-       cV = PV(55648),
-       bV = PV(55686),
-       kV = PV(55655),
-       LV = PV(66118),
-       TV = PV(55663),
-       wV = PV(55665),
-       nV = PV(55672),
-       eV = PV(55681),
-       sV = PV(55691),
-       YV = PV(66127),
-       UV = PV(55698),
-       CV = PV(55704),
-       lV = PV(55706),
- ... (27 more removed lines; see GitHub link above)
+     class kU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(UU, oU, yU) {
+         const qU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
+           VU = RU(qU);
+         yU(VU.width, VU.height, oU.generateMipMaps, !1, (() => {
+           DU(oU, qU)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/665.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/665.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577)

#### 1. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/665.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/665.js#L4-L6)

```diff
-   55789: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV
+   56305: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ReadExrDataAsync: () => To,
+       _ExrTextureLoader: () => no
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L8-L100` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/665.js#L9-L771) · [Before (L8-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/665.js#L8-L100)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   55704: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
- ... (77 more removed lines; see GitHub link above)
+     var qU = yU(41680),
+       RU = yU(40012),
+       DU = yU(43452);
+     const VU = 4,
+       kU = 4,
+       MU = 1,
+       ZU = 2,
+       nU = 8,
+       TU = 65536,
+       hU = TU >> 3,
+       PU = 14,
+       pU = 65537,
+       mU = 1 << PU,
+       CU = mU - 1,
+       wU = 59,
+       KU = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/666.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/666.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030)

#### 1. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L4)

```diff
-   55789: (VV, XV, PV) => {
+   56486: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertex",
-       fV = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L17)

```diff
-   55704: (VV, XV, PV) => {
+   56378: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L19)

```diff
-       b: () => IV
+       c: () => VU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneVertexDeclaration",
-       fV = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L30)

```diff
-   55797: (VV, XV, PV) => {
+   56327: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L32)

```diff
-       b: () => IV
+       e: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L34-L37` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L34-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertex",
-       fV = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     yU(56318), yU(56325);
+     const RU = "defaultUboDeclaration",
+       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L43-L45)

```diff
-   55706: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
+   56307: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultVertexShader: () => EU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L47-L50` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L48-L52) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "fogVertexDeclaration",
-       fV = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243),
+       RU = yU(56310);
+     const DU = "defaultVertexDeclaration",
+       VU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L54-L63` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L56-L91) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L54-L63)

```diff
-     }
-   },
-   55734: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "logDepthDeclaration",
-       fV = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(56327),
+       TU = yU(56336),
+       hU = yU(56342),
+       PU = yU(56349),
+       pU = yU(56353),
+       mU = yU(56356),
+       CU = yU(56358),
+       wU = yU(56367),
+       KU = yU(56376),
+       FU = yU(56378),
+       eU = yU(56386),
+       lU = yU(56394),
+       sU = yU(56403),
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L67-L97` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/666.js#L95-L101) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/666.js#L67-L97)

```diff
-     }
-   },
-   55812: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV
-     });
-     var tV = PV(43189);
-     const pV = "logDepthVertex",
-       fV = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
-     }
-   },
-   65940: (VV, XV, PV) => {
- ... (15 more removed lines; see GitHub link above)
+     };
+     var SU = yU(56504);
+     const dU = "defaultVertexShader",
+       uU = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     qU.c.ShadersStore[dU] || (qU.c.ShadersStore[dU] = uU);
+     const XU = [RU.d, kU, MU.e, ZU.c, nU.e, TU.c, hU.d, PU.b, pU.e, mU.b, CU.e, wU.c, KU.d, FU.c, eU.b, lU.c, sU.b, rU.c, aU.c, OU.d, JU.e, GU.e, YU.d, QU.b, AU.e, HU.c, bU.b, xU.e, NU.d, zU.c, vU.c, tU.d, gU.c, LU.c, jU, SU.d];
+     for (const WU of XU) qU.c.IncludesShadersStore[WU.name] || (qU.c.IncludesShadersStore[WU.name] = WU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L4)

```diff
-   55904: (VV, XV, PV) => {
+   56460: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56353: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (24 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L8-L11` → after: `L47-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L47-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L47-L167) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragment",
-       fV = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bonesVertex",
+       DU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56492: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "clipPlaneVertex",
+       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+ ... (105 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L17` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L173) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L17)

```diff
-   55891: (VV, XV, PV) => {
+   56410: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L21-L25` → after: `L177-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L177-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L177-L206) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L21-L25)

```diff
-     var tV = PV(43189);
-     PV(55857);
-     const pV = "bumpFragmentFunctions",
-       fV = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "lightVxUboDeclaration",
+       DU = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56429: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L31` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L212) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L31)

```diff
-   55883: (VV, XV, PV) => {
+   56367: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L35-L38` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L216-L219) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L35-L38)

```diff
-     var tV = PV(43189);
-     const pV = "bumpFragmentMainFunctions",
-       fV = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "mainUVVaryingDeclaration",
+       DU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L44` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L225) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L44)

```diff
-   55850: (VV, XV, PV) => {
+   56325: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L48-L51` → after: `L229-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L229-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L229-L258) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L48-L51)

```diff
-     var tV = PV(43189);
-     const pV = "clusteredLightingFunctions",
-       fV = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "meshUboDeclaration",
+       DU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56443: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "morphTargetsVertex",
+       DU = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L57` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L264) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L57)

```diff
-   55908: (VV, XV, PV) => {
+   56434: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L61-L64` → after: `L268-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L268-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L268-L284) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L61-L64)

```diff
-     var tV = PV(43189);
-     const pV = "decalFragment",
-       fV = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "morphTargetsVertexGlobal",
+       DU = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56415: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "morphTargetsVertexGlobalDeclaration",
+       DU = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L70` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L290) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L70)

```diff
-   55918: (VV, XV, PV) => {
+   56468: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L74-L77` → after: `L294-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L294-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/667.js#L294-L401) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/667.js#L74-L77)

```diff
-     var tV = PV(43189);
-     const pV = "lightFragment",
-       fV = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "prePassVertex",
+       DU = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56358: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "prePassVertexDeclaration",
+       DU = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L4)

```diff
-   55899: (VV, XV, PV) => {
+   56511: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L6)

```diff
-       d: () => IV
+       b: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragment",
-       fV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "decalFragmentDeclaration",
+       DU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L17)

```diff
-   55894: (VV, XV, PV) => {
+   56627: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "clipPlaneFragmentDeclaration",
-       fV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "depthPrePass",
+       DU = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L30)

```diff
-   55932: (VV, XV, PV) => {
+   56531: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L32)

```diff
-       c: () => IV
+       e: () => VU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L34-L37)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragment",
-       fV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "lightFragmentDeclaration",
+       DU = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L43)

```diff
-   55897: (VV, XV, PV) => {
+   56538: (UU, oU, yU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L45)

```diff
-       b: () => IV
+       e: () => VU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L47-L50)

```diff
-     var tV = PV(43189);
-     const pV = "fogFragmentDeclaration",
-       fV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     tV.d.IncludesShadersStore[pV] || (tV.d.IncludesShadersStore[pV] = fV);
+     var qU = yU(43243);
+     const RU = "lightUboDeclaration",
+       DU = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L56-L58)

```diff
-   56321: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       colorPixelShader: () => cV
+   56542: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L60-L69` → after: `L60-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L60-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/668.js#L60-L180) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/668.js#L60-L69)

```diff
-     var tV = PV(43189),
-       pV = PV(55894),
-       fV = PV(55897),
-       IV = PV(55899),
-       SV = PV(55932);
-     const gV = "colorPixelShader",
-       jV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     tV.d.ShadersStore[gV] || (tV.d.ShadersStore[gV] = jV);
-     const ZV = [pV.c, fV.b, IV.d, SV.c];
-     for (const bV of ZV) tV.d.IncludesShadersStore[bV.name] || (tV.d.IncludesShadersStore[bV.name] = bV.shader);
+     var qU = yU(43243);
+     const RU = "ltcHelperFunctions",
+       DU = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56367: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "mainUVVaryingDeclaration",
+       DU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+ ... (105 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L4)

```diff
-   56116: (VV, XV, PV) => {
+   56619: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L11)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertex",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L17` → after: `L17-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L17-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L17-L44) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L17)

```diff
-   56015: (VV, XV, PV) => {
+   56597: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     yU(56563);
+     const RU = "bumpFragmentFunctions",
+       DU = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56591: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L21-L24` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L48-L51) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L21-L24)

```diff
-     var tV = PV(43189);
-     const pV = "bumpVertexDeclaration",
-       fV = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L30` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L57) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L30)

```diff
-   55964: (VV, XV, PV) => {
+   56605: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L34-L38` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L61-L64) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L34-L38)

```diff
-     var tV = PV(43189);
-     PV(55950), PV(55957);
-     const pV = "defaultUboDeclaration",
-       fV = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     tV.d.IncludesShadersStoreWGSL[pV] || (tV.d.IncludesShadersStoreWGSL[pV] = fV);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L44` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L70) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L44)

```diff
-   55979: (VV, XV, PV) => {
+   56342: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L46` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/669.js#L72) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/669.js#L46)

```diff
-       b: () => IV
+       d: () => VU
```
