# Changed — Bundle Modifications Report (Part 024 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `24 / 83` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1129-L1238` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L214-L215) · [Before (L1129-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1129-L1238)

```diff
-       return PV
-     }
- 
-     function QX(VV, XV, PV) {
-       var tV;
-       if ("string" === typeof VV) {
-         if (!XV) return VV;
-         const tV = function(VV) {
-           return VV.replace(uX, "$1-webkit-mask-clip: $3; $2")
-         }(VV);
-         return null === PV.pointer ? tV : function(VV, XV) {
-           return VV.replace(iX, (VV => VV.replace(zX, ((VV, PV, tV) => {
-             const pV = PV.toLowerCase(),
-               fV = rX[XV][pV];
-             if (void 0 === tV) return "none" === fV ? aX : dX;
-             const IV = tV.toLowerCase();
- ... (94 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(UU, oU) {
+         oU.referrerPolicy = UU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1240-L1242` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L217-L218) · [Before (L1240-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1240-L1242)

```diff
-       sync(VV, XV) {
-         const PV = this.domOffsetAt(VV);
-         XV ? this.replayer.play(PV) : this.replayer.pause(PV), this.lastDomCheckMs = performance.now()
+       static get PreprocessUrl() {
+         return hU.f.PreprocessUrl
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1244-L1245` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L221) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1244-L1245)

```diff
-       update(VV, XV, PV) {
-         PV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = PV, this.placeVideoOverCanvas()), XV && PV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = PV, this.checkDrift(VV))
+       static set PreprocessUrl(UU) {
+         hU.f.PreprocessUrl = UU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1247-L1250` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L223-L224) · [Before (L1247-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1247-L1250)

```diff
-       setSpeed(VV) {
-         this.replayer.setConfig({
-           speed: VV
-         })
+       static LoadImage(UU, oU, yU, qU, RU, DU) {
+         return (0, hU.q)(UU, oU, yU, qU, RU, DU)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1252-L1253` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L227) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1252-L1253)

```diff
-       invalidateCanvasRect() {
-         this.lastCanvasRectMs = -1 / 0
+       static LoadFile(UU, oU, yU, qU, RU, DU) {
+         return (0, hU.m)(UU, oU, yU, qU, RU, DU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1255-L1256` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L229-L237) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1255-L1256)

```diff
-       destroy() {
-         this.replayer.destroy()
+       static async LoadFileAsync(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((yU, qU) => {
+           (0, hU.m)(UU, (UU => {
+             yU(UU)
+           }), void 0, void 0, oU, ((UU, oU) => {
+             qU(oU)
+           }))
+         }))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1258-L1259` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L239-L245) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1258-L1259)

```diff
-       domOffsetAt(VV) {
-         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
+       static GetAssetUrl(UU) {
+         if (!UU) return "";
+         if (qU.AssetBaseUrl && UU.startsWith(qU._DefaultAssetsUrl)) {
+           const oU = qU.AssetBaseUrl.endsWith("/") ? qU.AssetBaseUrl.slice(0, -1) : qU.AssetBaseUrl;
+           return UU.replace(qU._DefaultAssetsUrl, oU)
+         }
+         return UU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1261-L1263` → after: `L247-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L247-L257) · [Before (L1261-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1261-L1263)

```diff
-       checkDrift(VV) {
-         const XV = this.domOffsetAt(VV);
-         XV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - XV) > 400 && this.replayer.play(XV)
+       static GetBabylonScriptURL(UU, oU) {
+         if (!UU) return "";
+         if (UU.startsWith(qU._DefaultCdnUrl))
+           if (qU.ScriptBaseUrl) {
+             const oU = qU.ScriptBaseUrl.endsWith("/") ? qU.ScriptBaseUrl.slice(0, -1) : qU.ScriptBaseUrl;
+             UU = UU.replace(qU._DefaultCdnUrl, oU)
+           } else if (qU._CdnVersion) {
+           const oU = `${qU._DefaultCdnUrl}/v${qU._CdnVersion}`;
+           UU.startsWith(oU) || (UU = UU.replace(qU._DefaultCdnUrl, oU))
+         }
+         return UU = qU.ScriptPreprocessUrl(UU), oU && !qU.IsAbsoluteUrl(UU) && (UU = qU.GetAbsoluteUrl(UU)), UU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1265-L1275` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L259-L260) · [Before (L1265-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1265-L1275)

```diff
-       placeVideoOverCanvas() {
-         const VV = this.replayer.iframe.contentDocument,
-           XV = null === VV ? null : function(VV, XV) {
-             for (const PV of XV) {
-               const XV = VV.querySelector(PV);
-               if (null !== XV) return XV
-             }
-             return null
-           }(VV, this.canvasSelectors),
-           PV = this.videoLayer.element;
-         null !== XV ? (PV.previousSibling !== XV && XV.after(PV), PV.style.display = "", PV.style.left = `${XV.offsetLeft}px`, PV.style.top = `${XV.offsetTop}px`, PV.style.width = `${XV.offsetWidth}px`, PV.style.height = `${XV.offsetHeight}px`) : PV.style.display = "none"
+       static LoadBabylonScript(UU, oU, yU, RU) {
+         UU = qU.GetBabylonScriptURL(UU), qU.LoadScript(UU, oU, yU)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1277-L1302` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L262-L263) · [Before (L1277-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1277-L1302)

```diff
-     }
-     const JX = {
-       width: 1280,
-       height: 720
-     };
-     class NX {
-       constructor(VV, XV) {
-         this.root = VV, this.onViewportChanged = XV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(VV)
-       }
-       setViewport(VV) {
-         var XV;
-         null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (XV = this.viewport) || void 0 === XV ? void 0 : XV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV. … [truncated]
-       }
-       destroy() {
- ... (10 more removed lines; see GitHub link above)
+       static async LoadBabylonScriptAsync(UU) {
+         return UU = qU.GetBabylonScriptURL(UU), await qU.LoadScriptAsync(UU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1304-L1320` → after: `L265-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L265-L275) · [Before (L1304-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1304-L1320)

```diff
-     }
-     class RX {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xV;
-         this.urls = void 0, this.urls = new mV(VV, "video URLs", XV, PV)
-       }
-       reset(VV) {
-         this.urls.reset(VV.flatMap((VV => {
-           var XV;
-           return null !== (XV = function(VV) {
-             return "url" in VV ? null === VV.url ? null : {
-               sequence: VV.sequence,
-               url: VV.url
-             } : void 0 === VV.partUrls ? null : {
-               sequence: VV.sequence,
- ... (1 more removed lines; see GitHub link above)
+       static _LoadScriptNative(UU, oU, yU, RU) {
+         if (_native) {
+           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
+             const UU = "Loading a script as an ES module is not supported in Babylon Native";
+             return void yU?.(UU, new Error(UU))
+           }
+           qU.LoadFile(UU, (UU => {
+             try {
+               Function(UU).apply(null), oU && oU()
+             } catch (qU) {
+               yU && yU("LoadScript Error", qU)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1322-L1334` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L277-L280) · [Before (L1322-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1322-L1334)

```diff
-           }(VV)) && void 0 !== XV ? XV : []
-         })))
-       }
-       get(VV) {
-         return this.urls.get(VV)
-       }
-       update(VV, XV, PV) {
-         this.urls.request(function(VV, XV, PV, tV) {
-           return VV.filter((VV => VV.endMs > XV && VV.startMs < XV + PV && tV(VV.sequence))).map((VV => VV.sequence))
-         }(VV, XV, 12e4 * Math.max(1, PV), (VV => this.urls.needs(VV))))
-       }
-       destroy() {
-         this.urls.destroy()
+           }), void 0, void 0, !1, ((UU, oU) => {
+             yU && yU("LoadScript Error", oU)
+           }))
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1336-L1345` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L282-L284) · [Before (L1336-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1336-L1345)

```diff
-     }
-     async function MX(VV, XV, PV) {
-       const tV = [];
-       let pV = VV.length,
-         fV = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, VV.length)
-       }, (() => (async () => {
-         for (; fV < pV;) {
-           const SV = fV++;
+       static _LoadScriptWeb(UU, oU, yU, qU) {
+         let RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1347` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L286) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1347)

```diff
-             tV[SV] = await XV(VV[SV], PV)
+             importScripts(UU), oU && oU()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1349-L1350` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L288) · [Before (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1349-L1350)

```diff
-             if (PV.aborted) throw IV;
-             console.warn(`Replay video part ${SV} failed to load; playing the parts before it.`, IV), pV = Math.min(pV, SV)
+             yU?.(`Unable to load script '${UU}' in worker`, MU)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1353-L1433` → after: `L292-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L292-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L292-L307) · [Before (L1353-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1353-L1433)

```diff
-       })()))), tV.slice(0, pV)
-     }
- 
-     function AX(VV) {
-       const XV = [];
-       let PV = 0;
-       for (const ZV of VV) XV.push(PV), PV += ZV.byteLength;
-       let tV = 0;
-       const pV = PV => {
-           for (; XV[tV] > PV;) tV--;
-           for (; tV + 1 < XV.length && XV[tV + 1] <= PV;) tV++;
-           return VV[tV][PV - XV[tV]]
-         },
-         fV = VV => pV(VV) * 2 ** 24 + 65536 * pV(VV + 1) + 256 * pV(VV + 2) + pV(VV + 3);
-       let IV = 0,
-         SV = !1,
- ... (65 more removed lines; see GitHub link above)
+         if (!(0, DU.h)()) return void yU?.(`Cannot load script '${UU}' outside of a window or a worker`);
+         const VU = document.getElementsByTagName("head")[0],
+           kU = document.createElement("script");
+         RU ? (kU.setAttribute("type", "module"), kU.innerText = UU) : (kU.setAttribute("type", "text/javascript"), kU.setAttribute("src", UU)), qU && (kU.id = qU), kU.onload = () => {
+           oU && oU()
+         }, kU.onerror = oU => {
+           yU && yU(`Unable to load script '${UU}'`, oU)
+         }, VU.appendChild(kU)
+       }
+       static async LoadScriptAsync(UU, oU) {
+         return await new Promise(((yU, qU) => {
+           this.LoadScript(UU, (() => {
+             yU()
+           }), ((UU, oU) => {
+             qU(oU || new Error(UU))
+           }), oU)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1454-L1488` → after: `L310-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L310-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L310-L347) · [Before (L1454-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1454-L1488)

```diff
-       return null
-     }
- 
-     function XP(VV, XV) {
-       return (XV - VV.startMs) / 1e3
-     }
- 
-     function PP(VV) {
-       return Math.max(.4, .1 * VV)
-     }
- 
-     function tP(VV) {
-       return Math.max(.0625, Math.min(16, VV))
-     }
-     class pP {
-       constructor(VV, XV, PV, tV, pV, fV, IV) {
- ... (19 more removed lines; see GitHub link above)
+       static ReadFileAsDataURL(UU, oU, yU) {
+         const qU = new FileReader,
+           DU = {
+             onCompleteObservable: new RU.e,
+             abort: () => qU.abort()
+           };
+         return qU.onloadend = () => {
+           DU.onCompleteObservable.notifyObservers(DU)
+         }, qU.onload = UU => {
+           oU(UU.target.result)
+         }, qU.onprogress = yU, qU.readAsDataURL(UU), DU
+       }
+       static ReadFile(UU, oU, yU, qU, RU) {
+         return (0, hU.u)(UU, oU, yU, qU, RU)
+       }
+       static FileAsURL(UU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1491-L1518` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L350-L356) · [Before (L1491-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1491-L1518)

```diff
-       failedAt(VV) {
-         const XV = VP(this.segments, VV);
-         return null !== XV && this.failed.has(XV.sequence)
-       }
-       replaceSegments(VV, XV) {
-         for (const PV of this.slots.values()) this.release(PV);
-         this.slots.clear(), this.failed.clear(), this.segments = mX(VV), this.segmentUrls.reset(this.segments), this.still = XV
-       }
-       update(VV) {
-         var XV, PV;
-         this.segmentUrls.update(this.segments, VV, this.clock.speed);
-         const tV = VP(this.segments, VV),
-           pV = function(VV, XV) {
-             const PV = VV.find((VV => VV.startMs > XV));
-             return void 0 === PV ? null : PV.startMs - XV <= ("parts" in PV ? 15e3 : 8e3) ? PV : null
-           }(this.segments, VV);
- ... (12 more removed lines; see GitHub link above)
+       static UnregisterTopRootEvents(UU, oU) {
+         for (let qU = 0; qU < oU.length; qU++) {
+           const RU = oU[qU];
+           UU.removeEventListener(RU.name, RU.handler);
+           try {
+             UU.parent && UU.parent.removeEventListener(RU.name, RU.handler)
+           } catch (yU) {}
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1521-L1535` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L359-L360) · [Before (L1521-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1521-L1535)

```diff
-       getSyncStats() {
-         const {
-           frames: VV,
-           sumAbsDriftMs: XV,
-           maxAbsDriftMs: PV,
-           withinOneFrame: tV,
-           seeks: pV
-         } = this.stats;
-         return {
-           frames: VV,
-           meanAbsDriftMs: 0 === VV ? 0 : XV / VV,
-           maxAbsDriftMs: PV,
-           withinOneFrame: 0 === VV ? 1 : tV / VV,
-           seeks: pV
-         }
+       static async DumpFramebuffer(UU, oU, yU, qU) {
+         throw (0, ZU.k)("DumpTools")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1537-L1544` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L362-L363) · [Before (L1537-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1537-L1544)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+       static DumpData(UU, oU, yU, qU) {
+         throw (0, ZU.k)("DumpTools")
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1546-L1637` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L365-L366) · [Before (L1546-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1546-L1637)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const VV of this.slots.values()) this.release(VV);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(VV, XV) {
-         const {
-           video: PV
-         } = VV;
-         if (PV.seeking) return;
-         const {
-           playing: tV,
-           speed: pV
-         } = this.clock, fV = tV && pV < 16, IV = function(VV) {
- ... (76 more removed lines; see GitHub link above)
+       static async DumpDataAsync(UU, oU, yU) {
+         throw (0, ZU.k)("DumpTools")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1639-L1685` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L368-L369) · [Before (L1639-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1639-L1685)

```diff
-       playBlob(VV, XV) {
-         VV.objectUrl = URL.createObjectURL(XV), VV.video.src = VV.objectUrl
-       }
-       markFailed(VV) {
-         this.failed.add(VV.sequence), this.onLoadFailed()
-       }
-       showStill(VV) {
-         const XV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
-         null !== XV && this.stillImage.getAttribute("src") !== XV.url && (this.stillImage.src = XV.url);
-         const PV = null !== XV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         PV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", PV), this.stillShown = PV)
-       }
-       show(VV) {
-         var XV;
-         this.shown !== VV && (null === (XV = this.shown) || void 0 === XV || XV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
-       }
- ... (31 more removed lines; see GitHub link above)
+       static _IsOffScreenCanvas(UU) {
+         return void 0 !== UU.convertToBlob
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1687-L1713` → after: `L371-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L371-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L371-L393) · [Before (L1687-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1687-L1713)

```diff
-     }
-     const fP = 1 / 30,
-       IP = ["#noa-canvas", "#noa-container"];
-     class SP {
-       constructor(VV, XV) {
-         var PV, tV, pV, fV, IV, SV, gV, jV;
-         let ZV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.rc);
-           const VV = performance.now();
-           this.applySkips();
-           const XV = this.clock.timeMs();
-           this.annotations.update(XV, this.clock.speed), this.videoLayer.update(XV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(XV)) : this.domLayer.update(XV, this.clock.playing, VV);
-           const PV = this.getState();
-           (null === this.lastState || function(VV, XV) {
-             return Object.keys(VV).some((PV => "positionMs" === PV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(XV.positionMs / 1e3) : VV[PV] !== XV[PV]))
- ... (11 more removed lines; see GitHub link above)
+       static ToBlob(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           RU = arguments.length > 3 ? arguments[3] : void 0;
+         qU._IsOffScreenCanvas(UU) || UU.toBlob || (UU.toBlob = function(UU, oU, yU) {
+           setTimeout((() => {
+             const qU = atob(this.toDataURL(oU, yU).split(",")[1]),
+               RU = qU.length,
+               DU = new Uint8Array(RU);
+             for (let UU = 0; UU < RU; UU++) DU[UU] = qU.charCodeAt(UU);
+             UU(new Blob([DU]))
+           }))
+         }), qU._IsOffScreenCanvas(UU) ? UU.convertToBlob({
+           type: yU,
+           quality: RU
+         }).then((UU => oU(UU))) : UU.toBlob((function(UU) {
+           oU(UU)
+ ... (7 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1715-L1743` → after: `L395-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L395-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L395-L403) · [Before (L1715-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1715-L1743)

```diff
-         }), this.urlRefresher = new HV(null !== (IV = ZV.refreshUrls) && void 0 !== IV ? IV : null, (VV => {
-           this.videoLayer.replaceSegments(DV(VV.videoSegments), VV.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(VV.telemetryChunks)
-         })), this.clock = new QV(this.timeline.startMs, cV), this.stage = new NX(VV, (() => {
-           var VV;
-           null === (VV = this.domLayer) || void 0 === VV || VV.invalidateCanvasRect()
-         })), this.videoLayer = new pP(DV(XV.videoSegments), XV.still, this.clock, fP, cV, null !== (SV = ZV.segmentUrls) && void 0 !== SV ? SV : null, (() => {
-           this.urlRefresher.request()
-         })), this.domLayer = GX.create(this.stage.element, XV.domEvents, XV.recordedPointer, bV, null !== (gV = ZV.canvasSelectors) && void 0 !== gV ? gV : IP, null !== (jV = ZV.resourceHosts) && void 0 !== jV ? jV : [], this.videoLayer, (VV => {
-           this.stage.setViewport(VV)
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rc()
-       }
-       get markers() {
-         return this.annotations.markers
-       }
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
- ... (13 more removed lines; see GitHub link above)
+           qU.Download(UU, oU)
+         } else if (UU && "undefined" !== typeof URL) {
+           const oU = URL.createObjectURL(UU),
+             yU = window.open("");
+           if (!yU) return;
+           const qU = yU.document.createElement("img");
+           qU.onload = function() {
+             URL.revokeObjectURL(oU)
+           }, qU.src = oU, yU.document.body.appendChild(qU)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1746-L1757` → after: `L406-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L406-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L406-L427) · [Before (L1746-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1746-L1757)

```diff
-       getState() {
-         const VV = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(VV),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(VV),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
-         }
+       static EncodeScreenshotCanvasData(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           RU = arguments.length > 3 ? arguments[3] : void 0,
+           DU = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof RU && oU) {
+           if (oU) {
+             if (qU._IsOffScreenCanvas(UU)) return void UU.convertToBlob({
+               type: yU,
+               quality: DU
+             }).then((UU => {
+               const yU = new FileReader;
+               yU.readAsDataURL(UU), yU.onloadend = () => {
+                 const UU = yU.result;
+                 oU(UU)
+               }
+             }));
+ ... (6 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1759-L1760` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L429-L435) · [Before (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1759-L1760)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+       static Download(UU, oU) {
+         if ("undefined" === typeof URL) return;
+         const yU = window.URL.createObjectURL(UU),
+           qU = document.createElement("a");
+         document.body.appendChild(qU), qU.style.display = "none", qU.href = yU, qU.download = oU, qU.addEventListener("click", (() => {
+           qU.parentElement && qU.parentElement.removeChild(qU)
+         })), qU.click(), window.URL.revokeObjectURL(yU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1762-L1763` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L437-L438) · [Before (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1762-L1763)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+       static BackCompatCameraNoPreventDefault(UU) {
+         return "boolean" === typeof UU[0] ? UU[0] : "boolean" === typeof UU[1] && UU[1]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1765-L1766` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L440-L441) · [Before (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1765-L1766)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       static CreateScreenshot(UU, oU, yU, qU) {
+         throw (0, ZU.k)("ScreenshotTools")
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1768-L1769` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L443-L444) · [Before (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1768-L1769)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       static async CreateScreenshotAsync(UU, oU, yU) {
+         throw (0, ZU.k)("ScreenshotTools")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1771-L1772` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L446-L447) · [Before (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1771-L1772)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       static CreateScreenshotUsingRenderTarget(UU, oU, yU, qU) {
+         throw (0, ZU.k)("ScreenshotTools")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1774-L1775` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L449-L450) · [Before (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1774-L1775)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       static async CreateScreenshotUsingRenderTargetAsync(UU, oU, yU) {
+         throw (0, ZU.k)("ScreenshotTools")
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1777-L1778` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L452-L453) · [Before (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1777-L1778)

```diff
-       seekToPosition(VV) {
-         this.seekToTime(this.timeline.toTime(VV))
+       static RandomId() {
+         return (0, mU.c)()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1780-L1781` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L455-L456) · [Before (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1780-L1781)

```diff
-       seekBy(VV) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
+       static IsBase64(UU) {
+         return (0, hU.k)(UU)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1783-L1784` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L458-L459) · [Before (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1783-L1784)

```diff
-       stepFrame(VV) {
-         this.clock.pause(), this.seekBy(VV * fP * 1e3)
+       static DecodeBase64(UU) {
+         return (0, hU.c)(UU)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1786-L1788` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L461-L462) · [Before (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1786-L1788)

```diff
-       setSpeed(VV) {
-         var XV;
-         this.clock.setSpeed(VV), null === (XV = this.domLayer) || void 0 === XV || XV.setSpeed(VV), this.emit()
+       static get errorsCount() {
+         return VU.d.errorsCount
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1790-L1791` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L464-L465) · [Before (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1790-L1791)

```diff
-       setSkipInactive(VV) {
-         this.skipInactive = VV, this.emit()
+       static Log(UU) {
+         VU.d.Log(UU)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1793-L1796` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L468) · [Before (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1793-L1796)

```diff
-       goToChapter(VV) {
-         const XV = this.clock.timeMs(),
-           PV = 1 === VV ? this.chapters.find((VV => VV.startMs > XV + 500)) : this.chapters.findLast((VV => VV.startMs < XV - 2e3));
-         void 0 !== PV && this.seekToTime(PV.startMs)
+       static Warn(UU) {
+         VU.d.Warn(UU)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1798-L1800` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L470-L471) · [Before (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1798-L1800)

```diff
-       destroy() {
-         var VV;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       static Error(UU) {
+         VU.d.Error(UU)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1802-L1803` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L473-L474) · [Before (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1802-L1803)

```diff
-       getNotice(VV) {
-         return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
+       static get LogCache() {
+         return VU.d.LogCache
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1805-L1813` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L476-L477) · [Before (L1805-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1805-L1813)

```diff
-       applySkips() {
-         var VV;
-         if (!this.clock.playing) return;
-         const XV = this.clock.timeMs(),
-           PV = this.timeline.nextPlayableTime(XV);
-         if (null === PV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const tV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => PV >= VV.startMs && PV < VV.endMs - 500)) : void 0,
-           pV = null !== (VV = null === tV || void 0 === tV ? void 0 : tV.endMs) && void 0 !== VV ? VV : PV;
-         pV !== XV && this.seekToTime(pV)
+       static ClearLogCache() {
+         VU.d.ClearLogCache()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1815-L1816` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L479-L480) · [Before (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1815-L1816)

```diff
-       seekToTime(VV) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       static set LogLevels(UU) {
+         VU.d.LogLevels = UU
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1818-L1820` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L482-L483) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1818-L1820)

```diff
-       syncDom() {
-         var VV;
-         null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
+       static set PerformanceLogLevel(UU) {
+         (UU & qU.PerformanceUserMarkLogLevel) !== qU.PerformanceUserMarkLogLevel ? (UU & qU.PerformanceConsoleLogLevel) !== qU.PerformanceConsoleLogLevel ? (qU.StartPerformanceCounter = qU._StartPerformanceCounterDisabled, qU.EndPerformanceCounter = qU._EndPerformanceCounterDisab … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1822-L1823` → after: `L485-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L485-L493) · [Before (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1822-L1823)

```diff
-       emit() {
-         this.emitState(this.getState())
+       static _StartPerformanceCounterDisabled(UU, oU) {}
+       static _EndPerformanceCounterDisabled(UU, oU) {}
+       static _StartUserMark(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!qU._Performance) {
+           if (!(0, DU.h)()) return;
+           qU._Performance = window.performance
+         }
+         oU && qU._Performance.mark && qU._Performance.mark(UU + "-Begin")
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1825-L1827` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L495-L496) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1825-L1827)

```diff
-       emitState(VV) {
-         this.lastState = VV;
-         for (const XV of this.listeners) XV(VV)
+       static _EndUserMark(UU) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && qU._Performance.mark && (qU._Performance.mark(UU + "-End"), qU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1829-L2327` → after: `L498-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L498-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L498-L517) · [Before (L1829-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1829-L2327)

```diff
-     }
-     const gP = 2500,
-       jP = 5;
- 
-     function ZP(VV) {
-       let {
-         label: XV,
-         Zg: PV,
-         wide: tV = !1
-       } = VV;
-       return (0, wV.jsx)("span", {
-         className: `brv-key${PV?" brv-key-held":""}${tV?" brv-key-wide":""}`,
-         children: XV
-       })
-     }
-     const cP = [{
- ... (483 more removed lines; see GitHub link above)
+       static _StartPerformanceConsole(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         oU && (qU._StartUserMark(UU, oU), console.time && console.time(UU))
+       }
+       static _EndPerformanceConsole(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         oU && (qU._EndUserMark(UU, oU), console.timeEnd(UU))
+       }
+       static _StartMarkNative(UU) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (qU._NativePerformanceCounterHandles.has(UU)) qU.Warn(`Performance counter with name ${UU} is already started.`);
+           else {
+             const oU = _native.startPerformanceCounter(UU);
+             qU._NativePerformanceCounterHandles.set(UU, oU)
+           }
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2329-L2354` → after: `L519-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L519-L529) · [Before (L2329-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2329-L2354)

```diff
-       })), [XV, PV]);
-       return (0, tV.useEffect)((() => {
-         let VV = !1;
-         return gV({
-           status: "loading"
-         }), (0, WV.B)({
-           getReplay: () => YP.d.getReplay(pV, XV, PV),
-           loadDomEvents: WV.y,
-           onPreparing: () => {
-             gV({
-               status: "preparing"
-             })
-           },
-           wait: VV => new Promise((XV => {
-             setTimeout(XV, VV)
-           })),
- ... (10 more removed lines; see GitHub link above)
+       }
+       static get Now() {
+         return MU.d.Now
+       }
+       static GetClassName(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = null;
+         if (!oU && UU.getClassName) yU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             yU = (oU ? UU : Object.getPrototypeOf(UU)).constructor.__bjsclassName__
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2356-L2362` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L531) · [Before (L2356-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2356-L2362)

```diff
-         })).catch((XV => {
-           console.error("Failed to load studio replay", XV), VV || gV({
-             status: "error",
-             message: (0, WV.o)(XV, IV("studio:replayLoadFailed"))
-           })
-         })), () => {
-           VV = !0
+           yU || (yU = typeof UU)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2364-L2524` → after: `L533-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L533-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L533-L548) · [Before (L2364-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2364-L2524)

```diff
-       }), [XV, PV, jV]), "loading" === SV.status ? (0, wV.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, wV.jsx)(FV.d, {})
-       }) : "preparing" === SV.status ? (0, wV.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, wV.jsx)(FV.d, {}), IV("studio:replayPreparing")]
-       }) : "error" === SV.status ? (0, wV.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [SV.message, (0, wV.jsx)(KV.N, {
-           onClick: () => {
-             ZV((VV => VV + 1))
-           },
-           children: IV("general:tryAgain")
-         })]
-       }) : (0, wV.jsx)(sP, {
-         className: "StudioReplayPlayer",
- ... (145 more removed lines; see GitHub link above)
+         return yU
+       }
+       static First(UU, oU) {
+         for (const yU of UU)
+           if (oU(yU)) return yU;
+         return null
+       }
+       static getFullClassName(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = null,
+           qU = null;
+         if (!oU && UU.getClassName) yU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             const RU = oU ? UU : Object.getPrototypeOf(UU);
+             yU = RU.constructor.__bjsclassName__, qU = RU.constructor.__bjsmoduleName__
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2526-L2533` → after: `L550-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L550-L558) · [Before (L2526-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2526-L2533)

```diff
-         }), [VV]), pV
-       }(pV, IV), [jV, ZV] = (0, OV.j)(), cV = (0, WV.J)(jV.get(OP)), bV = (0, WV.G)(jV.get(FP)), kV = jV.get(EP), LV = "loaded" === gV.status ? (0, WV.d)(gV.value.recordings, cV, bV) : [], TV = "loaded" === gV.status ? (0, WV.S)(gV.value.recordings, LV, kV) : [], nV = null !== (X … [truncated]
- 
-       function iV(VV) {
-         VV === eV && VV === nV || (aV.current = null, lV.current = !0, UV(!0), sV(VV), ZV((XV => {
-           (0, OV.f)(XV, EP, VV)
-         }), {
-           push: !0
+           yU || (yU = typeof UU)
+         }
+         return yU ? (null != qU ? qU + "." : "") + yU : null
+       }
+       static async DelayAsync(UU) {
+         await new Promise((oU => {
+           setTimeout((() => {
+             oU()
+           }), UU)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2537-L2541` → after: `L566-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L566-L568) · [Before (L2537-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2537-L2541)

```diff
-       function zV(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         nV !== eV && (aV.current = nV), ZV((PV => {
-           (0, OV.f)(PV, EP, nV), (0, OV.f)(PV, OP, (0, WV.j)(VV)), XV && (0, OV.f)(PV, FP, null)
-         }))
+     function KU(UU, oU) {
+       return yU => {
+         yU.__bjsclassName__ = UU, yU.__bjsmoduleName__ = null != oU ? oU : null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2543-L2631` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L570-L601) · [Before (L2543-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2543-L2631)

```diff
-       if ((0, tV.useEffect)((() => {
-           null !== kV && kV !== aV.current && sV(kV)
-         }), [kV]), (0, tV.useEffect)((() => {
-           lV.current && null !== CV.current && (lV.current = !1, CV.current.scrollIntoView({
-             block: "nearest",
-             behavior: "smooth"
-           }))
-         }), [eV, gV.status]), "loading" === gV.status) return (0, wV.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: (0, wV.jsx)(FV.d, {})
-       });
-       if ("error" === gV.status) return (0, wV.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, wV.jsx)(rV.e, {
-           name: "face-dizzy"
-         }), gV.message]
- ... (73 more removed lines; see GitHub link above)
+     }
+     qU = wU, wU.AssetBaseUrl = "", wU.UseCustomRequestHeaders = !1, wU.CustomRequestHeaders = nU.e.CustomRequestHeaders, wU.GetDOMTextContent = DU.b, wU._DefaultCdnUrl = "https://cdn.babylonjs.com", wU._CdnVersion = "9.28.0", wU._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const oU = document.createElement("a");
+       return oU.href = UU, oU.href
+     } : "function" === typeof URL && "object" === typeof location ? UU => new URL(UU, location.origin).href : () => {
+       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
+     }, wU.NoneLogLevel = VU.d.NoneLogLevel, wU.MessageLogLevel = VU.d.MessageLogLevel, wU.WarningLogLevel = VU.d.WarningLogLevel, wU.ErrorLogLevel = VU.d.ErrorLogLevel, wU.AllLogLevel = VU.d.AllLogLevel, wU.IsWindowObjectExist = DU.h, wU.PerformanceNoneLogLevel = 0, wU.Performanc … [truncated]
+     class FU {
+       constructor(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.iterations = UU, this.index = qU - 1, this._done = !1, this._fn = oU, this._successCallback = yU
+       }
+       executeNext() {
+         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+       }
+       breakLoop() {
+ ... (16 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2633-L2636` → after: `L603-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L603-L612) · [Before (L2633-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L2633-L2636)

```diff
-             })]
-           })]
-         })]
-       })
+             }
+             qU.executeNext()
+           }), DU)
+         }), qU)
+       }
+     }
+     let eU = !1;
+ 
+     function lU() {
+       eU || (eU = !0, wU.Mix = CU.l, wU.IsExponentOfTwo = CU.i, TU.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L5)

```diff
-   43805: (VV, XV, PV) => {
+   43807: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L7-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L6) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L7-L9)

```diff
-       b: () => aI,
-       c: () => iI,
-       e: () => cg
+       d: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L66` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L23) · [Before (L11-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L66)

```diff
-     var tV, pV = Object.defineProperty,
-       fV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? pV(VV, XV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: PV
-       }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
-       IV = Object.defineProperty,
-       SV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? IV(VV, XV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: PV
-       }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
-       gV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(gV || {});
-     const jV = {
- ... (40 more removed lines; see GitHub link above)
+     let qU = !1
+   },
+   43375: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(40003),
+       VU = yU(39975),
+       kU = yU(39996),
+       MU = yU(40832),
+       ZU = yU(43402);
+     class nU {
+       get wrapU() {
+         return this._wrapU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L68-L157` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L26) · [Before (L68-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L68-L157)

```diff
-     }
-     const LV = {};
- 
-     function TV(VV, XV, PV) {
-       var tV, pV;
-       const fV = null == (tV = LV[VV]) ? void 0 : tV[PV];
-       if (fV) return fV.call(XV);
-       const IV = kV(VV),
-         SV = null == (pV = Object.getOwnPropertyDescriptor(IV, PV)) ? void 0 : pV.get;
-       return SV ? ((LV[VV] || (LV[VV] = {}))[PV] = SV, SV.call(XV)) : XV[PV]
-     }
-     const wV = {};
- 
-     function nV(VV, XV, PV) {
-       const tV = `${VV}.${String(PV)}`;
-       if (wV[tV]) return wV[tV].bind(XV);
- ... (74 more removed lines; see GitHub link above)
+       set wrapU(UU) {
+         this._wrapU = UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L159-L183` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L29) · [Before (L159-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L159-L183)

```diff
-     };
- 
-     function YV(VV) {
-       return VV.nodeType === VV.ELEMENT_NODE
-     }
- 
-     function UV(VV) {
-       const XV = VV && "host" in VV && "mode" in VV && sV.host(VV) || null;
-       return Boolean(XV && "shadowRoot" in XV && sV.shadowRoot(XV) === VV)
-     }
- 
-     function CV(VV) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
-     }
- 
-     function lV(VV) {
- ... (9 more removed lines; see GitHub link above)
+       get wrapV() {
+         return this._wrapV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L185-L213` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L31-L32) · [Before (L185-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L185-L213)

```diff
-       var XV
-     }
- 
-     function EV(VV, XV) {
-       if (function(VV) {
-           return "styleSheet" in VV
-         }(VV)) {
-         let XV;
-         try {
-           XV = lV(VV.styleSheet) || function(VV) {
-             const {
-               cssText: XV
-             } = VV;
-             if (XV.split('"').length < 3) return XV;
-             const PV = ["@import", `url(${JSON.stringify(VV.href)})`];
-             return "" === VV.layerName ? PV.push("layer") : VV.layerName && PV.push(`layer(${VV.layerName})`), VV.supportsText && PV.push(`supports(${VV.supportsText})`), VV.media.length && PV.push(VV.media.mediaText), PV.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       set wrapV(UU) {
+         this._wrapV = UU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L215-L218` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L34-L35) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L215-L218)

```diff
-     }
-     class OV {
-       constructor() {
-         SV(this, "idNodeMap", new Map), SV(this, "nodeMetaMap", new WeakMap)
+       get coordinatesMode() {
+         return 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L220-L223` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L37-L38) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L220-L223)

```diff
-       getId(VV) {
-         var XV;
-         if (!VV) return -1;
-         return (null == (XV = this.getMeta(VV)) ? void 0 : XV.id) ?? -1
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L225-L226` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L40-L41) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L225-L226)

```diff
-       xpV(VV) {
-         return this.idNodeMap.get(VV) || null
+       set isCube(UU) {
+         this._texture && (this._texture.isCube = UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L228-L229` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L43-L44) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L228-L229)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L231-L232` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L46-L47) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L231-L232)

```diff
-       getMeta(VV) {
-         return this.nodeMetaMap.get(VV) || null
+       set is3D(UU) {
+         this._texture && (this._texture.is3D = UU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L234-L236` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L234-L236)

```diff
-       removeNodeFromMap(VV) {
-         const XV = this.getId(VV);
-         this.idNodeMap.delete(XV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L238-L239` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L52-L53) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L238-L239)

```diff
-       has(VV) {
-         return this.idNodeMap.has(VV)
+       set is2DArray(UU) {
+         this._texture && (this._texture.is2DArray = UU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L241-L242` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L55-L56) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L241-L242)

```diff
-       hasNode(VV) {
-         return this.nodeMetaMap.has(VV)
+       getClassName() {
+         return "ThinTexture"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L244-L246` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L58-L59) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L244-L246)

```diff
-       add(VV, XV) {
-         const PV = XV.id;
-         this.idNodeMap.set(PV, VV), this.nodeMetaMap.set(VV, XV)
+       static _IsRenderTargetWrapper(UU) {
+         return void 0 !== UU?.shareDepth
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L248-L254` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L61-L62) · [Before (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L248-L254)

```diff
-       replace(VV, XV) {
-         const PV = this.xpV(VV);
-         if (PV) {
-           const VV = this.nodeMetaMap.get(PV);
-           VV && this.nodeMetaMap.set(XV, VV)
-         }
-         this.idNodeMap.set(VV, XV)
+       constructor(UU) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ZU.d.Zero(), this._cachedBaseSize = ZU.d.Zero(), this._initialSamplingMode = 2, this._texture = nU. … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L256-L257` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L64-L65) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L256-L257)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L259-L293` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L67-L69) · [Before (L259-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L259-L293)

```diff
-     }
- 
-     function FV() {
-       return new OV
-     }
- 
-     function KV(VV) {
-       let {
-         element: XV,
-         maskInputOptions: PV,
-         tagName: tV,
-         type: pV,
-         value: fV,
-         maskInputFn: IV
-       } = VV, SV = fV || "";
-       const gV = pV && rV(pV);
- ... (19 more removed lines; see GitHub link above)
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L295-L374` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L71-L74) · [Before (L295-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L295-L374)

```diff
-       const tV = PV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == tV ? void 0 : tV[1]) ?? null
-     }
-     const iV = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       zV = /^(?:[a-z+]+:)?\/\//i,
-       uV = /^www\..*/i,
-       vV = /^(data:)([^,]*),(.*)/i;
- 
-     function DV(VV, XV) {
-       return (VV || "").replace(iV, ((VV, PV, tV, pV, fV, IV) => {
-         const SV = tV || fV || IV,
-           gV = PV || pV || "";
-         if (!SV) return VV;
-         if (zV.test(SV) || uV.test(SV)) return `url(${gV}${SV}${gV})`;
-         if (vV.test(SV)) return `url(${gV}${SV}${gV})`;
-         if ("/" === SV[0]) return `url(${gV}${function(VV){let XV="";return XV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],XV=XV.split("?")[0],XV}(XV)+SV}${gV})`;
- ... (64 more removed lines; see GitHub link above)
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L376-L455` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L76) · [Before (L376-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L376-L455)

```diff
-         return pV.push(VV), pV
-       }(VV, XV).join("/* rr_split */")
-     }
-     let GV = 1;
-     const JV = new RegExp("[^a-z0-9-_:]");
- 
-     function NV() {
-       return GV++
-     }
-     let RV, MV;
-     const AV = /^[^ \t\n\r\u000c]+/,
-       yV = /^[, \t\n\r\u000c]+/;
-     const xV = new WeakMap;
- 
-     function HV(VV, XV) {
-       return XV && "" !== XV.trim() ? VX(VV, XV) : XV
- ... (64 more removed lines; see GitHub link above)
+         return this._cachedSize
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L457-L466` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L78-L79) · [Before (L457-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L457-L466)

```diff
-       return !!PV && tX(sV.parentNode(VV), XV, PV)
-     }
- 
-     function pX(VV, XV, PV, tV) {
-       let pV;
-       if (YV(VV)) {
-         if (pV = VV, !sV.childNodes(pV).length) return !1
-       } else {
-         if (null === sV.parentElement(VV)) return !1;
-         pV = sV.parentElement(VV)
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L468-L693` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L81-L82) · [Before (L468-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L468-L693)

```diff
-       try {
-         if ("string" === typeof XV) {
-           if (tV) {
-             if (pV.closest(`.${XV}`)) return !0
-           } else if (pV.classList.contains(XV)) return !0
-         } else if (tX(pV, XV, tV)) return !0;
-         if (PV)
-           if (tV) {
-             if (pV.closest(PV)) return !0
-           } else if (pV.matches(PV)) return !0
-       } catch (fV) {}
-       return !1
-     }
- 
-     function fX(VV, XV) {
-       const {
- ... (210 more removed lines; see GitHub link above)
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L695-L749` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L84-L86) · [Before (L695-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L695-L749)

```diff
-     }
- 
-     function IX(VV) {
-       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
-     }
- 
-     function SX(VV) {
-       return !0 === VV || "all" === VV ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
- ... (39 more removed lines; see GitHub link above)
+       updateSamplingMode(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(UU, this._texture, this._texture.generateMipMaps && oU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L751-L795` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L88-L89) · [Before (L751-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L751-L795)

```diff
-       const zV = fX(VV, {
-         doc: PV,
-         mirror: tV,
-         blockClass: pV,
-         blockSelector: fV,
-         needsMask: dV,
-         inlineStylesheet: ZV,
-         maskInputOptions: cV,
-         maskTextFn: bV,
-         maskInputFn: kV,
-         dataURLOptions: TV,
-         inlineImages: wV,
-         recordCanvas: nV,
-         keepIframeSrcFn: KV,
-         newlyAddedElement: rV,
-         cssCaptured: WV
- ... (29 more removed lines; see GitHub link above)
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L797-L838` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L92) · [Before (L797-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L797-L838)

```diff
-       if ((vV.type === gV.Document || vV.type === gV.Element) && DV) {
-         LV.headWhitespace && vV.type === gV.Element && "head" === vV.tagName && (iV = !1);
-         const XV = {
-           doc: PV,
-           mirror: tV,
-           blockClass: pV,
-           blockSelector: fV,
-           needsMask: dV,
-           maskTextClass: IV,
-           maskTextSelector: SV,
-           skipChild: jV,
-           inlineStylesheet: ZV,
-           maskInputOptions: cV,
-           maskTextFn: bV,
-           maskInputFn: kV,
-           slimDOMOptions: LV,
- ... (26 more removed lines; see GitHub link above)
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1025-L1040` → after: `L95-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L95-L133) · [Before (L1025-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1025-L1040)

```diff
-     const nX = kX(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var eX, sX;
- 
-     function YX() {
-       if (sX) return eX;
-       sX = 1;
-       let VV = wX(),
-         XV = nX;
-       class PV extends Error {
-         constructor(VV, XV, tV, pV, fV, IV) {
-           super(VV), this.name = "CssSyntaxError", this.reason = VV, fV && (this.file = fV), pV && (this.source = pV), IV && (this.plugin = IV), "undefined" !== typeof XV && "undefined" !== typeof tV && ("number" === typeof XV ? (this.line = XV, this.column = tV) : (this.line = X … [truncated]
+     var TU, hU = yU(43411),
+       PU = yU(43262);
+     let pU = (() => {
+       var UU;
+       let oU, yU, ZU, TU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU, bU, xU, NU = nU,
+         zU = [],
+         vU = [],
+         tU = [],
+         gU = [],
+         LU = [],
+         IU = [],
+         BU = [],
+         jU = [],
+         SU = [],
+         dU = [],
+         uU = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1042-L1043` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L136) · [Before (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1042-L1043)

```diff
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         get hasAlpha() {
+           return this._hasAlpha
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1045-L1069` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L138-L139) · [Before (L1045-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1045-L1069)

```diff
-         showSourceCode(PV) {
-           if (!this.source) return "";
-           let tV = this.source;
-           null == PV && (PV = VV.isColorSupported), XV && PV && (tV = XV(tV));
-           let pV, fV, IV = tV.split(/\r?\n/),
-             SV = Math.max(this.line - 3, 0),
-             gV = Math.min(this.line + 2, IV.length),
-             jV = String(gV).length;
-           if (PV) {
-             let {
-               bold: XV,
-               gray: PV,
-               red: tV
-             } = VV.createColors(!0);
-             pV = VV => XV(tV(VV)), fV = VV => PV(VV)
-           } else pV = fV = VV => VV;
- ... (9 more removed lines; see GitHub link above)
+         set getAlphaFromRGB(UU) {
+           this._getAlphaFromRGB !== UU && (this._getAlphaFromRGB = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1071-L1073` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L141-L142) · [Before (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1071-L1073)

```diff
-         toString() {
-           let VV = this.showSourceCode();
-           return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1075-L1103` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L144-L145) · [Before (L1075-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1075-L1103)

```diff
-       }
-       return eX = PV, PV.default = PV, eX
-     }
-     var UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP = {};
- 
-     function lP() {
-       return UX || (UX = 1, CP.isClean = Symbol("isClean"), CP.my = Symbol("my")), CP
-     }
- 
-     function EP() {
-       if (lX) return CX;
-       lX = 1;
-       const VV = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         set coordinatesIndex(UU) {
+           this._coordinatesIndex !== UU && (this._coordinatesIndex = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1105-L1112` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L147-L148) · [Before (L1105-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1105-L1112)

```diff
-         atrule(VV, XV) {
-           let PV = "@" + VV.name,
-             tV = VV.params ? this.rawValue(VV, "params") : "";
-           if ("undefined" !== typeof VV.raws.afterName ? PV += VV.raws.afterName : tV && (PV += " "), VV.nodes) this.block(VV, PV + tV);
-           else {
-             let pV = (VV.raws.between || "") + (XV ? ";" : "");
-             this.builder(PV + tV + pV, VV)
-           }
+         get coordinatesIndex() {
+           return this._coordinatesIndex
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1114-L1125` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L150-L151) · [Before (L1114-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1114-L1125)

```diff
-         beforeAfter(VV, XV) {
-           let PV;
-           PV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === XV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
-           let tV = VV.parent,
-             pV = 0;
-           for (; tV && "root" !== tV.type;) pV += 1, tV = tV.parent;
-           if (PV.includes("\n")) {
-             let XV = this.raw(VV, null, "indent");
-             if (XV.length)
-               for (let VV = 0; VV < pV; VV++) PV += XV
-           }
-           return PV
+         set coordinatesMode(UU) {
+           this._coordinatesMode !== UU && (this._coordinatesMode = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1127-L1129` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L153-L154) · [Before (L1127-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1127-L1129)

```diff
-         block(VV, XV) {
-           let PV, tV = this.raw(VV, "between", "beforeOpen");
-           this.builder(XV + tV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), PV = this.raw(VV, "after")) : PV = this.raw(VV, "after", "emptyBody"), PV && this.builder(PV), this.builder("}", VV, "end")
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1131-L1139` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L156-L157) · [Before (L1131-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1131-L1139)

```diff
-         body(VV) {
-           let XV = VV.nodes.length - 1;
-           for (; XV > 0 && "comment" === VV.nodes[XV].type;) XV -= 1;
-           let PV = this.raw(VV, "semicolon");
-           for (let tV = 0; tV < VV.nodes.length; tV++) {
-             let pV = VV.nodes[tV],
-               fV = this.raw(pV, "before");
-             fV && this.builder(fV), this.stringify(pV, XV !== tV || PV)
-           }
+         get wrapU() {
+           return this._wrapU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1141-L1144` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L159-L160) · [Before (L1141-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1141-L1144)

```diff
-         comment(VV) {
-           let XV = this.raw(VV, "left", "commentLeft"),
-             PV = this.raw(VV, "right", "commentRight");
-           this.builder("/*" + XV + VV.text + PV + "*/", VV)
+         set wrapU(UU) {
+           this._wrapU = UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1146-L1149` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L162-L163) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1146-L1149)

```diff
-         decl(VV, XV) {
-           let PV = this.raw(VV, "between", "colon"),
-             tV = VV.prop + PV + this.rawValue(VV, "value");
-           VV.important && (tV += VV.raws.important || " !important"), XV && (tV += ";"), this.builder(tV, VV)
+         get wrapV() {
+           return this._wrapV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1151-L1152` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L165-L166) · [Before (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1151-L1152)

```diff
-         document(VV) {
-           this.body(VV)
+         set wrapV(UU) {
+           this._wrapV = UU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1154-L1173` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L168-L169) · [Before (L1154-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1154-L1173)

```diff
-         raw(XV, PV, tV) {
-           let pV;
-           if (tV || (tV = PV), PV && (pV = XV.raws[PV], "undefined" !== typeof pV)) return pV;
-           let fV = XV.parent;
-           if ("before" === tV) {
-             if (!fV || "root" === fV.type && fV.first === XV) return "";
-             if (fV && "document" === fV.type) return ""
-           }
-           if (!fV) return VV[tV];
-           let IV = XV.root();
-           if (IV.rawCache || (IV.rawCache = {}), "undefined" !== typeof IV.rawCache[tV]) return IV.rawCache[tV];
-           if ("before" === tV || "after" === tV) return this.beforeAfter(XV, tV);
-           {
-             let VV = "raw" + ((SV = tV)[0].toUpperCase() + SV.slice(1));
-             this[VV] ? pV = this[VV](IV, XV) : IV.walk((VV => {
-               if (pV = VV.raws[PV], "undefined" !== typeof pV) return !1
- ... (4 more removed lines; see GitHub link above)
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1175-L1179` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L171-L172) · [Before (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1175-L1179)

```diff
-         rawBeforeClose(VV) {
-           let XV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return XV = VV.raws.after, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
-           })), XV && (XV = XV.replace(/\S/g, "")), XV
+         set isCube(UU) {
+           this._texture ? this._texture.isCube = UU : this._isCube = UU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1181-L1185` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L174-L175) · [Before (L1181-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1181-L1185)

```diff
-         rawBeforeComment(VV, XV) {
-           let PV;
-           return VV.walkComments((VV => {
-             if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeDecl") : PV && (PV = PV.replace(/\S/g, "")), PV
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1187-L1191` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L177-L178) · [Before (L1187-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1187-L1191)

```diff
-         rawBeforeDecl(VV, XV) {
-           let PV;
-           return VV.walkDecls((VV => {
-             if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeRule") : PV && (PV = PV.replace(/\S/g, "")), PV
+         set is3D(UU) {
+           this._texture && (this._texture.is3D = UU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1193-L1197` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L180-L181) · [Before (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1193-L1197)

```diff
-         rawBeforeOpen(VV) {
-           let XV;
-           return VV.walk((VV => {
-             if ("decl" !== VV.type && (XV = VV.raws.between, "undefined" !== typeof XV)) return !1
-           })), XV
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1199-L1203` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L183-L184) · [Before (L1199-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1199-L1203)

```diff
-         rawBeforeRule(VV) {
-           let XV;
-           return VV.walk((PV => {
-             if (PV.nodes && (PV.parent !== VV || VV.first !== PV) && "undefined" !== typeof PV.raws.before) return XV = PV.raws.before, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
-           })), XV && (XV = XV.replace(/\S/g, "")), XV
+         set is2DArray(UU) {
+           this._texture && (this._texture.is2DArray = UU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1205-L1209` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L186-L187) · [Before (L1205-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1205-L1209)

```diff
-         rawColon(VV) {
-           let XV;
-           return VV.walkDecls((VV => {
-             if ("undefined" !== typeof VV.raws.between) return XV = VV.raws.between.replace(/[^\s:]/g, ""), !1
-           })), XV
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1211-L1215` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L189-L197) · [Before (L1211-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1211-L1215)

```diff
-         rawEmptyBody(VV) {
-           let XV;
-           return VV.walk((VV => {
-             if (VV.nodes && 0 === VV.nodes.length && (XV = VV.raws.after, "undefined" !== typeof XV)) return !1
-           })), XV
+         set gammaSpace(UU) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === UU) return;
+             this._texture._gammaSpace = UU
+           } else {
+             if (this._gammaSpace === UU) return;
+             this._gammaSpace = UU
+           }
+           this.iW()?.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1217-L1226` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L199-L200) · [Before (L1217-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1217-L1226)

```diff
-         rawIndent(VV) {
-           if (VV.raws.indent) return VV.raws.indent;
-           let XV;
-           return VV.walk((PV => {
-             let tV = PV.parent;
-             if (tV && tV !== VV && tV.parent && tV.parent === VV && "undefined" !== typeof PV.raws.before) {
-               let VV = PV.raws.before.split("\n");
-               return XV = VV[VV.length - 1], XV = XV.replace(/\S/g, ""), !1
-             }
-           })), XV
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1228-L1232` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L202-L203) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1228-L1232)

```diff
-         rawSemicolon(VV) {
-           let XV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (XV = VV.raws.semicolon, "undefined" !== typeof XV)) return !1
-           })), XV
+         set isRGBD(UU) {
+           UU !== this.isRGBD && (this._texture && (this._texture._isRGBD = UU), this.iW()?.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1234-L1237` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L205-L206) · [Before (L1234-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1234-L1237)

```diff
-         rawValue(VV, XV) {
-           let PV = VV[XV],
-             tV = VV.raws[XV];
-           return tV && tV.value === PV ? tV.raw : PV
+         get noMipmap() {
+           return !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1239-L1240` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L208-L209) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1239-L1240)

```diff
-         root(VV) {
-           this.body(VV), VV.raws.after && this.builder(VV.raws.after)
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1242-L1243` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L211-L212) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1242-L1243)

```diff
-         rule(VV) {
-           this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
+         set lodGenerationOffset(UU) {
+           this._texture && (this._texture._lodGenerationOffset = UU)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1245-L1247` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L214-L215) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1245-L1247)

```diff
-         stringify(VV, XV) {
-           if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
-           this[VV.type](VV, XV)
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1249-L1279` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L217-L218) · [Before (L1249-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1249-L1279)

```diff
-       }
-       return CX = XV, XV.default = XV, CX
-     }
- 
-     function OP() {
-       if (OX) return EX;
-       OX = 1;
-       let VV = EP();
- 
-       function XV(XV, PV) {
-         new VV(PV).stringify(XV)
-       }
-       return EX = XV, XV.default = XV, EX
-     }
- 
-     function FP() {
- ... (15 more removed lines; see GitHub link above)
+         set lodGenerationScale(UU) {
+           this._texture && (this._texture._lodGenerationScale = UU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1281-L1291` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L220-L221) · [Before (L1281-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1281-L1291)

```diff
-         return PV
-       }
-       class IV {
-         constructor() {
-           let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[VV] = !1, this[XV] = !0;
-           for (let VV in PV)
-             if ("nodes" === VV) {
-               this.nodes = [];
-               for (let XV of PV[VV]) "function" === typeof XV.clone ? this.append(XV.clone()) : this.append(XV)
-             } else this[VV] = PV[VV]
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1293-L1298` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L223-L224) · [Before (L1293-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1293-L1298)

```diff
-         addToError(VV) {
-           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
-             let XV = this.source;
-             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${XV.input.from}:${XV.start.line}:${XV.start.column}$&`)
-           }
-           return VV
+         set linearSpecularLOD(UU) {
+           this._texture && (this._texture._linearSpecularLOD = UU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1300-L1301` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L226-L227) · [Before (L1300-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1300-L1301)

```diff
-         after(VV) {
-           return this.parent.insertAfter(this, VV), this
+         get irradianceTexture() {
+           return this._texture ? this._texture._irradianceTexture : null
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1303-L1306` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L229-L230) · [Before (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1303-L1306)

```diff
-         assign() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let XV in VV) this[XV] = VV[XV];
-           return this
+         set irradianceTexture(UU) {
+           this._texture && (this._texture._irradianceTexture = UU)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1308-L1309` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L232-L233) · [Before (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1308-L1309)

```diff
-         before(VV) {
-           return this.parent.insertBefore(this, VV), this
+         get uid() {
+           return this._uid || (this._uid = (0, MU.c)()), this._uid
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1311-L1312` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L235-L236) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1311-L1312)

```diff
-         cleanRaws(VV) {
-           delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
+         toString() {
+           return this.name
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1314-L1318` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L238-L239) · [Before (L1314-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1314-L1318)

```diff
-         clone() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             XV = fV(this);
-           for (let PV in VV) XV[PV] = VV[PV];
-           return XV
+         getClassName() {
+           return "BaseTexture"
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1320-L1323` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L241-L242) · [Before (L1320-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1320-L1323)

```diff
-         cloneAfter() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             XV = this.clone(VV);
-           return this.parent.insertAfter(this, XV), XV
+         set onDispose(UU) {
+           this._onDisposeObserver && this.fW.remove(this._onDisposeObserver), this._onDisposeObserver = this.fW.add(UU)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1325-L1328` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L244-L245) · [Before (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1325-L1328)

```diff
-         cloneBefore() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             XV = this.clone(VV);
-           return this.parent.insertBefore(this, XV), XV
+         get isBlocking() {
+           return !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1330-L1345` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L247-L248) · [Before (L1330-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1330-L1345)

```diff
-         error(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: PV,
-               start: tV
-             } = this.rangeBy(XV);
-             return this.source.input.error(VV, {
-               column: tV.column,
-               line: tV.line
-             }, {
-               column: PV.column,
-               line: PV.line
-             }, XV)
-           }
-           return new PV(VV)
+         get loadingError() {
+           return this._loadingError
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1347-L1351` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L250-L251) · [Before (L1347-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1347-L1351)

```diff
-         getProxyProcessor() {
-           return {
-             get: (VV, XV) => "proxyOf" === XV ? VV : "root" === XV ? () => VV.root().toProxy() : VV[XV],
-             set: (VV, XV, PV) => (VV[XV] === PV || (VV[XV] = PV, "prop" !== XV && "value" !== XV && "name" !== XV && "params" !== XV && "important" !== XV && "text" !== XV || VV.markDirty()), !0)
-           }
+         get errorObject() {
+           return this._errorObject
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1353-L1358` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L253-L255) · [Before (L1353-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1353-L1358)

```diff
-         markDirty() {
-           if (this[VV]) {
-             this[VV] = !1;
-             let XV = this;
-             for (; XV = XV.parent;) XV[VV] = !1
-           }
+         constructor(oU) {
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           super(null), this.uniqueId = ((0, qU.j)(this, zU), (0, qU.j)(this, vU, void 0)), this.name = ((0, qU.j)(this, tU), (0, qU.j)(this, gU, void 0)), this.displayName = ((0, qU.j)(this, LU), (0, qU.j)(this, IU, void 0)), this.metadata = ((0, qU.j)(this, BU), (0, qU.j)(this,  … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1360-L1363` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L257-L258) · [Before (L1360-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1360-L1363)

```diff
-         next() {
-           if (!this.parent) return;
-           let VV = this.parent.index(this);
-           return this.parent.nodes[VV + 1]
+         iW() {
+           return this._scene
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1365-L1371` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L260-L261) · [Before (L1365-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1365-L1371)

```diff
-         positionBy(VV, XV) {
-           let PV = this.source.start;
-           if (VV.index) PV = this.positionInside(VV.index, XV);
-           else if (VV.word) {
-             let tV = (XV = this.toString()).indexOf(VV.word); - 1 !== tV && (PV = this.positionInside(tV, XV))
-           }
-           return PV
+         _getEngine() {
+           return this._engine
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1373-L1381` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L263-L264) · [Before (L1373-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1373-L1381)

```diff
-         positionInside(VV, XV) {
-           let PV = XV || this.toString(),
-             tV = this.source.start.column,
-             pV = this.source.start.line;
-           for (let fV = 0; fV < VV; fV++) "\n" === PV[fV] ? (tV = 1, pV += 1) : tV += 1;
-           return {
-             column: tV,
-             line: pV
-           }
+         getTextureMatrix() {
+           return VU.e.IdentityReadOnly
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1383-L1386` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L266-L267) · [Before (L1383-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1383-L1386)

```diff
-         prev() {
-           if (!this.parent) return;
-           let VV = this.parent.index(this);
-           return this.parent.nodes[VV - 1]
+         getReflectionTextureMatrix() {
+           return VU.e.IdentityReadOnly
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1388-L1416` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L269-L270) · [Before (L1388-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1388-L1416)

```diff
-         rangeBy(VV) {
-           let XV = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             PV = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: XV.column + 1,
-               line: XV.line
-             };
-           if (VV.word) {
-             let tV = this.toString(),
-               pV = tV.indexOf(VV.word); - 1 !== pV && (XV = this.positionInside(pV, tV), PV = this.positionInside(pV + VV.word.length, tV))
-           } else VV.start ? XV = {
- ... (13 more removed lines; see GitHub link above)
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1418-L1419` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L272-L273) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1418-L1419)

```diff
-         raw(VV, XV) {
-           return (new tV).raw(this, VV, XV)
+         isReadyOrNotBlocking() {
+           return !this.isBlocking || this.isReady() || this.loadingError
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1421-L1422` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L275-L277) · [Before (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1421-L1422)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         scale(UU) {}
+         get canRescale() {
+           return !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1424-L1430` → after: `L279-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L279-L286) · [Before (L1424-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1424-L1430)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let tV = this,
-               pV = !1;
-             for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-             for (let VV of XV) VV === this ? pV = !0 : pV ? (this.parent.insertAfter(tV, VV), tV = VV) : this.parent.insertBefore(tV, VV);
-             pV || this.remove()
+         _getFromCache(UU, oU, yU, qU, RU, DU) {
+           const VU = this._getEngine();
+           if (!VU) return null;
+           const kU = VU._getUseSRGBBuffer(!!RU, oU),
+             MU = VU.getLoadedTexturesCache();
+           for (let ZU = 0; ZU < MU.length; ZU++) {
+             const VU = MU[ZU];
+             if ((void 0 === RU || kU === VU._useSRGBBuffer) && (void 0 === qU || qU === VU.invertY) && VU.url === UU && VU.generateMipMaps === !oU && (!yU || yU === VU.samplingMode) && (void 0 === DU || DU === VU.isCube)) return VU.incrementReferences(), VU
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1432` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L288) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1432)

```diff
-           return this
+           return null
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1434-L1437` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L290-L292) · [Before (L1434-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1434-L1437)

```diff
-         root() {
-           let VV = this;
-           for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
-           return VV
+         _rebuild() {}
+         clone() {
+           return null
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1439-L1457` → after: `L294-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L294-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L294-L324) · [Before (L1439-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1439-L1457)

```diff
-         toJSON(VV, XV) {
-           let PV = {},
-             tV = null == XV;
-           XV = XV || new Map;
-           let pV = 0;
-           for (let fV in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, fV)) continue;
-             if ("parent" === fV || "proxyCache" === fV) continue;
-             let VV = this[fV];
-             if (Array.isArray(VV)) PV[fV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, XV) : VV));
-             else if ("object" === typeof VV && VV.toJSON) PV[fV] = VV.toJSON(null, XV);
-             else if ("source" === fV) {
-               let tV = XV.get(VV.input);
-               null == tV && (tV = pV, XV.set(VV.input, pV), pV++), PV[fV] = {
-                 end: VV.end,
-                 inputId: tV,
- ... (3 more removed lines; see GitHub link above)
+         get textureType() {
+           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
+         }
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
+         }
+         _markAllSubMeshesAsTexturesDirty() {
+           const UU = this.iW();
+           UU && UU.markAllMaterialsAsDirty(1)
+         }
+         readPixels() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (15 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1464-L1520` → after: `L327-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L327-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L327-L343) · [Before (L1464-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1464-L1520)

```diff
-         toString() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV;
-           VV.stringify && (VV = VV.stringify);
-           let XV = "";
-           return VV(this, (VV => {
-             XV += VV
-           })), XV
-         }
-         warn(VV, XV, PV) {
-           let tV = {
-             node: this
-           };
-           for (let pV in PV) tV[pV] = PV[pV];
-           return VV.warn(XV, tV)
-         }
-         get proxyOf() {
- ... (41 more removed lines; see GitHub link above)
+         _readPixelsSync() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             RU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const DU = this.getSize();
+           let VU = DU.width,
+             kU = DU.height;
+           const MU = this._getEngine();
+           if (!MU) return null;
+           0 != oU && (VU /= Math.pow(2, oU), kU /= Math.pow(2, oU), VU = Math.round(VU), kU = Math.round(kU));
+           try {
+             return this._texture.isCube ? MU._readTexturePixelsSync(this._texture, VU, kU, UU, oU, yU, qU, RU) : MU._readTexturePixelsSync(this._texture, VU, kU, -1, oU, yU, qU, RU)
+           } catch (ZU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1523-L1596` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L346-L347) · [Before (L1523-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1523-L1596)

```diff
-       }, dX
-     }
- 
-     function WP() {
-       if (zX) return iX;
-       zX = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: XV
-       } = nX, {
-         existsSync: PV,
-         readFileSync: tV
-       } = nX, {
-         dirname: pV,
-         join: fV
-       } = nX;
- ... (58 more removed lines; see GitHub link above)
+         get _lodTextureHigh() {
+           return this._texture ? this._texture._lodTextureHigh : null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1598-L1599` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L349-L350) · [Before (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1598-L1599)

```diff
-         startWith(VV, XV) {
-           return !!VV && VV.substr(0, XV.length) === XV
+         get _lodTextureMid() {
+           return this._texture ? this._texture._lodTextureMid : null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1601-L1602` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L352-L353) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1601-L1602)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         get _lodTextureLow() {
+           return this._texture ? this._texture._lodTextureLow : null
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1604-L1632` → after: `L355-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L355-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L355-L361) · [Before (L1604-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1604-L1632)

```diff
-       }
-       return iX = IV, IV.default = IV, iX
-     }
- 
-     function dP() {
-       if (vX) return uX;
-       vX = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: XV
-       } = nX, {
-         fileURLToPath: PV,
-         pathToFileURL: tV
-       } = nX, {
-         isAbsolute: pV,
-         resolve: fV
- ... (13 more removed lines; see GitHub link above)
+         dispose() {
+           if (this._scene) {
+             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
+             const UU = this._scene.textures.indexOf(this);
+             if (UU >= 0 && this._scene.textures.splice(UU, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
+               const UU = this._parentContainer.textures.indexOf(this);
+               UU > -1 && this._parentContainer.textures.splice(UU, 1), this._parentContainer = null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1635` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L364) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1635)

```diff
-           this.file || (this.id = "<input css " + IV(6) + ">"), this.map && (this.map.file = this.from)
+           this.fW.notifyObservers(this), this.fW.clear(), this.metadata = null, super.dispose()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1637-L1673` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L366-L370) · [Before (L1637-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1637-L1673)

```diff
-         error(VV, XV, PV) {
-           let pV, fV, IV, SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (XV && "object" === typeof XV) {
-             let VV = XV,
-               tV = PV;
-             if ("number" === typeof VV.offset) {
-               let tV = this.fromOffset(VV.offset);
-               XV = tV.line, PV = tV.col
-             } else XV = VV.line, PV = VV.column;
-             if ("number" === typeof tV.offset) {
-               let VV = this.fromOffset(tV.offset);
-               fV = VV.line, IV = VV.col
-             } else fV = tV.line, IV = tV.column
-           } else if (!PV) {
-             let VV = this.fromOffset(XV);
-             XV = VV.line, PV = VV.col
- ... (21 more removed lines; see GitHub link above)
+         serialize() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !UU) return null;
+           const oU = hU.c.Serialize(this);
+           return hU.c.AppendSerializedAnimations(this, oU), oU
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1675-L1691` → after: `L372-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L372-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L372-L377) · [Before (L1675-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1675-L1691)

```diff
-         fromOffset(VV) {
-           let XV, PV;
-           if (this[ZV]) PV = this[ZV];
-           else {
-             let VV = this.css.split("\n");
-             PV = new Array(VV.length);
-             let XV = 0;
-             for (let tV = 0, pV = VV.length; tV < pV; tV++) PV[tV] = XV, XV += VV[tV].length + 1;
-             this[ZV] = PV
-           }
-           XV = PV[PV.length - 1];
-           let tV = 0;
-           if (VV >= XV) tV = PV.length - 1;
-           else {
-             let XV, pV = PV.length - 2;
-             for (; tV < pV;)
- ... (1 more removed lines; see GitHub link above)
+         static WhenAllReady(UU, oU) {
+           let yU = UU.length;
+           if (0 !== yU)
+             for (let qU = 0; qU < UU.length; qU++) {
+               const RU = UU[qU];
+               if (RU.isReady()) 0 === --yU && oU();
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1693-L10130` → after: `L379-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L379-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L379-L398) · [Before (L1693-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L1693-L10130)

```diff
-                 if (!(VV >= PV[XV + 1])) {
-                   tV = XV;
-                   break
-                 }
-                 tV = XV + 1
-               }
-           }
-           return {
-             col: VV - PV[tV] + 1,
-             line: tV + 1
-           }
-         }
-         mapResolve(VV) {
-           return /^\w+:\/\//.test(VV) ? VV : fV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
-         }
-         origin(VV, XV, fV, IV) {
- ... (8422 more removed lines; see GitHub link above)
+                 const UU = RU.onLoadObservable;
+                 UU ? UU.addOnce((() => {
+                   0 === --yU && oU()
+                 })) : 0 === --yU && oU()
+               }
+             } else oU()
+         }
+         static _IsScene(UU) {
+           return "Scene" === UU.getClassName()
+         }
+       }, (() => {
+         const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(NU[Symbol.metadata] ?? null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], ZU = [(0, RU.L)()], TU = [(0, RU.L)()], PU = [(0, RU.L)("hasAlpha")], pU = [(0, RU.L)("getAlphaFromRGB")], mU = [(0, RU.L)()], CU = [(0, RU.L)("coordinatesIndex")], wU = [(0, RU.L)()], KU = [(0, RU.L)("coordinatesMode")], FU = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10132-L10134` → after: `L400-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L400-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L400-L408) · [Before (L10132-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10132-L10134)

```diff
-           off: function(XV, PV) {
-             var tV = VV.get(XV);
-             tV && (PV ? tV.splice(tV.indexOf(PV) >>> 0, 1) : VV.set(XV, []))
+           metadata: DU
+         }, null, zU), (0, qU.g)(UU, null, eU, {
+           kind: "getter",
+           name: "wrapV",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wrapV" in UU,
+             get: UU => UU.wrapV
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10136-L10174` → after: `L410-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L410-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L410-L500) · [Before (L10136-L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10136-L10174)

```diff
-           emit: function(XV, PV) {
-             var tV = VV.get(XV);
-             tV && tV.slice().map((function(VV) {
-               VV(PV)
-             })), (tV = VV.get("*")) && tV.slice().map((function(VV) {
-               VV(XV, PV)
-             }))
-           }
-         }
-       },
-       gg = "[replayer]",
-       jg = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
- ... (23 more removed lines; see GitHub link above)
+           metadata: DU
+         }, null, zU), (0, qU.g)(UU, null, rU, {
+           kind: "getter",
+           name: "isCube",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "isCube" in UU,
+             get: UU => UU.isCube
+           },
+           metadata: DU
+         }, null, zU), (0, qU.g)(UU, null, aU, {
+           kind: "getter",
+           name: "is3D",
+           static: !1,
+           private: !1,
+ ... (75 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10176-L10220` → after: `L502-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L502-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L502-L513) · [Before (L10176-L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10176-L10220)

```diff
-           })), fV(this, "getCastFn", (function(VV) {
-             let XV, tV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             switch (VV.type) {
-               case aI.DomContentLoaded:
-               case aI.Load:
-                 break;
-               case aI.Custom:
-                 XV = () => {
-                   PV.emitter.emit(BI.CustomEvent, VV)
-                 };
-                 break;
-               case aI.Meta:
-                 XV = () => PV.emitter.emit(BI.Resize, {
-                   width: VV.data.width,
-                   height: VV.data.height
-                 });
- ... (29 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, vU, tU), (0, qU.g)(null, null, yU, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "name" in UU,
+             get: UU => UU.name,
+             set: (UU, oU) => {
+               UU.name = oU
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10222-L10241` → after: `L515-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L515-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L515-L526) · [Before (L10222-L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10222-L10241)

```diff
-             return () => {
-               XV && XV();
-               for (const XV of PV.config.plugins || []) XV.handler && XV.handler(VV, tV, {
-                 replayer: PV
-               });
-               PV.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: VV
-                 }
-               });
-               const pV = PV.service.state.context.events.length - 1;
-               if (!PV.config.liveMode && VV === PV.service.state.context.events[pV]) {
-                 const XV = () => {
-                   pV < PV.service.state.context.events.length - 1 || (PV.backToNormal(), PV.service.send("END"), PV.emitter.emit(BI.Finish))
-                 };
- ... (4 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, gU, LU), (0, qU.g)(null, null, ZU, {
+           kind: "field",
+           name: "displayName",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "displayName" in UU,
+             get: UU => UU.displayName,
+             set: (UU, oU) => {
+               UU.displayName = oU
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10243-L10296` → after: `L528-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L528-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L528-L539) · [Before (L10243-L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10243-L10296)

```diff
-           })), !(null == XV ? void 0 : XV.liveMode) && VV.length < 2) throw new Error("Replayer need at least 2 events.");
-         const tV = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (38 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, IU, BU), (0, qU.g)(null, null, TU, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "metadata" in UU,
+             get: UU => UU.metadata,
+             set: (UU, oU) => {
+               UU.metadata = oU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10343-L10367` → after: `L542-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L542-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L542-L552) · [Before (L10343-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10343-L10367)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (9 more removed lines; see GitHub link above)
+           metadata: DU
+         }, jU, SU), (0, qU.g)(null, null, PU, {
+           kind: "field",
+           name: "_hasAlpha",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "_hasAlpha" in UU,
+             get: UU => UU._hasAlpha,
+             set: (UU, oU) => {
+               UU._hasAlpha = oU
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10369-L10379` → after: `L554-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L554-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L554-L565) · [Before (L10369-L10379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10369-L10379)

```diff
-           }
-         }, {
-           actions: {
-             setSpeed: (VV, XV) => {
-               "payload" in XV && VV.timer.setSpeed(XV.payload.speed)
-             },
-             recordSpeed: hS({
-               normalSpeed: VV => VV.timer.speed
-             }),
-             restoreSpeed: VV => {
-               VV.timer.setSpeed(VV.normalSpeed)
+           },
+           metadata: DU
+         }, dU, uU), (0, qU.g)(null, null, pU, {
+           kind: "field",
+           name: "_getAlphaFromRGB",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "_getAlphaFromRGB" in UU,
+             get: UU => UU._getAlphaFromRGB,
+             set: (UU, oU) => {
+               UU._getAlphaFromRGB = oU
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10381-L10531` → after: `L567-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L567-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L567-L578) · [Before (L10381-L10531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10381-L10531)

```diff
-           }
-         })), this.speedService.start(), this.speedService.subscribe((VV => {
-           this.emitter.emit(BI.StateChange, {
-             speed: VV
-           })
-         })), this.mediaManager = new pg({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
-           getCurrentTime: this.getCurrentTime.bind(this)
-         });
-         const IV = this.service.state.context.events.find((VV => VV.type === aI.Meta)),
-           SV = this.service.state.context.events.find((VV => VV.type === aI.FullSnapshot));
-         if (IV) {
-           const {
- ... (135 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, XU, EU), (0, qU.g)(null, null, mU, {
+           kind: "field",
+           name: "level",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "level" in UU,
+             get: UU => UU.level,
+             set: (UU, oU) => {
+               UU.level = oU
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10533-L10588` → after: `L580-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L580-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L580-L591) · [Before (L10533-L10588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10533-L10588)

```diff
-             for (const VV of this.config.plugins || []) VV.onBuild && VV.onBuild(XV, {
-               id: pV,
-               replayer: this
-             })
-           };
-         this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), pt(VV.data.node, {
-           doc: this.iframe.contentDocument,
-           afterAppend: pV,
-           cache: this.cache,
-           mirror: this.mirror,
-           UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
-         }), pV(this.iframe.contentDocument, VV.data.node.id);
-         for (const {
-             mutationInQueue: SV,
-             builtNode: gV
-           }
- ... (40 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, WU, cU), (0, qU.g)(null, null, CU, {
+           kind: "field",
+           name: "_coordinatesIndex",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "_coordinatesIndex" in UU,
+             get: UU => UU._coordinatesIndex,
+             set: (UU, oU) => {
+               UU._coordinatesIndex = oU
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10590-L10698` → after: `L593-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L593-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L593-L604) · [Before (L10590-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10590-L10698)

```diff
-             if (!this.usingVirtualDom)
-               for (const XV of this.config.plugins || []) XV.onBuild && XV.onBuild(VV, {
-                 id: fV,
-                 replayer: this
-               })
-           };
-         tt(VV.node, {
-           doc: XV.contentDocument,
-           mirror: PV,
-           hackCss: !0,
-           skipChild: !1,
-           afterAppend: fV,
-           cache: this.cache
-         }), fV(XV.contentDocument, VV.node.id);
-         for (const {
-             mutationInQueue: IV,
- ... (93 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, iU, fU), (0, qU.g)(null, null, wU, {
+           kind: "field",
+           name: "optimizeUVAllocation",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "optimizeUVAllocation" in UU,
+             get: UU => UU.optimizeUVAllocation,
+             set: (UU, oU) => {
+               UU.optimizeUVAllocation = oU
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10700-L10762` → after: `L606-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L606-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L606-L617) · [Before (L10700-L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10700-L10762)

```diff
-             break;
-           case iI.Drag:
-           case iI.TouchMove:
-           case iI.MouseMove:
-             if (XV) {
-               const VV = fV.positions[fV.positions.length - 1];
-               this.mousePos = {
-                 x: VV.x,
-                 y: VV.y,
-                 id: VV.id,
-                 debugData: fV
-               }
-             } else fV.positions.forEach((PV => {
-               const tV = {
-                 doAction: () => {
-                   this.moveAndHover(PV.x, PV.y, PV.id, XV, fV)
- ... (47 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, Uo, oo), (0, qU.g)(null, null, KU, {
+           kind: "field",
+           name: "_coordinatesMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "_coordinatesMode" in UU,
+             get: UU => UU._coordinatesMode,
+             set: (UU, oU) => {
+               UU._coordinatesMode = oU
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10764-L10772` → after: `L619-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L619-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L619-L630) · [Before (L10764-L10772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10764-L10772)

```diff
-             break
-           }
-           case iI.Scroll:
-             if (-1 === fV.id) break;
-             if (this.usingVirtualDom) {
-               const VV = this.virtualDom.mirror.xpV(fV.id);
-               if (!VV) return this.debugNodeNotFound(fV, fV.id);
-               VV.scrollData = fV;
-               break
+           },
+           metadata: DU
+         }, yo, qo), (0, qU.g)(null, null, lU, {
+           kind: "field",
+           name: "wrapR",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wrapR" in UU,
+             get: UU => UU.wrapR,
+             set: (UU, oU) => {
+               UU.wrapR = oU
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10774-L10788` → after: `L632-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L632-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L632-L643) · [Before (L10774-L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10774-L10788)

```diff
-             this.applyScroll(fV, XV);
-             break;
-           case iI.ViewportResize:
-             this.emitter.emit(BI.Resize, {
-               width: fV.width,
-               height: fV.height
-             });
-             break;
-           case iI.Input:
-             if (-1 === fV.id) break;
-             if (this.usingVirtualDom) {
-               const VV = this.virtualDom.mirror.xpV(fV.id);
-               if (!VV) return this.debugNodeNotFound(fV, fV.id);
-               VV.inputData = fV;
-               break
+           },
+           metadata: DU
+         }, Ro, Do), (0, qU.g)(null, null, sU, {
+           kind: "field",
+           name: "anisotropicFilteringLevel",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "anisotropicFilteringLevel" in UU,
+             get: UU => UU.anisotropicFilteringLevel,
+             set: (UU, oU) => {
+               UU.anisotropicFilteringLevel = oU
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10790-L10829` → after: `L645-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L645-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L645-L656) · [Before (L10790-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10790-L10829)

```diff
-             this.applyInput(fV);
-             break;
-           case iI.MediaInteraction: {
-             const XV = this.usingVirtualDom ? this.virtualDom.mirror.xpV(fV.id) : this.mirror.xpV(fV.id);
-             if (!XV) return this.debugNodeNotFound(fV, fV.id);
-             const PV = XV,
-               {
-                 events: tV
-               } = this.service.state.context;
-             this.mediaManager.mediaMutation({
-               target: PV,
-               timeOffset: VV.timestamp - tV[0].timestamp,
-               mutation: fV
-             });
-             break
-           }
- ... (24 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, Vo, ko), (0, qU.g)(null, null, GU, {
+           kind: "field",
+           name: "invertZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "invertZ" in UU,
+             get: UU => UU.invertZ,
+             set: (UU, oU) => {
+               UU.invertZ = oU
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10831-L10837` → after: `L658-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L658-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L658-L669) · [Before (L10831-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10831-L10837)

```diff
-             break;
-           case iI.Font:
-             try {
-               const VV = new FontFace(fV.family, fV.buffer ? new Uint8Array(JSON.parse(fV.fontSource)) : fV.fontSource, fV.descriptors);
-               null == (pV = this.iframe.contentDocument) || pV.fonts.add(VV)
-             } catch (IV) {
-               this.warn(IV)
+           },
+           metadata: DU
+         }, Mo, Zo), (0, qU.g)(null, null, YU, {
+           kind: "field",
+           name: "lodLevelInAlpha",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "lodLevelInAlpha" in UU,
+             get: UU => UU.lodLevelInAlpha,
+             set: (UU, oU) => {
+               UU.lodLevelInAlpha = oU
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10839-L10843` → after: `L671-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L671-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L671-L682) · [Before (L10839-L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10839-L10843)

```diff
-             break;
-           case iI.Selection:
-             if (XV) {
-               this.lastSelectionData = fV;
-               break
+           },
+           metadata: DU
+         }, no, To), (0, qU.g)(null, null, xU, {
+           kind: "field",
+           name: "isRenderTarget",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "isRenderTarget" in UU,
+             get: UU => UU.isRenderTarget,
+             set: (UU, oU) => {
+               UU.isRenderTarget = oU
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10845-L10848` → after: `L684-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L684-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L684-L722) · [Before (L10845-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10845-L10848)

```diff
-             this.applySelection(fV);
-             break;
-           case iI.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(fV) : this.applyAdoptedStyleSheet(fV)
+           },
+           metadata: DU
+         }, ho, Po), DU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: DU
+         })
+       })(), UU.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, UU
+     })();
+     (TU = pU.prototype).forceSphericalPolynomialsRecompute ?? (TU.forceSphericalPolynomialsRecompute = (0, PU.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(pU.prototype, "sphericalPolynomial") || Object.defineProperty(pU.prototype, "sph … [truncated]
+   },
+   43857: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => lU,
+       f: () => FU
+ ... (23 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10851-L10876` → after: `L726-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L726-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L726-L760) · [Before (L10851-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10851-L10876)

```diff
-       applyMutation(VV, XV) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && XV && (this.usingVirtualDom = !0, Qf(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const gV in this.legacy_missingNodeRetryMap) try {
-             const VV = this.legacy_missingNodeRetryMap[gV],
-               XV = Bf(VV.node, this.virtualDom, this.mirror);
-             XV && (VV.node = XV)
-           } catch (SV) {
-             this.warn(SV)
-           }
-         const PV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         VV.removes = VV.removes.filter((XV => !!PV.xpV(XV.id) || (this.warnNodeNotFound(VV, XV.id), !1))), VV.removes.forEach((XV => {
-           var tV;
-           const pV = PV.xpV(XV.id);
-           if (!pV) return;
-           let fV = PV.xpV(XV.parentId);
-           if (!fV) return this.warnNodeNotFound(VV, XV.parentId);
- ... (10 more removed lines; see GitHub link above)
+       const DU = document.createElement("canvas");
+       DU.width = qU, DU.height = RU;
+       const VU = DU.getContext("2d");
+       if (!VU) return null;
+       const kU = VU.createImageData(qU, RU);
+       if (kU.data.set(UU), VU.putImageData(kU, 0, 0), yU) {
+         const UU = document.createElement("canvas");
+         UU.width = qU, UU.height = RU;
+         const oU = UU.getContext("2d");
+         return oU ? (oU.translate(0, RU), oU.scale(1, -1), oU.drawImage(DU, 0, 0), UU.toDataURL("image/png")) : null
+       }
+       return DU.toDataURL("image/png")
+     }
+ 
+     function mU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10878-L10902` → after: `L762-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L762-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L762-L827) · [Before (L10878-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10878-L10902)

```diff
-           fV = VV => {
-             var XV, fV;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let IV = PV.xpV(VV.parentId);
-             if (!IV) return VV.node.type === QI.Document ? this.newDocumentQueue.push(VV) : pV.push(VV);
-             VV.node.isShadow && (CI(IV) || IV.attachShadow({
-               mode: "open"
-             }), IV = IV.shadowRoot);
-             let SV = null,
-               gV = null;
-             if (VV.previousId && (SV = PV.xpV(VV.previousId)), VV.nextId && (gV = PV.xpV(VV.nextId)), (VV => {
-                 let XV = null;
-                 return VV.nextId && (XV = PV.xpV(VV.nextId)), null !== VV.nextId && void 0 !== VV.nextId && -1 !== VV.nextId && !XV
-               })(VV)) return pV.push(VV);
-             if (VV.node.rootId && !PV.xpV(VV.node.rootId)) return;
-             const jV = VV.node.rootId ? PV.xpV(VV.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
- ... (9 more removed lines; see GitHub link above)
+           HU = [],
+           bU = [],
+           xU = [],
+           NU = [],
+           zU = [],
+           vU = [],
+           tU = [],
+           gU = [],
+           LU = [],
+           IU = [],
+           BU = [],
+           jU = [],
+           SU = [],
+           dU = [],
+           uU = [],
+           XU = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10904-L10925` → after: `L829-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L829-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L829-L903) · [Before (L10904-L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10904-L10925)

```diff
-               cV = tt(VV.node, {
-                 doc: jV,
-                 mirror: PV,
-                 skipChild: !0,
-                 hackCss: !0,
-                 cache: this.cache,
-                 afterAppend: ZV
-               });
-             if (-1 === VV.previousId || -1 === VV.nextId) return void(tV[VV.node.id] = {
-               node: cV,
-               mutation: VV
-             });
-             const bV = PV.getMeta(IV);
-             if (bV && bV.type === QI.Element && VV.node.type === QI.Text) {
-               const VV = Array.isArray(IV.childNodes) ? IV.childNodes : Array.from(IV.childNodes);
-               if ("textarea" === bV.tagName)
- ... (6 more removed lines; see GitHub link above)
+               JU = (oU, yU) => {
+                 this._loadingError = !0, this._errorObject = {
+                   message: oU,
+                   exception: yU
+                 }, TU && TU(oU, yU), UU.OnTextureLoadErrorObservable.notifyObservers(this)
+               };
+             if (!this.url && !lU) return this._delayedOnLoad = OU, void(this._delayedOnError = JU);
+             if (this._texture = lU ?? this._getFromCache(this.url, kU, MU, this._invertY, eU, this.isCube), this._texture)
+               if (this._texture.isReady) nU.b.SetImmediate((() => OU()));
+               else {
+                 const UU = this._texture.onLoadedObservable.add(OU);
+                 this._texture.onErrorObservable.add((oU => {
+                   JU(oU.message, oU.exception), this._texture?.onLoadedObservable.remove(UU)
+                 }))
+               }
+             else if (rU && rU.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = OU, this._delayedOnError = JU;
+ ... (59 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10927-L10959` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L905) · [Before (L10927-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10927-L10959)

```diff
-             if (SV && SV.nextSibling && SV.nextSibling.parentNode ? IV.insertBefore(cV, SV.nextSibling) : gV && gV.parentNode ? IV.contains(gV) ? IV.insertBefore(cV, gV) : IV.insertBefore(cV, null) : IV.appendChild(cV), ZV(cV, VV.node.id), this.usingVirtualDom && "#text" === cV.n … [truncated]
-               const VV = this.mirror.getId(cV),
-                 XV = this.newDocumentQueue.find((XV => XV.parentId === VV));
-               XV && (this.attachDocumentToIframe(XV, cV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== XV)))
-             }(VV.previousId || VV.nextId) && this.legacy_resolveMissingNode(tV, IV, cV, VV)
-           };
-         VV.adds.forEach((VV => {
-           fV(VV)
-         }));
-         const IV = Date.now();
-         for (; pV.length;) {
-           const VV = nI(pV);
-           if (pV.length = 0, Date.now() - IV > 500) {
-             this.warn("Timeout in the loop, please check the resolve tree data:", VV);
-             break
-           }
- ... (17 more removed lines; see GitHub link above)
+             return yU && oU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L10961-L11006` → after: `L907-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L907-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L907-L955) · [Before (L10961-L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L10961-L11006)

```diff
-         })), VV.attributes.forEach((XV => {
-           var tV;
-           const pV = PV.xpV(XV.id);
-           if (!pV) {
-             if (VV.removes.find((VV => VV.id === XV.id))) return;
-             return this.warnNodeNotFound(VV, XV.id)
-           }
-           for (const VV in XV.attributes)
-             if ("string" === typeof VV) {
-               const IV = XV.attributes[VV];
-               if (null === IV) pV.removeAttribute(VV), "open" === VV && Ig(pV, XV);
-               else if ("string" === typeof IV) try {
-                 if ("_cssText" === VV && ("LINK" === pV.nodeName || "STYLE" === pV.nodeName)) try {
-                   const VV = PV.getMeta(pV),
-                     tV = tt({
-                       ...VV,
- ... (30 more removed lines; see GitHub link above)
+           clone() {
+             const oU = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return KU.c.Clone((() => new UU(this._texture ? this._texture.url : null, this.iW(), oU)), this)
+ ... (33 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11008-L11012` → after: `L957-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L957-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L957-L1009) · [Before (L11008-L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11008-L11012)

```diff
-                 for (const PV in VV)
-                   if (!1 === VV[PV]) XV.style.removeProperty(PV);
-                   else if (VV[PV] instanceof Array) {
-                   const tV = VV[PV];
-                   XV.style.setProperty(PV, tV[0], tV[1])
+                   break
+                 }
+             }
+             const VU = UU => {
+               if (UU && UU._texture && (UU._texture._cachedWrapU = null, UU._texture._cachedWrapV = null, UU._texture._cachedWrapR = null), oU.samplingMode) {
+                 const yU = oU.samplingMode;
+                 UU && UU.samplingMode !== yU && UU.updateSamplingMode(yU)
+               }
+               if (UU && oU.animations)
+                 for (let yU = 0; yU < oU.animations.length; yU++) {
+                   const qU = oU.animations[yU],
+                     RU = (0, MU.b)("BABYLON.Animation");
+                   RU && UU.animations.push(RU.Parse(qU))
+                 }
+               UU && UU._texture && (RU && !DU && UU._texture._setUniqueId(oU.internalTextureUniqueId), UU._texture.label = oU.internalTextureLabel)
+             };
+ ... (37 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11014-L11015` → after: `L1011-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1011-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1011-L1024) · [Before (L11014-L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11014-L11015)

```diff
-                   const tV = VV[PV];
-                   XV.style.setProperty(PV, tV)
+                   let MU;
+                   MU = oU.name && (oU.name.indexOf("://") > 0 || oU.name.startsWith("data:")) ? oU.name : qU + oU.name, oU.url && (oU.url.startsWith("data:") || UU.UseSerializedUrlIfAny) && (MU = oU.url);
+                   const ZU = {
+                     noMipmap: !RU,
+                     invertY: oU.invertY,
+                     samplingMode: oU.samplingMode,
+                     useSRGBBuffer: oU._useSRGBBuffer ?? !1,
+                     creationFlags: oU._creationFlags ?? 0,
+                     onLoad: () => {
+                       VU(kU)
+                     },
+                     internalTexture: DU
+                   };
+                   kU = new UU(MU, yU, ZU)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11018-L11070` → after: `L1028-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1028-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1028-L1210) · [Before (L11018-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11018-L11070)

```diff
-             }
-         }))
-       }
-       applyScroll(VV, XV) {
-         var PV, tV;
-         const pV = this.mirror.xpV(VV.id);
-         if (!pV) return this.debugNodeNotFound(VV, VV.id);
-         const fV = this.mirror.getMeta(pV);
-         if (pV === this.iframe.contentDocument) null == (PV = this.iframe.contentWindow) || PV.scrollTo({
-           top: VV.y,
-           left: VV.x,
-           behavior: XV ? "auto" : "smooth"
-         });
-         else if ((null == fV ? void 0 : fV.type) === QI.Document) null == (tV = pV.defaultView) || tV.scrollTo({
-           top: VV.y,
-           left: VV.x,
- ... (37 more removed lines; see GitHub link above)
+             }), oU, yU)
+           }
+           static CreateFromBase64String(oU, yU, qU, RU, DU) {
+             let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
+             return new UU("data:" + yU, qU, RU, DU, VU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, oU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
+           }
+           static LoadFromDataString(oU, yU, qU) {
+             let RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               DU = arguments.length > 4 ? arguments[4] : void 0,
+               VU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
+               MU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               ZU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               nU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               TU = arguments.length > 10 ? arguments[10] : void 0,
+               hU = arguments.length > 11 ? arguments[11] : void 0;
+ ... (167 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11072-L11077` → after: `L1212-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1212-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1212-L1240) · [Before (L11072-L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11072-L11077)

```diff
-             }));
-           XV.forEach((VV => VV.removeAllRanges())), PV.forEach((VV => {
-             var XV;
-             return VV && (null == (XV = VV.selection) ? void 0 : XV.addRange(VV.range))
-           }))
-         } catch (XV) {}
+             },
+             metadata: DU
+           }, oo, yo), DU && Object.defineProperty(UU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: DU
+           })
+         })(), UU.SerializeBuffers = !0, UU.ForceSerializeBuffers = !1, UU.OnTextureLoadErrorObservable = new DU.e, UU._SerializeInternalTextureUniqueId = !1, UU._CubeTextureParser = (UU, oU, yU) => {
+           throw (0, ZU.k)("CubeTexture")
+         }, UU._CreateMirror = (UU, oU, yU, qU) => {
+           throw (0, ZU.k)("MirrorTexture")
+         }, UU._CreateRenderTargetTexture = (UU, oU, yU, qU, RU) => {
+           throw (0, ZU.k)("RenderTargetTexture")
+         }, UU.NEAREST_SAMPLINGMODE = 1, UU.NEAREST_NEAREST_MIPLINEAR = 8, UU.BILINEAR_SAMPLINGMODE = 2, UU.LINEAR_LINEAR_MIPNEAREST = 11, UU.TRILINEAR_SAMPLINGMODE = 3, UU.LINEAR_LINEAR_MIPLINEAR = 3, UU.NEAREST_NEAREST_MIPNEAREST = 4, UU.NEAREST_LINEAR_MIPNEAREST = 5, UU.NEAREST … [truncated]
+       })(),
+ ... (13 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11079-L11082` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1242-L1243) · [Before (L11079-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11079-L11082)

```diff
-       applyStyleSheetMutation(VV) {
-         var XV;
-         let PV = null;
-         VV.styleId ? PV = this.styleMirror.getStyle(VV.styleId) : VV.id && (PV = (null == (XV = this.mirror.xpV(VV.id)) ? void 0 : XV.sheet) || null), PV && (VV.source === iI.StyleSheetRule ? this.applyStyleSheetRule(VV, PV) : VV.source === iI.StyleDeclaration && this.applyStyleD … [truncated]
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11084-L11121` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1245-L1246) · [Before (L11084-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11084-L11121)

```diff
-       applyStyleSheetRule(VV, XV) {
-         var PV, tV, pV, fV;
-         if (null == (PV = VV.adds) || PV.forEach((VV => {
-             let {
-               rule: PV,
-               index: tV
-             } = VV;
-             try {
-               if (Array.isArray(tV)) {
-                 const {
-                   positions: VV,
-                   index: pV
-                 } = EI(tV), fV = lI(XV.cssRules, VV);
-                 null == fV || fV.insertRule(PV, pV)
-               } else {
-                 const VV = void 0 === tV ? void 0 : Math.min(tV, XV.cssRules.length);
- ... (22 more removed lines; see GitHub link above)
+       getClassName() {
+         return "Size"
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11123-L11131` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1248-L1250) · [Before (L11123-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11123-L11131)

```diff
-       applyStyleDeclaration(VV, XV) {
-         if (VV.set) {
-           const PV = lI(XV.rules, VV.index);
-           (null == PV ? void 0 : PV.style) && PV.style.setProperty(VV.set.property, VV.set.value, VV.set.priority)
-         }
-         if (VV.remove) {
-           const PV = lI(XV.rules, VV.index);
-           (null == PV ? void 0 : PV.style) && PV.style.removeProperty(VV.remove.property)
-         }
+       getHashCode() {
+         let UU = 0 | this.width;
+         return UU = 397 * UU ^ this.height, UU
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11133-L11153` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1252-L1253) · [Before (L11133-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11133-L11153)

```diff
-       applyAdoptedStyleSheet(VV) {
-         var XV;
-         const PV = this.mirror.xpV(VV.id);
-         if (!PV) return;
-         null == (XV = VV.styles) || XV.forEach((VV => {
-           var XV;
-           let tV = null,
-             pV = null;
-           if (CI(PV) ? pV = (null == (XV = PV.ownerDocument) ? void 0 : XV.defaultView) || null : "#document" === PV.nodeName && (pV = PV.defaultView), pV) try {
-             tV = new pV.CSSStyleSheet, this.styleMirror.add(tV, VV.styleId), this.applyStyleSheetRule({
-               source: iI.StyleSheetRule,
-               adds: VV.rules
-             }, tV)
-           } catch (fV) {}
-         }));
-         let tV = 0;
- ... (5 more removed lines; see GitHub link above)
+       Av(UU) {
+         this.width = UU.width, this.height = UU.height
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11155-L11173` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1255-L1256) · [Before (L11155-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11155-L11173)

```diff
-       legacy_resolveMissingNode(VV, XV, PV, tV) {
-         const {
-           previousId: pV,
-           nextId: fV
-         } = tV, IV = pV && VV[pV], SV = fV && VV[fV];
-         if (IV) {
-           const {
-             node: tV,
-             mutation: pV
-           } = IV;
-           XV.insertBefore(tV, PV), delete VV[pV.node.id], delete this.legacy_missingNodeRetryMap[pV.node.id], (pV.previousId || pV.nextId) && this.legacy_resolveMissingNode(VV, XV, tV, pV)
-         }
-         if (SV) {
-           const {
-             node: tV,
-             mutation: pV
- ... (3 more removed lines; see GitHub link above)
+       KqU(UU, oU) {
+         return this.width = UU, this.height = oU, this
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11175-L11184` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1258-L1259) · [Before (L11175-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11175-L11184)

```diff
-       moveAndHover(VV, XV, PV, tV, pV) {
-         const fV = this.mirror.xpV(PV);
-         if (!fV) return this.debugNodeNotFound(pV, PV);
-         const IV = UI(fV, this.iframe),
-           SV = VV * IV.absoluteScale + IV.x,
-           gV = XV * IV.absoluteScale + IV.y;
-         this.mouse.style.left = `${SV}px`, this.mouse.style.top = `${gV}px`, tV || this.drawMouseTail({
-           x: SV,
-           y: gV
-         }), this.hoverElements(fV)
+       set(UU, oU) {
+         return this.KqU(UU, oU)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11186-L11200` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1262) · [Before (L11186-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11186-L11200)

```diff
-       drawMouseTail(VV) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: XV,
-           lineWidth: PV,
-           strokeStyle: tV,
-           duration: pV
-         } = !0 === this.config.mouseTail ? jg : Object.assign({}, jg, this.config.mouseTail), fV = () => {
-           if (!this.mouseTail) return;
-           const VV = this.mouseTail.getContext("2d");
-           VV && this.tailPositions.length && (VV.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), VV.beginPath(), VV.lineWidth = PV, VV.lineCap = XV, VV.strokeStyle = tV, VV.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((XV => V … [truncated]
-         };
-         this.tailPositions.push(VV), fV(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((XV => XV !== VV)), fV()
-         }), pV / this.speedService.state.context.timer.speed)
+       multiplyByFloats(UU, oU) {
+         return new qU(this.width * UU, this.height * oU)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11202-L11208` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1265) · [Before (L11202-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11202-L11208)

```diff
-       hoverElements(VV) {
-         var XV;
-         null == (XV = this.lastHoveredRootNode || this.iframe.contentDocument) || XV.querySelectorAll(".\\:hover").forEach((VV => {
-           VV.classList.remove(":hover")
-         })), this.lastHoveredRootNode = VV.getRootNode();
-         let PV = VV;
-         for (; PV;) PV.classList && PV.classList.add(":hover"), PV = PV.parentElement
+       clone() {
+         return new qU(this.width, this.height)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11210-L11211` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1267-L1268) · [Before (L11210-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11210-L11211)

```diff
-       isUserInteraction(VV) {
-         return VV.type === aI.IncrementalSnapshot && (VV.data.source > iI.Mutation && VV.data.source <= iI.Input)
+       equals(UU) {
+         return !!UU && (this.width === UU.width && this.height === UU.height)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11213-L11218` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1270-L1271) · [Before (L11213-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11213-L11218)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(BI.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       get surface() {
+         return this.width * this.height
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11220-L11221` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1273-L1274) · [Before (L11220-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11220-L11221)

```diff
-       warnNodeNotFound(VV, XV) {
-         this.warn(`Node with id '${XV}' not found. `, VV)
+       static Zero() {
+         return new qU(0, 0)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11223-L11224` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1276-L1277) · [Before (L11223-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11223-L11224)

```diff
-       warnCanvasMutationFailed(VV, XV) {
-         this.warn("Has error on canvas update", XV, "canvas mutation:", VV)
+       add(UU) {
+         return new qU(this.width + UU.width, this.height + UU.height)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11226-L11227` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1279-L1280) · [Before (L11226-L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11226-L11227)

```diff
-       debugNodeNotFound(VV, XV) {
-         this.debug(`Node with id '${XV}' not found. `, VV)
+       subtract(UU) {
+         return new qU(this.width - UU.width, this.height - UU.height)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11229-L11233` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1282-L1283) · [Before (L11229-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11229-L11233)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-           this.config.logger.warn(gg, ...XV)
-         }
+       scale(UU) {
+         return new qU(this.width * UU, this.height * UU)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11235-L11239` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/317.js#L1285-L1288) · [Before (L11235-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/317.js#L11235-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-           this.config.logger.log(gg, ...XV)
-         }
+       static Lerp(UU, oU, yU) {
+         const RU = UU.width + (oU.width - UU.width) * yU,
+           DU = UU.height + (oU.height - UU.height) * yU;
+         return new qU(RU, DU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L5-L24` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L7) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/318.js#L5-L24)

```diff
-   43815: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       FirebaseError: () => tV.c,
-       SDK_VERSION: () => tV.e,
-       _DEFAULT_ENTRY_NAME: () => tV.f,
-       PfV: () => tV.g,
-       _addOrOverwriteComponent: () => tV.k,
-       _apps: () => tV.n,
-       _clearComponents: () => tV.p,
-       _components: () => tV.s,
-       _getProvider: () => tV.t,
-       _registerComponent: () => tV.w,
-       _removeServiceInstance: () => tV.x,
-       deleteApp: () => tV.B,
-       getApp: () => tV.D,
-       getApps: () => tV.C,
- ... (4 more removed lines; see GitHub link above)
+   43621: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       d: () => kU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L26-L27` → after: `L9-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L9-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L620) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/318.js#L26-L27)

```diff
-     var tV = PV(43821);
-     (0, tV.K)("firebase", "9.23.0", "app")
+     var qU = yU(41680),
+       RU = yU(43411),
+       DU = yU(43587),
+       VU = {};
+     class kU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
+       }
+       add(UU) {
+         const oU = UU.getSimpleName();
+         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       }
+       remove(UU) {
+         for (const oU in this.attached) {
+           const yU = this.attached[oU];
+           if (yU === UU) return yU.detachControl(), yU.camera = null, delete this.attached[oU], void this.rebuildInputCheck()
+ ... (596 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L5)

```diff
-   43829: (VV, XV, PV) => {
+   43575: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L7-L30)

```diff
-       A: () => FV,
-       C: () => dV,
-       E: () => cV,
-       H: () => ZV,
-       K: () => bV,
-       L: () => oV,
-       O: () => LV,
-       Q: () => wV,
-       T: () => OV,
-       W: () => eV,
-       _: () => sV,
-       bb: () => TV,
-       e: () => kV,
-       eb: () => nV,
-       i: () => lV,
-       ib: () => WV,
- ... (8 more removed lines; see GitHub link above)
+       c: () => JU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L32-L37` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L41) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L32-L37)

```diff
-     const tV = function(VV) {
-         const XV = [];
-         let PV = 0;
-         for (let tV = 0; tV < VV.length; tV++) {
-           let pV = VV.charCodeAt(tV);
-           pV < 128 ? XV[PV++] = pV : pV < 2048 ? (XV[PV++] = pV >> 6 | 192, XV[PV++] = 63 & pV | 128) : 55296 === (64512 & pV) && tV + 1 < VV.length && 56320 === (64512 & VV.charCodeAt(tV + 1)) ? (pV = 65536 + ((1023 & pV) << 10) + (1023 & VV.charCodeAt(++tV)), XV[PV++] = pV >> 1 … [truncated]
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(43584),
+       kU = yU(43621),
+       MU = yU(43562),
+       ZU = yU(43483);
+     let nU = (() => {
+       var UU;
+       let oU, yU, VU, kU, nU, TU, hU, PU, pU, mU, CU, wU = [],
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L94` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L43-L55) · [Before (L39-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L39-L94)

```diff
-         return XV
-       },
-       pV = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(VV, XV) {
- ... (40 more removed lines; see GitHub link above)
+         attachControl(UU) {
+           UU = ZU.m.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iW(), this._engine = this._scene.Ep(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((oU => {
+             const yU = oU.event;
+             if (!yU.metaKey)
+               if (oU.type === MU.e.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(yU.keyCode) || -1 !== this.keysDown.indexOf(yU.keyCode) || -1 !== this.keysLeft.indexOf(yU.keyCode) || -1 !== this.keysRight.indexOf(yU.keyCode) || -1 !== this.keysUpward.indexOf(yU.keyCode) || -1 !== this.keysDownward.indexOf(yU.key … [truncated]
+                   -1 === this._keys.indexOf(yU.keyCode) && this._keys.push(yU.keyCode), UU || yU.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(yU.keyCode) || -1 !== this.keysDown.indexOf(yU.keyCode) || -1 !== this.keysLeft.indexOf(yU.keyCode) || -1 !== this.keysRight.indexOf(yU.keyCode) || -1 !== this.keysUpward.indexOf(yU.keyCode) || -1 !== this.keysDownward.indexOf(y … [truncated]
+               const oU = this._keys.indexOf(yU.keyCode);
+               oU >= 0 && this._keys.splice(oU, 1), UU || yU.preventDefault()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L96-L117` → after: `L57-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L57-L75) · [Before (L96-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L96-L117)

```diff
-             return XV.join("")
-           }(this.decodeStringToByteArray(VV, XV))
-         },
-         decodeStringToByteArray(VV, XV) {
-           this.init_();
-           const PV = XV ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             tV = [];
-           for (let pV = 0; pV < VV.length;) {
-             const XV = PV[VV.charAt(pV++)],
-               IV = pV < VV.length ? PV[VV.charAt(pV)] : 0;
-             ++pV;
-             const SV = pV < VV.length ? PV[VV.charAt(pV)] : 64;
-             ++pV;
-             const gV = pV < VV.length ? PV[VV.charAt(pV)] : 64;
-             if (++pV, null == XV || null == IV || null == SV || null == gV) throw new fV;
-             const jV = XV << 2 | IV >> 4;
- ... (6 more removed lines; see GitHub link above)
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const UU = this.camera,
+               oU = UU.movement.input,
+               yU = oU.getEntry("keyboard", "translate"),
+               qU = oU.getEntry("keyboard", "rotate"),
+               RU = qU?.sensitivity ?? 1,
+               VU = UU._localDirection.KqU(0, 0, 0);
+             for (let DU = 0; DU < this._keys.length; DU++) {
+               const oU = this._keys[DU]; - 1 !== this.keysLeft.indexOf(oU) ? VU.x -= 1 : -1 !== this.keysUp.indexOf(oU) ? VU.z += 1 : -1 !== this.keysRight.indexOf(oU) ? VU.x += 1 : -1 !== this.keysDown.indexOf(oU) ? VU.z -= 1 : -1 !== this.keysUpward.indexOf(oU) ? VU.y += 1 : -1 … [truncated]
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L128-L144` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L79-L80) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L128-L144)

```diff
-       };
-     class fV extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const IV = function(VV) {
-         return function(VV) {
-           const XV = tV(VV);
-           return pV.encodeByteArray(XV, !0)
-         }(VV).replace(/\./g, "")
-       },
-       SV = function(VV) {
-         try {
-           return pV.decodeString(VV, !0)
-         } catch (XV) {
- ... (1 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L146-L164` → after: `L82-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L82-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L82-L116) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L146-L164)

```diff
-         return null
-       };
-     const gV = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof PV.g) return PV.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       jV = () => {
-         try {
-           return gV() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let VV;
-             try {
- ... (3 more removed lines; see GitHub link above)
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const UU = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * UU
+         }
+       }, (() => {
+         const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], VU = [(0, RU.L)()], kU = [(0, RU.L)()], nU = [(0, RU.L)()], TU = [(0, RU.L)()], hU = [(0, RU.L)()], PU = [(0, RU.L)()], pU = [(0, RU.L)()], mU = [(0, RU.L)()], CU = [(0, RU.L)()], (0, qU.g)(null, null, oU, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L166-L170` → after: `L118-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L118-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L118-L261) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L166-L170)

```diff
-             const XV = VV && SV(VV[1]);
-             return XV && JSON.parse(XV)
-           })()
-         } catch (VV) {
-           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${VV}`)
+           },
+           metadata: DU
+         }, FU, eU), (0, qU.g)(null, null, VU, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDown" in UU,
+             get: UU => UU.keysDown,
+             set: (UU, oU) => {
+               UU.keysDown = oU
+             }
+           },
+           metadata: DU
+         }, lU, sU), (0, qU.g)(null, null, kU, {
+ ... (128 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L172-L193` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L263-L265) · [Before (L172-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L172-L193)

```diff
-       },
-       ZV = VV => {
-         var XV, PV;
-         return null === (PV = null === (XV = jV()) || void 0 === XV ? void 0 : XV.emulatorHosts) || void 0 === PV ? void 0 : PV[VV]
-       },
-       cV = () => {
-         var VV;
-         return null === (VV = jV()) || void 0 === VV ? void 0 : VV.config
-       },
-       bV = VV => {
-         var XV;
-         return null === (XV = jV()) || void 0 === XV ? void 0 : XV[`_${VV}`]
-       };
-     class kV {
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((VV, XV) => {
- ... (6 more removed lines; see GitHub link above)
+         constructor() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = UU, this.buttons = (0, qU.j)(this, DU, [0, 1, 2]), this.angularSensibility = ((0, qU.j)(this, VU), (0, qU.j)(this, kU, 2e3)), this._pointerInput = (0, qU.j)(this, MU), this._previousPosition = null, this.onPointerMovedObservable = new TU.e, this._all … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L195-L243` → after: `L267-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L267-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L267-L310) · [Before (L195-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L195-L243)

```diff
-       }
-     }
- 
-     function LV() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function TV() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(LV())
-     }
- 
-     function wV() {
-       const VV = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof VV && void 0 !== VV.id
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+         attachControl(UU) {
+           UU = ZU.m.BackCompatCameraNoPreventDefault(arguments);
+           const oU = this.camera.Ep(),
+             yU = oU.getInputElement();
+           this._pointerInput || (this._pointerInput = qU => {
+             const RU = qU.event,
+               DU = "touch" === RU.pointerType;
+             if (!this.touchEnabled && DU) return;
+             if (qU.type !== hU.b.POINTERMOVE && -1 === this.buttons.indexOf(RU.button)) return;
+             const VU = RU.target;
+             if (qU.type === hU.b.POINTERDOWN) {
+               if (DU && -1 !== this._activePointerId || !DU && -1 !== this._currentActiveButton) return;
+               this._activePointerId = RU.pointerId;
+               try {
+                 VU?.setPointerCapture(RU.pointerId)
+               } catch (kU) {} - 1 === this._currentActiveButton && (this._currentActiveButton = RU.button), this._previousPosition = {
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L245-L316` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L312-L313) · [Before (L245-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L245-L316)

```diff
-       }))
-     }
- 
-     function UV() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class CV extends Error {
-       constructor(VV, XV, PV) {
-         super(XV), this.code = VV, this.customData = PV, this.name = "FirebaseError", Object.setPrototypeOf(this, CV.prototype), Error.captureStackTrace && Error.captureStackTrace(this, lV.prototype.create)
-       }
-     }
-     class lV {
-       constructor(VV, XV, PV) {
-         this.service = VV, this.serviceName = XV, this.errors = PV
-       }
-       create(VV) {
- ... (56 more removed lines; see GitHub link above)
+         onContextMenu(UU) {
+           UU.preventDefault()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L318-L387` → after: `L315-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L315-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L315-L321) · [Before (L318-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L318-L387)

```diff
-       })), XV
-     }
- 
-     function dV(VV) {
-       const XV = VV.indexOf("?");
-       if (!XV) return "";
-       const PV = VV.indexOf("#", XV);
-       return VV.substring(XV, PV > 0 ? PV : void 0)
-     }
- 
-     function aV(VV, XV) {
-       const PV = new iV(VV, XV);
-       return PV.subscribe.bind(PV)
-     }
-     class iV {
-       constructor(VV, XV) {
- ... (54 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const UU = this.camera.Ep().getInputElement();
+               UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
+             }
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L389-L450` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L323) · [Before (L389-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L389-L450)

```diff
-         }))
-       }
-       close(VV) {
-         this.finalized || (this.finalized = !0, void 0 !== VV && (this.finalError = VV), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
-       }
-     }
- 
-     function zV() {}
-     const uV = 1e3,
-       vV = 2,
-       DV = 144e5,
-       BV = .5;
- 
-     function QV(VV) {
- ... (46 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L452-L705` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L325-L326) · [Before (L452-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L452-L705)

```diff
-         return wV(VV[XV])
-       },
-       set: (VV, XV, PV) => (VV[XV] = PV, !0),
-       has: (VV, XV) => VV instanceof IDBTransaction && ("done" === XV || "store" === XV) || XV in VV
-     };
- 
-     function LV(VV) {
-       return VV !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (SV || (SV = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(VV) ? function() {
-         for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
-         return VV.apply(nV(this), PV), wV(gV.get(this))
-       } : function() {
-         for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
-         return wV(VV.apply(nV(this), PV))
-       } : function(XV) {
-         for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
-         const fV = VV.call(nV(this), XV, ...tV);
- ... (238 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseInput"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L707-L721` → after: `L328-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L328-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L328-L363) · [Before (L707-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L707-L721)

```diff
-       }
-       const pV = Object.assign({
-           name: HV,
-           automaticDataCollectionEnabled: !1
-         }, XV),
-         IV = pV.name;
-       if ("string" !== typeof IV || !IV) throw jX.create("bad-app-name", {
-         appName: String(IV)
-       });
-       if (PV || (PV = (0, fV.E)()), !PV) throw jX.create("no-options");
-       const SV = VX.get(IV);
-       if (SV) {
-         if ((0, fV.A)(PV, SV.options) && (0, fV.A)(pV, SV.config)) return SV;
-         throw jX.create("duplicate-app", {
-           appName: IV
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const ZU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], (0, qU.g)(null, null, oU, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "buttons" in UU,
+             get: UU => UU.buttons,
+             set: (UU, oU) => {
+               UU.buttons = oU
+             }
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L723-L748` → after: `L365-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L365-L369) · [Before (L723-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L723-L748)

```diff
-       }
-       const gV = new tV.e(IV);
-       for (const tV of XX.values()) gV.mN(tV);
-       const jV = new ZX(PV, pV, gV);
-       return VX.set(IV, jV), jV
-     }
- 
-     function kX() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HV;
-       const XV = VX.get(VV);
-       if (!XV && VV === HV && (0, fV.E)()) return bX();
-       if (!XV) throw jX.create("no-app", {
-         appName: VV
-       });
-       return XV
-     }
- ... (10 more removed lines; see GitHub link above)
+       })(), UU
+     })();
+     kU.b.FreeCameraMouseInput = PU;
+     var pU = yU(43565);
+     let mU = (() => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L750-L792` → after: `L371-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L371-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L371-L379) · [Before (L750-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L750-L792)

```diff
-       let fV = null !== (pV = mV[VV]) && void 0 !== pV ? pV : VV;
-       PV && (fV += `-${PV}`);
-       const IV = fV.match(/\s|\//),
-         SV = XV.match(/\s|\//);
-       if (IV || SV) {
-         const VV = [`Unable to register library "${fV}" with version "${XV}":`];
-         return IV && VV.push(`library name "${fV}" contains illegal characters (whitespace or "/")`), IV && SV && VV.push("and"), SV && VV.push(`version name "${XV}" contains illegal characters (whitespace or "/")`), void OV.warn(VV.join(" "))
-       }
-       pX(new tV.f(`${fV}-version`, (() => ({
-         library: fV,
-         version: XV
-       })), "VERSION"))
-     }
- 
-     function nX(VV, XV) {
-       if (null !== VV && "function" !== typeof VV) throw jX.create("invalid-log-argument");
- ... (27 more removed lines; see GitHub link above)
+       let oU, yU, DU, VU = [],
+         kU = [],
+         MU = [],
+         nU = [],
+         PU = [],
+         mU = [];
+       return UU = class {
+         constructor() {
+           this.wheelPrecisionX = (0, qU.j)(this, VU, 3), this.wheelPrecisionY = ((0, qU.j)(this, kU), (0, qU.j)(this, MU, 3)), this.wheelPrecisionZ = ((0, qU.j)(this, nU), (0, qU.j)(this, PU, 3)), this.onChangedObservable = ((0, qU.j)(this, mU), new TU.e), this._wheelDeltaX = 0,  … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L794-L811` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L381-L387) · [Before (L794-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L794-L811)

```diff
-       }).catch((VV => {
-         throw jX.create("idb-open", {
-           originalErrorMessage: VV.message
-         })
-       }))), YX
-     }
-     async function CX(VV, XV) {
-       try {
-         const PV = (await UX()).transaction(sX, "readwrite"),
-           tV = PV.objectStore(sX);
-         await tV.put(XV, lX(VV)), await PV.done
-       } catch (PV) {
-         if (PV instanceof fV.j) OV.warn(PV.message);
-         else {
-           const VV = jX.create("idb-set", {
-             originalErrorMessage: null === PV || void 0 === PV ? void 0 : PV.message
- ... (2 more removed lines; see GitHub link above)
+         attachControl(UU) {
+           UU = ZU.m.BackCompatCameraNoPreventDefault(arguments), this._wheel = oU => {
+             if (oU.type !== hU.b.POINTERWHEEL) return;
+             const yU = oU.event,
+               qU = yU.deltaMode === pU.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * qU * yU.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * qU * yU.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * qU * yU.deltaZ / this._normalize, yU.preventDefault && (UU || yU.pre … [truncated]
+           }, this._observer = this.camera.iW()._inputManager._addCameraPointerObserver(this._wheel, hU.b.POINTERWHEEL)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L813-L860` → after: `L389-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L389-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L389-L416) · [Before (L813-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L813-L860)

```diff
-       }
-     }
- 
-     function lX(VV) {
-       return `${VV.name}!${VV.options.appId}`
-     }
-     class EX {
-       constructor(VV) {
-         this.container = VV, this._heartbeatsCache = null;
-         const XV = this.container.getProvider("app").getImmediate();
-         this.ET = new FX(XV), this._heartbeatsCachePromise = this.ET.read().then((VV => (this._heartbeatsCache = VV, VV)))
-       }
-       async triggerHeartbeat() {
-         const VV = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           XV = OX();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== XV && !this._heartbeatsCache.heartbeats.some((VV => VV.date === XV))) return this._heartbeatsCache.heartbeats.push({
- ... (32 more removed lines; see GitHub link above)
+         detachControl() {
+           this._observer && (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+         }
+         checkInputs() {
+           this.onChangedObservable.notifyObservers({
+             wheelDeltaX: this._wheelDeltaX,
+             wheelDeltaY: this._wheelDeltaY,
+             wheelDeltaZ: this._wheelDeltaZ
+           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
+         }
+         getClassName() {
+           return "BaseCameraMouseWheelInput"
+         }
+         getSimpleName() {
+           return "mousewheel"
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L862-L864` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L418-L429) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: PV,
-               unsentEntries: tV
+           },
+           metadata: ZU
+         }, VU, kU), (0, qU.g)(null, null, yU, {
+           kind: "field",
+           name: "wheelPrecisionY",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelPrecisionY" in UU,
+             get: UU => UU.wheelPrecisionY,
+             set: (UU, oU) => {
+               UU.wheelPrecisionY = oU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L866-L898` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L431-L442) · [Before (L866-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L866-L898)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           tV = (0, fV.q)(JSON.stringify({
-             version: 2,
-             heartbeats: XV
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = VV, PV.length > 0 ? (this._heartbeatsCache.heartbeats = PV, await this.ET.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.ET.overwrite(this._heartbeatsCache)), tV
-       }
-     }
- 
-     function OX() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class FX {
-       constructor(VV) {
-         this.app = VV, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (17 more removed lines; see GitHub link above)
+           },
+           metadata: ZU
+         }, MU, nU), (0, qU.g)(null, null, DU, {
+           kind: "field",
+           name: "wheelPrecisionZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelPrecisionZ" in UU,
+             get: UU => UU.wheelPrecisionZ,
+             set: (UU, oU) => {
+               UU.wheelPrecisionZ = oU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L900-L902` → after: `L444-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L444-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L444-L464) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L900-L902)

```diff
-           }(this.app) || {
-             heartbeats: []
-           }
+           },
+           metadata: ZU
+         }, PU, mU), ZU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: ZU
+         })
+       })(), UU
+     })();
+     var CU;
+     ! function(UU) {
+       UU[UU.MoveRelative = 0] = "MoveRelative", UU[UU.RotateRelative = 1] = "RotateRelative", UU[UU.MoveScene = 2] = "MoveScene"
+     }(CU || (CU = {}));
+     let wU = (() => {
+       var UU;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L904-L905` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L466-L467) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L904-L905)

```diff
-         return {
-           heartbeats: []
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L907-L915` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L469-L470) · [Before (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L907-L915)

```diff
-       }
-       async overwrite(VV) {
-         var XV;
-         if (await this._canUseIndexedDBPromise) {
-           const PV = await this.read();
-           return CX(this.app, {
-             lastSentHeartbeatDate: null !== (XV = VV.lastSentHeartbeatDate) && void 0 !== XV ? XV : PV.lastSentHeartbeatDate,
-             heartbeats: VV.heartbeats
-           })
+         set wheelXMoveRelative(UU) {
+           null === UU && this._wheelXAction !== CU.MoveRelative || (this._wheelXAction = CU.MoveRelative, this._wheelXActionCoordinate = UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L917-L925` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L472-L473) · [Before (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L917-L925)

```diff
-       }
-       async add(VV) {
-         var XV;
-         if (await this._canUseIndexedDBPromise) {
-           const PV = await this.read();
-           return CX(this.app, {
-             lastSentHeartbeatDate: null !== (XV = VV.lastSentHeartbeatDate) && void 0 !== XV ? XV : PV.lastSentHeartbeatDate,
-             heartbeats: [...PV.heartbeats, ...VV.heartbeats]
-           })
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== CU.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L927-L976` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L475-L476) · [Before (L927-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L927-L976)

```diff
-       }
-     }
- 
-     function KX(VV) {
-       return (0, fV.q)(JSON.stringify({
-         version: 2,
-         heartbeats: VV
-       })).length
-     }
-     var rX;
-     rX = "", pX(new tV.f("platform-logger", (VV => new CV(VV)), "PRIVATE")), pX(new tV.f("heartbeat", (VV => new EX(VV)), "PRIVATE")), wX(lV, EV, rX), wX(lV, EV, "esm2017"), wX("fire-js", "")
-   },
-   43825: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => SV,
-       f: () => pV
- ... (34 more removed lines; see GitHub link above)
+         set wheelYMoveRelative(UU) {
+           null === UU && this._wheelYAction !== CU.MoveRelative || (this._wheelYAction = CU.MoveRelative, this._wheelYActionCoordinate = UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L978-L986` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L478-L479) · [Before (L978-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L978-L986)

```diff
-         return this.instancesDeferred.get(XV).promise
-       }
-       getImmediate(VV) {
-         var XV;
-         const PV = this.normalizeInstanceIdentifier(null === VV || void 0 === VV ? void 0 : VV.identifier),
-           tV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.optional) && void 0 !== XV && XV;
-         if (!this.isInitialized(PV) && !this.shouldAutoInitialize()) {
-           if (tV) return null;
-           throw Error(`Service ${this.name} is not available`)
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== CU.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L988-L994` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L481-L482) · [Before (L988-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L988-L994)

```diff
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: PV
-           })
-         } catch (pV) {
-           if (tV) return null;
-           throw pV
+         set wheelZMoveRelative(UU) {
+           null === UU && this._wheelZAction !== CU.MoveRelative || (this._wheelZAction = CU.MoveRelative, this._wheelZActionCoordinate = UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L996-L1018` → after: `L484-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L484-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L484-L556) · [Before (L996-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L996-L1018)

```diff
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(VV) {
-         if (VV.name !== this.name) throw Error(`Mismatching Component ${VV.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = VV, this.shouldAutoInitialize()) {
-           if (function(VV) {
-               return "EAGER" === VV.instantiationMode
-             }(VV)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: fV
-             })
-           } catch (XV) {}
-           for (const [VV, PV] of this.instancesDeferred.entries()) {
- ... (7 more removed lines; see GitHub link above)
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== CU.MoveRelative ? null : this._wheelZActionCoordinate
+         }
+         set wheelXRotateRelative(UU) {
+           null === UU && this._wheelXAction !== CU.RotateRelative || (this._wheelXAction = CU.RotateRelative, this._wheelXActionCoordinate = UU)
+         }
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== CU.RotateRelative ? null : this._wheelXActionCoordinate
+         }
+         set wheelYRotateRelative(UU) {
+           null === UU && this._wheelYAction !== CU.RotateRelative || (this._wheelYAction = CU.RotateRelative, this._wheelYActionCoordinate = UU)
+         }
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== CU.RotateRelative ? null : this._wheelYActionCoordinate
+         }
+         set wheelZRotateRelative(UU) {
+ ... (57 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1021-L1053` → after: `L559-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L559-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L559-L687) · [Before (L1021-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1021-L1053)

```diff
-       }
-       clearInstance() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV;
-         this.instancesDeferred.delete(VV), this.instancesOptions.delete(VV), this.instances.delete(VV)
-       }
-       async delete() {
-         const VV = Array.from(this.instances.values());
-         await Promise.all([...VV.filter((VV => "INTERNAL" in VV)).map((VV => VV.INTERNAL.delete())), ...VV.filter((VV => "_delete" in VV)).map((VV => VV._delete()))])
-       }
-       isComponentSet() {
-         return null != this.component
-       }
-       isInitialized() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV;
-         return this.instances.has(VV)
-       }
- ... (17 more removed lines; see GitHub link above)
+       }, (() => {
+         const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(PU[Symbol.metadata] ?? null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], VU = [(0, RU.L)()], kU = [(0, RU.L)()], MU = [(0, RU.L)()], ZU = [(0, RU.L)()], nU = [(0, RU.L)()], TU = [(0, RU.L)()], hU = [(0, RU.L)()], (0, qU.g)(UU, null, oU, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXMoveRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelXMoveRelative = oU
+             }
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, yU, {
+           kind: "setter",
+ ... (113 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1055-L1064` → after: `L689-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L689-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L689-L718) · [Before (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1055-L1064)

```diff
-         return tV
-       }
-       zc(VV, XV) {
-         var PV;
-         const tV = this.normalizeInstanceIdentifier(XV),
-           pV = null !== (PV = this.onInitCallbacks.get(tV)) && void 0 !== PV ? PV : new Set;
-         pV.add(VV), this.onInitCallbacks.set(tV, pV);
-         const fV = this.instances.get(tV);
-         return fV && VV(fV, tV), () => {
-           pV.delete(VV)
+         attachControl(UU) {
+           UU = ZU.m.BackCompatCameraNoPreventDefault(arguments);
+           let oU = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = yU => {
+               const qU = yU.event,
+                 RU = "mouse" === qU.pointerType || this._isSafari && "undefined" === typeof qU.pointerType;
+               if (this.allowMouse || !RU)
+                 if (yU.type === hU.b.POINTERDOWN) {
+                   if (UU || qU.preventDefault(), this._pointerPressed.push(qU.pointerId), 1 !== this._pointerPressed.length) return;
+                   oU = {
+                     x: qU.clientX,
+                     y: qU.clientY
+                   }
+                 } else if (yU.type === hU.b.POINTERUP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1066-L1154` → after: `L720-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L720-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L720-L793) · [Before (L1066-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1066-L1154)

```diff
-       }
-       invokeOnInitCallbacks(VV, XV) {
-         const PV = this.onInitCallbacks.get(XV);
-         if (PV)
-           for (const pV of PV) try {
-             pV(VV, XV)
-           } catch (tV) {}
-       }
-       getOrInitializeService(VV) {
-         let {
-           instanceIdentifier: XV,
-           options: PV = {}
-         } = VV, tV = this.instances.get(XV);
-         if (!tV && this.component && (tV = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (pV = XV, pV === fV ? void 0 : pV),
-             options: PV
- ... (73 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const UU = this.camera.Ep().getInputElement();
+               UU && UU.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const UU = this.camera,
+             oU = UU.movement.input,
+             yU = oU.getEntry("touch", "rotate"),
+             qU = oU.getEntry("touch", "translate"),
+ ... (58 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1156-L1166` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L795) · [Before (L1156-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1156-L1166)

```diff
-         this.name = VV, this._logLevel = IV, this._logHandler = gV, this._userLogHandler = null, tV.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(VV) {
-         if (!(VV in pV)) throw new TypeError(`Invalid value "${VV}" assigned to \`logLevel\``);
-         this._logLevel = VV
-       }
-       setLogLevel(VV) {
-         this._logLevel = "string" === typeof VV ? fV[VV] : VV
+         super(UU), this._mouseInput = null, this._mouseWheelInput = null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1168-L1169` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L797-L798) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       addKeyboard() {
+         return this.add(new nU), this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1171-L1173` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L800-L802) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1171-L1173)

```diff
-       set logHandler(VV) {
-         if ("function" !== typeof VV) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = VV
+       addMouse() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new PU(UU), this.add(this._mouseInput)), this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1175-L1176` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L804-L805) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1178-L1179` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L807-L808) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1178-L1179)

```diff
-       set userLogHandler(VV) {
-         this._userLogHandler = VV
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new wU, this.add(this._mouseWheelInput)), this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1181-L1183` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L810-L811) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1181-L1183)

```diff
-       debug() {
-         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-         this._userLogHandler && this._userLogHandler(this, pV.DEBUG, ...XV), this._logHandler(this, pV.DEBUG, ...XV)
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1185-L1187` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L813-L814) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1185-L1187)

```diff
-       log() {
-         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-         this._userLogHandler && this._userLogHandler(this, pV.VERBOSE, ...XV), this._logHandler(this, pV.VERBOSE, ...XV)
+       addTouch() {
+         return this.add(new KU), this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1189-L1191` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L816-L817) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1189-L1191)

```diff
-       info() {
-         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-         this._userLogHandler && this._userLogHandler(this, pV.INFO, ...XV), this._logHandler(this, pV.INFO, ...XV)
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1193-L1229` → after: `L819-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L819-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L819-L1028) · [Before (L1193-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1193-L1229)

```diff
-       warn() {
-         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-         this._userLogHandler && this._userLogHandler(this, pV.WARN, ...XV), this._logHandler(this, pV.WARN, ...XV)
-       }
-       error() {
-         for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
-         this._userLogHandler && this._userLogHandler(this, pV.ERROR, ...XV), this._logHandler(this, pV.ERROR, ...XV)
-       }
-     }
- 
-     function ZV(VV) {
-       tV.forEach((XV => {
-         XV.setLogLevel(VV)
-       }))
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     }(FU = rU.prototype).addDeviceOrientation ?? (FU.addDeviceOrientation = (0, sU.h)("FreeCameraInputsManager", "addDeviceOrientation")), (eU = rU.prototype).addVirtualJoystick ?? (eU.addVirtualJoystick = (0, sU.h)("FreeCameraInputsManager", "addVirtualJoystick")), (lU = rU.prot … [truncated]
+     var aU = yU(43281),
+       OU = yU(40021);
+     let JU = (() => {
+         var UU;
+         let oU, yU, kU, MU, nU = VU.f,
+           TU = [],
+           hU = [],
+           PU = [],
+           pU = [],
+           mU = [],
+           CU = [],
+           wU = [],
+           KU = [];
+         return UU = class extends nU {
+           get angularSensibility() {
+ ... (194 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1231-L1233` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/319.js#L1030-L1033) · [Before (L1231-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/319.js#L1231-L1233)

```diff
-         }
-       }
-     }
+         })(), UU
+       })(),
+       GU = !1;
+     GU || (GU = !0, (0, OU.e)("BABYLON.FreeCamera", JU))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L5-L18)

```diff
-   43844: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       getAnalytics: () => RX,
-       getGoogleAnalyticsClientId: () => xX,
-       initializeAnalytics: () => MX,
-       isSupported: () => AX,
-       logEvent: () => PP,
-       setAnalyticsCollectionEnabled: () => VP,
-       setConsent: () => tP,
-       setCurrentScreen: () => yX,
-       setDefaultEventParameters: () => XP,
-       setUserId: () => HX,
-       setUserProperties: () => mX,
-       settings: () => JX
+   43633: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => hU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L20-L437` → after: `L8-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L121) · [Before (L20-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L20-L437)

```diff
-     var tV = PV(43821),
-       pV = PV(43836),
-       fV = PV(43829),
-       IV = PV(43825);
-     let SV, gV;
-     const jV = new WeakMap,
-       ZV = new WeakMap,
-       cV = new WeakMap,
-       bV = new WeakMap,
-       kV = new WeakMap;
-     let LV = {
-       get(VV, XV, PV) {
-         if (VV instanceof IDBTransaction) {
-           if ("done" === XV) return ZV.get(VV);
-           if ("objectStoreNames" === XV) return VV.objectStoreNames || cV.get(VV);
-           if ("store" === XV) return PV.objectStoreNames[1] ? void 0 : PV.objectStore(PV.objectStoreNames[0])
- ... (402 more removed lines; see GitHub link above)
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(40088),
+       kU = yU(43595),
+       MU = yU(43514),
+       ZU = yU(40021),
+       nU = yU(43571),
+       TU = yU(43411);
+     let hU = (() => {
+       var UU, oU;
+       let yU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU = kU.b,
+         OU = [],
+         JU = [],
+         GU = [],
+         YU = [],
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L439-L495` → after: `L123-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L123-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L123-L162) · [Before (L439-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L439-L495)

```diff
-         },
-         gV = {
-           method: "POST",
-           headers: fV,
-           body: JSON.stringify(SV)
-         },
-         jV = await BV((() => fetch(pV, gV)));
-       if (jV.ok) {
-         return zV(await jV.json())
-       }
-       throw await uV("Generate Auth Token", jV)
-     }
-     async function SX(VV) {
-       let XV, PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const tV = await XX(VV.appConfig, (tV => {
-         if (!jX(tV)) throw dV.create("not-registered");
- ... (41 more removed lines; see GitHub link above)
+           if (this.transferTexturesToEffect(yU, DU), oU.shadowsEnabled && this.shadowEnabled && RU) {
+             const UU = this.getShadowGenerator(oU.activeCamera) ?? this.getShadowGenerator();
+             UU && (UU.bindShadowLight(DU, yU), kU = !0)
+           }
+           kU ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+         }
+         getClassName() {
+           return "Light"
+         }
+         toString(UU) {
+           let oU = "Name: " + this.name;
+           if (oU += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let yU = 0; yU < this.animations.length; yU++) oU += ", animation[0]: " + this.animations[yU].toString(UU);
+           return oU
+         }
+         _syncParentEnabledState() {
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L497` → after: `L164-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L164-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L164-L171) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L497)

```diff
-           }(VV, PV), PV
+             this._shadowGenerators = null
+           }
+           if (this.iW().stopAnimation(this), this._parentContainer) {
+             const UU = this._parentContainer.lights.indexOf(this);
+             UU > -1 && this._parentContainer.lights.splice(UU, 1), this._parentContainer = null
+           }
+           for (const yU of this.iW().meshes) yU._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.iW().removeLight(this), super.dispose(UU, oU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L499-L509` → after: `L173-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L173-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L173-L190) · [Before (L499-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L499-L509)

```diff
-       }));
-       return XV ? await XV : tV.authToken
-     }
- 
-     function gX(VV) {
-       return XX(VV, (VV => {
-         if (!jX(VV)) throw dV.create("not-registered");
-         const XV = VV.authToken;
-         return 1 === (PV = XV).requestStatus && PV.requestTime + OV < Date.now() ? Object.assign(Object.assign({}, VV), {
-           authToken: {
-             requestStatus: 0
+         getTypeID() {
+           return 0
+         }
+         getScaledIntensity() {
+           return this._photometricScale * this.intensity
+         }
+         clone(oU) {
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const qU = UU.GetConstructorFromName(this.getTypeID(), oU, this.iW());
+           if (!qU) return null;
+           const RU = TU.c.Clone(qU, this);
+           return oU && (RU.name = oU), yU && (RU.parent = yU), RU.KJ(this.isEnabled()), this.onClonedObservable.notifyObservers(RU), RU
+         }
+         serialize() {
+           const UU = TU.c.Serialize(this);
+           if (UU.uniqueId = this.uniqueId, UU.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(UU), this.excludedMeshes.length > 0) {
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L511-L549` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L192-L211) · [Before (L511-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L511-L549)

```diff
-         }) : VV;
-         var PV
-       }))
-     }
- 
-     function jX(VV) {
-       return void 0 !== VV && 2 === VV.registrationStatus
-     }
-     async function ZX(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const PV = VV;
-       await async function(VV) {
-         const {
-           registrationPromise: XV
-         } = await PX(VV);
-         XV && await XV
- ... (23 more removed lines; see GitHub link above)
+           if (this.includedOnlyMeshes.length > 0) {
+             UU.includedOnlyMeshesIds = [];
+             for (const oU of this.includedOnlyMeshes) UU.includedOnlyMeshesIds.push(oU.id)
+           }
+           return TU.c.AppendSerializedAnimations(this, UU), UU.JC = this.serializeAnimationRanges(), UU.isEnabled = this.isEnabled(), UU
+         }
+         static GetConstructorFromName(UU, oU, yU) {
+           const qU = kU.b.Construct("Light_Type_" + UU, oU, yU);
+           return qU || null
+         }
+         static Parse(oU, yU) {
+           let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const RU = UU.GetConstructorFromName(oU.type, oU.name, yU);
+           if (!RU) return null;
+           const DU = TU.c.Parse(RU, oU, yU, qU);
+           if (oU.excludedMeshesIds && (DU._excludedMeshesIds = oU.excludedMeshesIds), oU.includedOnlyMeshesIds && (DU._includedOnlyMeshesIds = oU.includedOnlyMeshesIds), void 0 !== oU.parentId && (DU._waitingParentId = oU.parentId), void 0 !== oU.parentInstanceIndex && (DU._waiti … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L551-L645` → after: `L213-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L213-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L213-L275) · [Before (L551-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L551-L645)

```diff
-           }(XV);
-         return {
-           app: XV,
-           appConfig: PV,
-           heartbeatServiceProvider: (0, tV.t)(XV, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       LX = VV => {
-         const XV = VV.getProvider("app").getImmediate(),
-           PV = (0, tV.t)(XV, bX).getImmediate();
-         return {
-           getId: () => async function(VV) {
-             const XV = VV,
-               {
-                 installationEntry: PV,
- ... (79 more removed lines; see GitHub link above)
+             kU.b.ParseAnimationRanges(DU, oU, yU)
+           }
+           return oU.autoAnimate && yU.beginAnimation(DU, oU.autoAnimateFrom, oU.autoAnimateTo, oU.autoAnimateLoop, oU.autoAnimateSpeed || 1), void 0 !== oU.isEnabled && DU.KJ(oU.isEnabled), DU._onParsed(oU, yU, qU), DU
+         }
+         _onParsed(UU, oU) {}
+         _hookArrayForExcluded(UU) {
+           var oU = this;
+           const yU = UU.push;
+           UU.push = function() {
+             for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+             const VU = yU.apply(UU, RU);
+             if (oU._clusteredContainer) return VU;
+             for (const UU of RU) UU._resyncLightSource(oU);
+             return VU
+           };
+           const qU = UU.splice;
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L647-L656` → after: `L277-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L277-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L277-L287) · [Before (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L647-L656)

```diff
-             }(VV, XV, PV, tV, pV)
-           } else if ("config" === pV) {
-             const [pV, fV] = IV;
-             await async function(VV, XV, PV, tV, pV, fV) {
-               const IV = tV[pV];
-               try {
-                 if (IV) await XV[IV];
-                 else {
-                   const VV = (await UX(PV)).find((VV => VV.measurementId === pV));
-                   VV && await XV[VV.appId]
+               break;
+             case UU.LIGHTTYPEID_DIRECTIONALLIGHT:
+               switch (qU) {
+                 case UU.INTENSITYMODE_ILLUMINANCE:
+                   oU = 1;
+                   break;
+                 case UU.INTENSITYMODE_LUMINANCE: {
+                   let UU = this.radius;
+                   UU = Math.max(UU, .001);
+                   oU = 2 * Math.PI * (1 - Math.cos(UU));
+                   break
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L661-L674` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L290-L295) · [Before (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L661-L674)

```diff
-               VV("config", pV, fV)
-             }(VV, XV, PV, tV, pV, fV)
-           } else if ("consent" === pV) {
-             const [XV] = IV;
-             VV("consent", "update", XV)
-           } else if ("get" === pV) {
-             const [XV, PV, tV] = IV;
-             VV("get", XV, PV, tV)
-           } else if ("set" === pV) {
-             const [XV] = IV;
-             VV("set", XV)
-           } else VV(pV, ...IV)
-         } catch (gV) {
-           nX.error(gV)
+               break;
+             case UU.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case UU.LIGHTTYPEID_RECT_AREALIGHT:
+               oU = 1
+           }
+           return oU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L676-L678` → after: `L297-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L297-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L297-L489) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L676-L678)

```diff
-       }
-     }
-     const EX = new class {
+         _reorderLightsInScene() {
+           const UU = this.iW();
+           0 != this._renderPriority && (UU.requireLightSorting = !0), this.iW().sortLightsByPriority()
+         }
+         areLightTexturesReady() {
+           return !0
+         }
+         _isReady() {
+           return !0
+         }
+       }, oU = new WeakMap, (() => {
+         const oU = "function" === typeof Symbol && Symbol.metadata ? Object.create(aU[Symbol.metadata] ?? null) : void 0;
+         yU = [(0, RU.m)()], hU = [(0, RU.m)()], PU = [(0, RU.L)()], pU = [(0, RU.L)()], mU = [(0, RU.L)()], CU = [(0, RU.L)()], wU = [(0, RU.L)()], KU = [(0, RU.L)()], FU = [(0, RU.f)("_reorderLightsInScene")], eU = [(0, RU.L)("shadowEnabled")], lU = [(0, RU.L)("excludeWithLayerM … [truncated]
+           kind: "getter",
+           name: "range",
+           static: !1,
+ ... (177 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L680-L685` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L491) · [Before (L680-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L680-L685)

```diff
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = VV, this.intervalMillis = XV
-       }
-       getThrottleMetadata(VV) {
-         return this.throttleMetadata[VV]
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new VU.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L701-L734` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L494) · [Before (L701-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L701-L734)

```diff
-     async function FX(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EX,
-         PV = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: tV,
-         apiKey: pV,
-         measurementId: fV
-       } = VV.options;
-       if (!tV) throw sX.create("no-app-id");
-       if (!pV) {
-         if (fV) return {
-           measurementId: fV,
-           appId: tV
-         };
-         throw sX.create("no-api-key")
-       }
- ... (18 more removed lines; see GitHub link above)
+     let TU = (() => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L736-L761` → after: `L496-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L496-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L496-L580) · [Before (L736-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L736-L761)

```diff
-       const {
-         appId: gV,
-         measurementId: jV
-       } = VV;
-       try {
-         await
-         function(VV, XV) {
-           return new Promise(((PV, tV) => {
-             const pV = Math.max(XV - Date.now(), 0),
-               fV = setTimeout(PV, pV);
-             VV.addEventListener((() => {
-               clearTimeout(fV), tV(sX.create("fetch-throttle", {
-                 throttleEndTimeMillis: XV
-               }))
-             }))
-           }))
- ... (10 more removed lines; see GitHub link above)
+       let oU, yU, TU, hU, PU, pU = [],
+         mU = [],
+         CU = [],
+         wU = [],
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [];
+       return UU = class {
+         static AddNodeConstructor(UU, oU) {
+           this._NodeConstructors[UU] = oU
+         }
+         static Construct(UU, oU, yU, qU) {
+           const RU = this._NodeConstructors[UU];
+ ... (69 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L763-L779` → after: `L582-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L582-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L582-L667) · [Before (L763-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L763-L779)

```diff
-           const {
-             appId: PV,
-             apiKey: tV
-           } = VV, pV = {
-             method: "GET",
-             headers: OX(tV)
-           }, fV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", PV), IV = await fetch(fV, pV);
-           if (200 !== IV.status && 304 !== IV.status) {
-             let VV = "";
-             try {
-               const PV = await IV.json();
-               (null === (XV = PV.error) || void 0 === XV ? void 0 : XV.message) && (VV = PV.error.message)
-             } catch (SV) {}
-             throw sX.create("config-fetch-failed", {
-               httpStatus: IV.status,
-               responseMessage: VV
- ... (1 more removed lines; see GitHub link above)
+           return (UU = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (UU._onEffectiveEnabledStateChangedObservable = new VU.e)
+         }
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
+         }
+         constructor(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new nU, this.name = (0, qU.j)(this, pU, void 0), this.id = ((0, qU.j)(this, mU), (0, qU.j)(this, CU, void 0)), this.uniqueId = ((0, qU.j)(this, wU), (0, qU.j)(this, KU, void 0)), this.state = ((0, qU.j)(this, FU), (0, qU.j)(th … [truncated]
+         }
+         iW() {
+           return this._scene
+         }
+         Ep() {
+           return this._scene.Ep()
+         }
+ ... (70 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L797-L908` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L670-L676) · [Before (L797-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L797-L908)

```diff
-         const tV = 503 === Number(null === (SV = null === XV || void 0 === XV ? void 0 : XV.customData) || void 0 === SV ? void 0 : SV.httpStatus) ? (0, fV.u)(pV, IV.intervalMillis, 30) : (0, fV.u)(pV, IV.intervalMillis),
-           cV = {
-             throttleEndTimeMillis: Date.now() + tV,
-             backoffCount: pV + 1
-           };
-         return IV.setThrottleMetadata(gV, cV), nX.debug(`Calling attemptFetch again in ${tV} millis`), KX(VV, cV, PV, IV)
-       }
-     }
-     class rX {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(VV) {
-         this.listeners.push(VV)
-       }
-       abort() {
- ... (96 more removed lines; see GitHub link above)
+         KJ(UU) {
+           if (this._nodeDataStorage._isEnabled === UU) return;
+           const oU = this._hasEffectiveEnabledStateObservers(),
+             yU = oU ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = UU, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(UU), oU) {
+             const UU = this.isEnabled();
+             UU !== yU && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L910-L1036` → after: `L678-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L678-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L678-L875) · [Before (L910-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L910-L1036)

```diff
-         }(vX, DX, BX, hX, qX);
-         oX = VV, QX = XV, GX = !0
-       }
-       vX[tV] = zX(VV, DX, BX, XV, QX, hX, PV);
-       return new uX(VV)
-     }
- 
-     function RX() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.D)();
-       VV = (0, fV.L)(VV);
-       const XV = (0, tV.t)(VV, TX);
-       return XV.isInitialized() ? XV.getImmediate() : MX(VV)
-     }
- 
-     function MX(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (111 more removed lines; see GitHub link above)
+         }
+         isDescendantOf(UU) {
+           return !!this.parent && (this.parent === UU || this.parent.isDescendantOf(UU))
+         }
+         _getDescendants(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             yU = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let qU = 0; qU < this._children.length; qU++) {
+               const RU = this._children[qU];
+               yU && !yU(RU) || UU.push(RU), oU || RU._getDescendants(UU, !1, yU)
+             }
+         }
+         getDescendants(UU, oU) {
+           const yU = [];
+           return this._getDescendants(yU, UU, oU), yU
+ ... (182 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L1038-L1039` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/320.js#L877-L880) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/320.js#L1038-L1039)

```diff
-       }
-     }), "PRIVATE")), (0, tV.K)(pP, fP), (0, tV.K)(pP, fP, "esm2017")
+       })(), UU._AnimationRangeFactory = (UU, oU, yU) => {
+         throw (0, MU.k)("AnimationRange")
+       }, UU._NodeConstructors = {}, UU
+     })()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L5-L253` → after: `L4-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L449) · [Before (L5-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L5-L253)

```diff
-     43846: (VV, XV, PV) => {
-         PV.r(XV), PV.d(XV, {
-           ActionCodeOperation: () => bV,
-           ActionCodeURL: () => xX,
-           AuthCredential: () => BX,
-           AuthErrorCodes: () => nV,
-           EmailAuthCredential: () => NX,
-           EmailAuthProvider: () => mX,
-           FacebookAuthProvider: () => tP,
-           FactorId: () => gV,
-           GithubAuthProvider: () => fP,
-           GoogleAuthProvider: () => pP,
-           OAuthCredential: () => MX,
-           OAuthProvider: () => PP,
-           OperationType: () => cV,
-           PhoneAuthCredential: () => yX,
- ... (233 more removed lines; see GitHub link above)
+   44446: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => LU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(40003),
+       VU = yU(39975),
+       kU = yU(40012),
+       MU = yU(43595),
+       ZU = yU(43778),
+       nU = yU(43555),
+       TU = yU(43290),
+       hU = yU(39979);
+     class PU {
+       constructor() {
+ ... (430 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L255-L389` → after: `L451-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L451-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L451-L494) · [Before (L255-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L255-L389)

```diff
-           },
-           TV = kV,
-           wV = new tV.i("auth", "Firebase", {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }),
-           nV = {
-             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
-             ARGUMENT_ERROR: "auth/argument-error",
-             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
-             APP_NOT_INSTALLED: "auth/app-not-installed",
-             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
-             CODE_EXPIRED: "auth/code-expired",
-             CORDOVA_NOT_READY: "auth/cordova-not-ready",
-             CORS_UNSUPPORTED: "auth/cors-unsupported",
-             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
-             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
- ... (119 more removed lines; see GitHub link above)
+             if (this._observer) {
+               if (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
+                 const UU = this.camera.iW().Ep().getInputElement();
+                 UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
+               }
+               this._onLostFocus = null
+             }
+             this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
+           }
+           getClassName() {
+             return "BaseCameraPointersInput"
+           }
+           getSimpleName() {
+             return "pointers"
+           }
+           onDoubleTap(UU, oU) {}
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L391-L441` → after: `L496-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L496-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L496-L599) · [Before (L391-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L391-L441)

```diff
-         }
- 
-         function lV(VV, XV, PV) {
-           if (!(XV instanceof PV)) throw PV.name !== XV.constructor.name && YV(VV, "argument-error"), CV(VV, "argument-error", `Type of ${XV.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
-         }
- 
-         function EV(VV) {
-           for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
-           if ("string" !== typeof VV) {
-             const XV = PV[0],
-               tV = [...PV.slice(1)];
-             return tV[0] && (tV[0].appName = VV.name), VV._errorFactory.create(XV, ...tV)
-           }
-           return wV.create(VV, ...PV)
-         }
- 
- ... (35 more removed lines; see GitHub link above)
+         })(), UU
+       })(),
+       rU = (() => {
+         var UU;
+         let oU, yU, DU, VU = sU,
+           kU = [],
+           MU = [],
+           ZU = [],
+           nU = [],
+           TU = [],
+           hU = [];
+         return UU = class extends VU {
+           constructor() {
+             super(...arguments), this.pinchZoom = (0, qU.j)(this, kU, !0), this.multiTouchPanning = ((0, qU.j)(this, MU), (0, qU.j)(this, ZU, !0)), this.multiTouchPanAndZoom = ((0, qU.j)(this, nU), (0, qU.j)(this, TU, !0)), this._isPinching = ((0, qU.j)(this, hU), !1), this._twoF … [truncated]
+           }
+           _computePinchZoom(UU, oU) {}
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L443-L454` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L601-L602) · [Before (L443-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L443-L454)

```diff
-         }
- 
-         function iV(VV, XV) {
-           KV(VV.emulator, "Emulator should always be set here");
-           const {
-             url: PV
-           } = VV.emulator;
-           return XV ? `${PV}${XV.startsWith("/")?XV.slice(1):XV}` : PV
-         }
-         class zV {
-           static initialize(VV, XV, PV) {
-             this.fetchImpl = VV, XV && (this.headersImpl = XV), PV && (this.responseImpl = PV)
+           getClassName() {
+             return "ArcRotateCameraPointersInput"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L456-L457` → after: `L604-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L604-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L604-L611) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L456-L457)

```diff
-           static fetch() {
-             return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void FV("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
+           _computeMultiTouchPanning(UU, oU) {
+             if (UU && oU) {
+               const yU = oU.x - UU.x,
+                 qU = oU.y - UU.y,
+                 RU = this.camera.movement.input.getEntry("pointer", "pan"),
+                 DU = RU?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+               0 !== DU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -yU * DU, this.camera.movement.panAccumulatedPixels.y += qU * DU)
+             }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L459-L460` → after: `L613-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L613-L622) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L459-L460)

```diff
-           static headers() {
-             return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void FV("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
+           _computePinchZoom(oU, yU) {
+             const qU = this.camera.radius || UU.MinimumRadiusForPinch;
+             if (this.useNaturalPinchZoom) this.camera.radius = qU * Math.sqrt(oU) / Math.sqrt(yU);
+             else if (this.pinchDeltaPercentage) {
+               const UU = .001 * (yU - oU) * qU * this.pinchDeltaPercentage;
+               this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
+             } else {
+               const UU = (yU - oU) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
+               this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += UU
+             }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L462-L463` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L624-L634) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L462-L463)

```diff
-           static response() {
-             return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void FV("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
+           onTouch(UU, oU, yU) {
+             const qU = this._activeEntry ?? (this.camera.Ep().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
+             if (qU)
+               if ("pan" === qU.interaction) {
+                 const UU = qU.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+                 0 !== UU && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -oU * UU, this.camera.movement.panAccumulatedPixels.y += yU * UU)
+               } else if ("rotate" === qU.interaction) {
+               const UU = qU.dUU ?? qU.sensitivity ?? 1 / this.angularSensibilityX,
+                 RU = qU.uUU ?? qU.sensitivity ?? 1 / this.angularSensibilityY;
+               this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -oU * UU, this.camera.movement.rotationAccumulatedPixels.y += -yU * RU
+             }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L465-L526` → after: `L636-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L636-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L636-L798) · [Before (L465-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L465-L526)

```diff
-         }
-         const uV = {
-             CREDENTIAL_MISMATCH: "custom-token-mismatch",
-             MISSING_CUSTOM_TOKEN: "internal-error",
-             INVALID_IDENTIFIER: "invalid-email",
-             MISSING_CONTINUE_URI: "internal-error",
-             INVALID_PASSWORD: "wrong-password",
-             MISSING_PASSWORD: "missing-password",
-             EMAIL_EXISTS: "email-already-in-use",
-             PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
-             INVALID_IDP_RESPONSE: "invalid-credential",
-             INVALID_PENDING_TOKEN: "invalid-credential",
-             FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
-             MISSING_REQ_TYPE: "internal-error",
-             EMAIL_NOT_FOUND: "user-not-found",
-             RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
- ... (46 more removed lines; see GitHub link above)
+           onDoubleTap() {
+             this.camera.useInputToRestoreState && this.camera.restoreState()
+           }
+           onMultiTouch(UU, oU, yU, qU, RU, DU) {
+             this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(qU) - Math.sqrt(yU)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(UU, oU, yU, qU, RU, DU)
+           }
+           onButtonDown(UU) {
+             this._pointerConditions.button = UU.button, this._pointerModifiers.ctrl = UU.ctrlKey, this._pointerModifiers.alt = UU.altKey, this._pointerModifiers.shift = UU.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditio … [truncated]
+           }
+           onButtonUp(UU) {
+             this._activeEntry = null, super.onButtonUp(UU)
+           }
+           onLostFocus() {
+             this._activeEntry = null, super.onLostFocus()
+           }
+         }, (() => {
+ ... (147 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L528-L537` → after: `L800-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L800-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L800-L806) · [Before (L528-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L528-L537)

```diff
-             const SV = (0, tV.jb)(Object.assign({
-                 key: VV.config.apiKey
-               }, IV)).slice(1),
-               gV = await VV._getAdditionalHeaders();
-             return gV["Content-Type"] = "application/json", VV.languageCode && (gV["X-Firebase-Locale"] = VV.languageCode), zV.fetch()(hV(VV, VV.config.apiHost, PV, SV), Object.assign({
-               method: XV,
-               headers: gV,
-               referrerPolicy: "no-referrer"
-             }, fV))
-           }))
+           !this._useAltToZoom && oU ? UU.inputMap.splice(UU.inputMap.indexOf(oU), 1) : this._useAltToZoom && !oU && UU.addEntry({
+             source: "keyboard",
+             modifiers: {
+               alt: !0
+             },
+             interaction: "zoom"
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L539-L557` → after: `L808-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L808-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L808-L820) · [Before (L539-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L539-L557)

```diff
-         async function QV(VV, XV, PV) {
-           VV._canInitEmulator = !1;
-           const pV = Object.assign(Object.assign({}, uV), XV);
-           try {
-             const XV = new qV(VV),
-               tV = await Promise.race([PV(), XV.promise]);
-             XV.clearNetworkTimeout();
-             const fV = await tV.json();
-             if ("needConfirmation" in fV) throw GV(VV, "account-exists-with-different-credential", fV);
-             if (tV.ok && !("errorMessage" in fV)) return fV;
-             {
-               const XV = tV.ok ? fV.errorMessage : fV.error.message,
-                 [PV, IV] = XV.split(" : ");
-               if ("FEDERATED_USER_ID_ALREADY_LINKED" === PV) throw GV(VV, "credential-already-in-use", fV);
-               if ("EMAIL_EXISTS" === PV) throw GV(VV, "email-already-in-use", fV);
-               if ("USER_DISABLED" === PV) throw GV(VV, "user-disabled", fV);
- ... (3 more removed lines; see GitHub link above)
+         attachControl(UU) {
+           UU = lU.m.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iW(), this._engine = this._scene.Ep(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((oU => {
+             const yU = oU.event;
+             if (!yU.metaKey)
+               if (oU.type === OU.e.KEYDOWN) {
+                 if (this._ctrlPressed = yU.ctrlKey, this._altPressed = yU.altKey, -1 !== this.keysUp.indexOf(yU.keyCode) || -1 !== this.keysDown.indexOf(yU.keyCode) || -1 !== this.keysLeft.indexOf(yU.keyCode) || -1 !== this.keysRight.indexOf(yU.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(yU.keyCode) && this._keys.push(yU.keyCode), yU.preventDefault && (UU || yU.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(yU.keyCode) || -1 !== this.keysDown.indexOf(yU.keyCode) || -1 !== this.keysLeft.indexOf(yU.keyCode) || -1 !== this.keysRight.indexOf(yU.keyCode) || -1 !== this.keysReset.indexOf(yU.keyCode) || -1 !== this.keysZoomIn.indexOf(yU.k … [truncated]
+               const oU = this._keys.indexOf(yU.keyCode);
+               oU >= 0 && this._keys.splice(oU, 1), yU.preventDefault && (UU || yU.preventDefault())
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L559-L624` → after: `L822-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L822-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L822-L847) · [Before (L559-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L559-L624)

```diff
-           } catch (fV) {
-             if (fV instanceof tV.j) throw fV;
-             YV(VV, "network-request-failed", {
-               message: String(fV)
-             })
-           }
-         }
-         async function oV(VV, XV, PV, tV) {
-           let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-           const fV = await BV(VV, XV, PV, tV, pV);
-           return "mfaPendingCredential" in fV && YV(VV, "multi-factor-auth-required", {
-             _serverResponse: fV
-           }), fV
-         }
- 
-         function hV(VV, XV, PV, tV) {
- ... (50 more removed lines; see GitHub link above)
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const UU = this.camera,
+               oU = UU.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const yU = this._rotateDirection.set(0, 0),
+               qU = this._panDirection.set(0, 0);
+             let RU = 0,
+               DU = 0;
+             for (let VU = 0; VU < this._keys.length; VU++) {
+               const kU = this._keys[VU];
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L627-L629` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L850-L851) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L627-L629)

```diff
- 
-         function MV(VV) {
-           return 1e3 * Number(VV)
+         getClassName() {
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L631-L640` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L853-L854) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L631-L640)

```diff
- 
-         function AV(VV) {
-           const [XV, PV, pV] = VV.split(".");
-           if (void 0 === XV || void 0 === PV || void 0 === pV) return sV("JWT malformed, contained fewer than 3 sections"), null;
-           try {
-             const VV = (0, tV.n)(PV);
-             return VV ? JSON.parse(VV) : (sV("Failed to decode base64 JWT payload"), null)
-           } catch (fV) {
-             return sV("Caught error parsing JWT payload as JSON", null === fV || void 0 === fV ? void 0 : fV.toString()), null
-           }
+         getSimpleName() {
+           return "keyboard"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L642-L653` → after: `L856-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L856-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L856-L1024) · [Before (L642-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L642-L653)

```diff
-         async function yV(VV, XV) {
-           if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return XV;
-           try {
-             return await XV
-           } catch (PV) {
-             throw PV instanceof tV.j && function(VV) {
-               let {
-                 code: XV
-               } = VV;
-               return "auth/user-disabled" === XV || "auth/user-token-expired" === XV
-             }(PV) && VV.auth.currentUser === VV && await VV.auth.signOut(), PV
-           }
+       }, (() => {
+         const VU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], DU = [(0, RU.L)()], kU = [(0, RU.L)()], MU = [(0, RU.L)()], ZU = [(0, RU.L)()], nU = [(0, RU.L)()], TU = [(0, RU.L)()], hU = [(0, RU.L)()], PU = [(0, RU.L)()], pU = [(0, RU.L)()], (0, qU.g)(UU, null, pU, {
+           kind: "getter",
+           name: "useAltToZoom",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "useAltToZoom" in UU,
+             get: UU => UU.useAltToZoom
+           },
+           metadata: VU
+         }, null, mU), (0, qU.g)(null, null, oU, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (153 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L655-L673` → after: `L1026-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1026-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1026-L1044) · [Before (L655-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L655-L673)

```diff
-         class xV {
-           constructor(VV) {
-             this.user = VV, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
-           }
-           _start() {
-             this.isRunning || (this.isRunning = !0, this.schedule())
-           }
-           _stop() {
-             this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
-           }
-           getInterval(VV) {
-             var XV;
-             if (VV) {
-               const VV = this.errorBackoff;
-               return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), VV
-             } {
- ... (3 more removed lines; see GitHub link above)
+         attachControl(UU) {
+           UU = lU.m.BackCompatCameraNoPreventDefault(arguments), this._wheel = oU => {
+             if (oU.type !== nU.b.POINTERWHEEL) return;
+             const yU = oU.event;
+             let qU;
+             const RU = yU.deltaMode === YU.e.DOM_DELTA_LINE ? 40 : 1,
+               DU = -yU.deltaY * RU;
+             if (this.customComputeDeltaFromMouseWheel) qU = this.customComputeDeltaFromMouseWheel(DU, this, yU);
+             else if (this.wheelDeltaPercentage) {
+               if (qU = this._computeDeltaFromMouseWheelLegacyEvent(DU, this.camera.radius), qU > 0) {
+                 const UU = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let oU = this.camera.radius,
+                   yU = UU + qU;
+                 for (let qU = 0; qU < 20 && !(oU <= yU) && !(Math.abs(yU * this.camera.inertia) < .001); qU++) oU -= yU, yU *= this.camera.inertia;
+                 oU = (0, kU.Clamp)(oU, 0, Number.MAX_VALUE), qU = this._computeDeltaFromMouseWheelLegacyEvent(DU, oU)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L675-L688` → after: `L1046-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1046-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1046-L1124) · [Before (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L675-L688)

```diff
-           }
-           schedule() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             if (!this.isRunning) return;
-             const XV = this.getInterval(VV);
-             this.timerId = setTimeout((async () => {
-               await this.iteration()
-             }), XV)
-           }
-           async iteration() {
-             try {
-               await this.user.getIdToken(!0)
-             } catch (VV) {
-               return void("auth/network-request-failed" === (null === VV || void 0 === VV ? void 0 : VV.code) && this.schedule(!0))
+             qU && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(qU)) : this.camera.movement.zoomAccumulatedPixels += qU), yU.preventDefault && (UU || yU.preventDefault())
+           }, this._observer = this.camera.iW()._inputManager._addCameraPointerObserver(this._wheel, nU.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.jyU(0)
+         }
+         detachControl() {
+           this._observer && (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+         }
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const UU = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(UU.inertialAlphaOffset) + Math.abs(UU.inertialBetaOffset) + Math.abs(UU.inertialRadiusOffset)) {
+             this._updateHitPlane(), UU.target.addInPlace(this._inertialPanning), UU.radius -= this._zoomToMouseRadiusOffset;
+             const oU = UU.movement.getFrameIndependentDecay(UU.inertia);
+             this._inertialPanning.scaleInPlace(oU), this._zoomToMouseRadiusOffset *= oU, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < hU.b && (this._zoomToMouseRadiusOffset = 0)
+           }
+         }
+         getClassName() {
+ ... (63 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L690` → after: `L1126-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1126-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1126-L1369) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L690)

```diff
-             this.schedule()
+           },
+           metadata: VU
+         }, TU, PU), (0, qU.g)(null, null, DU, {
+           kind: "field",
+           name: "wheelDeltaPercentage",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelDeltaPercentage" in UU,
+             get: UU => UU.wheelDeltaPercentage,
+             set: (UU, oU) => {
+               UU.wheelDeltaPercentage = oU
+             }
+           },
+           metadata: VU
+         }, pU, mU), VU && Object.defineProperty(UU, Symbol.metadata, {
+ ... (228 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L692-L695` → after: `L1371-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1371-L1373) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L692-L695)

```diff
-         }
-         class HV {
-           constructor(VV, XV) {
-             this.createdAt = VV, this.lastLoginAt = XV, this._initializeTime()
+           get pinchDeltaPercentage() {
+             const UU = this.inputs.attached.pointers;
+             return UU ? UU.pinchDeltaPercentage : 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L697-L698` → after: `L1375-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1375-L1377) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L697-L698)

```diff
-           _initializeTime() {
-             this.lastSignInTime = JV(this.lastLoginAt), this.creationTime = JV(this.createdAt)
+           set pinchDeltaPercentage(UU) {
+             const oU = this.inputs.attached.pointers;
+             oU && (oU.pinchDeltaPercentage = UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L700-L701` → after: `L1379-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1379-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1379-L1381) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L700-L701)

```diff
-           _copy(VV) {
-             this.createdAt = VV.createdAt, this.lastLoginAt = VV.lastLoginAt, this._initializeTime()
+           get useNaturalPinchZoom() {
+             const UU = this.inputs.attached.pointers;
+             return !!UU && UU.useNaturalPinchZoom
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L703-L707` → after: `L1383-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1383-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1383-L1385) · [Before (L703-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L703-L707)

```diff
-           toJSON() {
-             return {
-               createdAt: this.createdAt,
-               lastLoginAt: this.lastLoginAt
-             }
+           set useNaturalPinchZoom(UU) {
+             const oU = this.inputs.attached.pointers;
+             oU && (oU.useNaturalPinchZoom = UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L709-L760` → after: `L1387-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1387-L1389) · [Before (L709-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L709-L760)

```diff
-         }
-         async function mV(VV) {
-           var XV;
-           const PV = VV.auth,
-             tV = await VV.getIdToken(),
-             pV = await yV(VV, async function(VV, XV) {
-               return BV(VV, "POST", "/v1/accounts:lookup", XV)
-             }(PV, {
-               idToken: tV
-             }));
-           OV(null === pV || void 0 === pV ? void 0 : pV.users.length, PV, "internal-error");
-           const IV = pV.users[0];
-           VV._notifyReloadListener(IV);
-           const SV = (null === (XV = IV.providerUserInfo) || void 0 === XV ? void 0 : XV.length) ? IV.providerUserInfo.map((VV => {
-             var {
-               providerId: XV
- ... (36 more removed lines; see GitHub link above)
+           get panningSensibility() {
+             const UU = this.inputs.attached.pointers;
+             return UU ? UU.panningSensibility : 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L762-L763` → after: `L1391-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1391-L1393) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L762-L763)

```diff
-           get isExpired() {
-             return !this.expirationTime || Date.now() > this.expirationTime - 3e4
+           set panningSensibility(UU) {
+             const oU = this.inputs.attached.pointers;
+             oU && (oU.panningSensibility = UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L765-L771` → after: `L1395-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1395-L1397) · [Before (L765-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L765-L771)

```diff
-           updateFromServerResponse(VV) {
-             OV(VV.idToken, "internal-error"), OV("undefined" !== typeof VV.idToken, "internal-error"), OV("undefined" !== typeof VV.refreshToken, "internal-error");
-             const XV = "expiresIn" in VV && "undefined" !== typeof VV.expiresIn ? Number(VV.expiresIn) : function(VV) {
-               const XV = AV(VV);
-               return OV(XV, "internal-error"), OV("undefined" !== typeof XV.exp, "internal-error"), OV("undefined" !== typeof XV.iat, "internal-error"), Number(XV.exp) - Number(XV.iat)
-             }(VV.idToken);
-             this.updateTokensAndExpiration(VV.idToken, VV.refreshToken, XV)
+           get keysUp() {
+             const UU = this.inputs.attached.keyboard;
+             return UU ? UU.keysUp : []
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L773-L833` → after: `L1399-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1399-L1401) · [Before (L773-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L773-L833)

```diff
-           async getToken(VV) {
-             let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             return OV(!this.accessToken || this.refreshToken, VV, "user-token-expired"), XV || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(VV, this.refreshToken), this.accessToken) : null : this.accessToken
-           }
-           clearRefreshToken() {
-             this.refreshToken = null
-           }
-           async refresh(VV, XV) {
-             const {
-               accessToken: PV,
-               refreshToken: pV,
-               expiresIn: fV
-             } = await async function(VV, XV) {
-               const PV = await QV(VV, {}, (async () => {
-                 const PV = (0, tV.jb)({
-                     grant_type: "refresh_token",
- ... (45 more removed lines; see GitHub link above)
+           set keysUp(UU) {
+             const oU = this.inputs.attached.keyboard;
+             oU && (oU.keysUp = UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L835-L836` → after: `L1403-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1403-L1405) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L835-L836)

```diff
-           _assign(VV) {
-             this.accessToken = VV.accessToken, this.refreshToken = VV.refreshToken, this.expirationTime = VV.expirationTime
+           get keysDown() {
+             const UU = this.inputs.attached.keyboard;
+             return UU ? UU.keysDown : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L838-L839` → after: `L1407-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1407-L1409) · [Before (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L838-L839)

```diff
-           _clone() {
-             return Object.assign(new XX, this.toJSON())
+           set keysDown(UU) {
+             const oU = this.inputs.attached.keyboard;
+             oU && (oU.keysDown = UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L841-L842` → after: `L1411-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1411-L1413) · [Before (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L841-L842)

```diff
-           _performRefresh() {
-             return FV("not implemented")
+           get keysLeft() {
+             const UU = this.inputs.attached.keyboard;
+             return UU ? UU.keysLeft : []
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L844-L858` → after: `L1415-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1415-L1417) · [Before (L844-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L844-L858)

```diff
-         }
- 
-         function PX(VV, XV) {
-           OV("string" === typeof VV || "undefined" === typeof VV, "internal-error", {
-             appName: XV
-           })
-         }
-         class tX {
-           constructor(VV) {
-             var {
-               uid: XV,
-               auth: PV,
-               stsTokenManager: tV
-             } = VV, pV = fV(VV, ["uid", "auth", "stsTokenManager"]);
-             this.providerId = "firebase", this.proactiveRefresh = new xV(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = XV, this.auth = PV, this.stsTokenManager = tV, this.accessToken = tV.accessToken, this.displayName = pV.displayName || null, this.ema … [truncated]
+           set keysLeft(UU) {
+             const oU = this.inputs.attached.keyboard;
+             oU && (oU.keysLeft = UU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L860-L862` → after: `L1419-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1419-L1421) · [Before (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L860-L862)

```diff
-           async getIdToken(VV) {
-             const XV = await yV(this, this.stsTokenManager.getToken(this.auth, VV));
-             return OV(XV, this.auth, "internal-error"), this.accessToken !== XV && (this.accessToken = XV, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), XV
+           get keysRight() {
+             const UU = this.inputs.attached.keyboard;
+             return UU ? UU.keysRight : []
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L864-L865` → after: `L1423-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1423-L1425) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L864-L865)

```diff
-           getIdTokenResult(VV) {
-             return RV(this, VV)
+           set keysRight(UU) {
+             const oU = this.inputs.attached.keyboard;
+             oU && (oU.keysRight = UU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L867-L868` → after: `L1427-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1427-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1427-L1429) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L867-L868)

```diff
-           reload() {
-             return VX(this)
+           get wheelPrecision() {
+             const UU = this.inputs.attached.mousewheel;
+             return UU ? UU.wheelPrecision : 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L870-L871` → after: `L1431-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1431-L1433) · [Before (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L870-L871)

```diff
-           _assign(VV) {
-             this !== VV && (OV(this.uid === VV.uid, this.auth, "internal-error"), this.displayName = VV.displayName, this.photoURL = VV.photoURL, this.email = VV.email, this.emailVerified = VV.emailVerified, this.phoneNumber = VV.phoneNumber, this.isAnonymous = VV.isAnonymous, th … [truncated]
+           set wheelPrecision(UU) {
+             const oU = this.inputs.attached.mousewheel;
+             oU && (oU.wheelPrecision = UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L873-L878` → after: `L1435-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1435-L1437) · [Before (L873-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L873-L878)

```diff
-           _clone(VV) {
-             const XV = new tX(Object.assign(Object.assign({}, this), {
-               auth: VV,
-               stsTokenManager: this.stsTokenManager._clone()
-             }));
-             return XV.metadata._copy(this.metadata), XV
+           get zoomToMouseLocation() {
+             const UU = this.inputs.attached.mousewheel;
+             return !!UU && UU.zoomToMouseLocation
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L880-L881` → after: `L1439-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1439-L1441) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L880-L881)

```diff
-           _onReload(VV) {
-             OV(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = VV, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
+           set zoomToMouseLocation(UU) {
+             const oU = this.inputs.attached.mousewheel;
+             oU && (oU.zoomToMouseLocation = UU)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L883-L884` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1443-L1445) · [Before (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L883-L884)

```diff
-           _notifyReloadListener(VV) {
-             this.reloadListener ? this.reloadListener(VV) : this.reloadUserInfo = VV
+           get wheelDeltaPercentage() {
+             const UU = this.inputs.attached.mousewheel;
+             return UU ? UU.wheelDeltaPercentage : 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L886-L887` → after: `L1447-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1447-L1449) · [Before (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L886-L887)

```diff
-           _startProactiveRefresh() {
-             this.proactiveRefresh._start()
+           set wheelDeltaPercentage(UU) {
+             const oU = this.inputs.attached.mousewheel;
+             oU && (oU.wheelDeltaPercentage = UU)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L889-L890` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1451-L1452) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L889-L890)

```diff
-           _stopProactiveRefresh() {
-             this.proactiveRefresh._stop()
+           get _useCtrlForPanning() {
+             return this._useCtrlForPanningInternal
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L892-L920` → after: `L1454-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1454-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1454-L1480) · [Before (L892-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L892-L920)

```diff
-           async _updateTokensIfNecessary(VV) {
-             let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               PV = !1;
-             VV.idToken && VV.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(VV), PV = !0), XV && await mV(this), await this.auth._persistUserIfCurrent(this), PV && this.auth._notifyListenersIfCurrent(this)
-           }
-           async delete() {
-             const VV = await this.getIdToken();
-             return await yV(this, async function(VV, XV) {
-               return BV(VV, "POST", "/v1/accounts:delete", XV)
-             }(this.auth, {
-               idToken: VV
-             })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
-           }
-           toJSON() {
-             return Object.assign(Object.assign({
-               uid: this.uid,
- ... (13 more removed lines; see GitHub link above)
+           set _useCtrlForPanning(UU) {
+             this._useCtrlForPanningInternal = UU;
+             const oU = this.movement.input,
+               yU = oU.getEntry("keyboard", "pan", {
+                 modifiers: {
+                   ctrl: !0
+                 }
+               });
+             !UU && yU ? oU.inputMap.splice(oU.inputMap.indexOf(yU), 1) : UU && !yU && oU.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             });
+             const qU = oU.getEntry("pointer", "pan", {
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L923-L970` → after: `L1483-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1483-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1483-L1489) · [Before (L923-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L923-L970)

```diff
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(VV, XV) {
-             var PV, tV, pV, fV, IV, SV, gV, jV;
-             const ZV = null !== (PV = XV.displayName) && void 0 !== PV ? PV : void 0,
-               cV = null !== (tV = XV.email) && void 0 !== tV ? tV : void 0,
-               bV = null !== (pV = XV.phoneNumber) && void 0 !== pV ? pV : void 0,
-               kV = null !== (fV = XV.photoURL) && void 0 !== fV ? fV : void 0,
-               LV = null !== (IV = XV.tenantId) && void 0 !== IV ? IV : void 0,
-               TV = null !== (SV = XV._redirectEventId) && void 0 !== SV ? SV : void 0,
-               wV = null !== (gV = XV.createdAt) && void 0 !== gV ? gV : void 0,
-               nV = null !== (jV = XV.lastLoginAt) && void 0 !== jV ? jV : void 0,
-               {
-                 uid: eV,
-                 emailVerified: sV,
- ... (32 more removed lines; see GitHub link above)
+           get _panningMouseButton() {
+             return this._panningMouseButtonInternal
+           }
+           set _panningMouseButton(UU) {
+             this._panningMouseButtonInternal = UU;
+             const oU = this.movement.input.getEntry("pointer", "pan", {
+               modifiers: {}
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L972` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1491) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L972)

```diff
-             return await mV(pV), pV
+             oU && (oU.button = UU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L974-L984` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/321.js#L1493-L1494) · [Before (L974-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/321.js#L974-L984)

```diff
-         }
-         const pX = new Map;
- 
-         function fX(VV) {
-           KV(VV instanceof Function, "Expected a class definition");
-           let XV = pX.get(VV);
-           return XV ? (KV(XV instanceof VV, "Instance stored in cache mismatched with class"), XV) : (XV = new VV, pX.set(VV, XV), XV)
-         }
-         class IX {
-           constructor() {
-             this.type = "NONE", this.storage = {}
+           get isInterpolating() {
+             return this._isInterpolating
```
