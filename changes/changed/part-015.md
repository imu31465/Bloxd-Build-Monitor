# Changed — Bundle Modifications Report (Part 015 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `15 / 83` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L83-L85` → after: `L162-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L162-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L162-L339) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L83-L85)

```diff
-     function eV(VV, XV, PV) {
-       var tV;
-       VV[XV] = PV.gradient, VV[XV + 1] = PV.factor1, VV[XV + 2] = null !== (tV = PV.factor2) && void 0 !== tV ? tV : PV.factor1
+     function NU(UU) {
+       const oU = (0, bU.h)(UU.byteLength);
+       if (oU) throw new HU.r(oU);
+       const {
+         json: yU,
+         bin: qU
+       } = (0, HU.J)(UU), RU = (0, bU.e)(yU, qU);
+       if (RU) throw new HU.r(RU);
+       try {
+         return function(UU, oU) {
+           var yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU;
+           const wU = new Map,
+             KU = yU => {
+               let qU = wU.get(yU);
+               if (!qU) {
+                 var RU;
+ ... (162 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L87-L109` → after: `L341-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L341-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L341-L359) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L87-L109)

```diff
-   },
-   44253: (VV, XV, PV) => {
-     function tV(VV, XV, PV) {
-       const tV = XV * XV * 4,
-         pV = VV[0].layers,
-         fV = pV * (VV.length - 1) + VV[VV.length - 1].layers,
-         IV = new Uint8Array(fV * tV);
-       VV.forEach(((XV, PV) => {
-         const fV = PV + 1 < VV.length ? Math.min(XV.layers, pV) : XV.layers;
-         IV.set(new Uint8Array(XV.pixels.buffer, XV.pixels.byteOffset, fV * tV), PV * pV * tV)
-       }));
-       const SV = Math.max(1, Math.min(fV, PV || fV));
-       if (SV === fV) return [{
-         pixels: IV,
-         layers: fV
-       }];
- ... (7 more removed lines; see GitHub link above)
+     async function zU(UU, oU) {
+       var yU, qU;
+       const RU = UU.draco;
+       if (!RU) throw new HU.n("not a Draco primitive");
+       let DU;
+       try {
+         DU = await oU(RU.bufferView.bytes, RU.attributeIds, RU.expected)
+       } catch (ZU) {
+         throw new HU.n(`Draco decoding failed: ${ZU instanceof Error?ZU.message:String(ZU)}`)
+       }
+       const {
+         vertices: VU,
+         indices: kU,
+         components: MU
+       } = RU.expected;
+       if (DU.totalVertices !== VU || (null !== (yU = null === (qU = DU.indices) || void 0 === qU ? void 0 : qU.length) && void 0 !== yU ? yU : 0) !== kU || DU.attributes.some((UU => UU.size !== MU[UU.kind] || UU.data.length !== VU * UU.size))) throw new HU.n("Draco decoding gave  … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L119-L133` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L365-L368) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L119-L133)

```diff
-     function fV(VV, XV, PV) {
-       var tV, fV;
-       const IV = null !== (tV = pV.get(VV)) && void 0 !== tV ? tV : new Map;
-       pV.set(VV, IV);
-       const SV = null !== (fV = IV.get(XV[0])) && void 0 !== fV ? fV : [];
-       IV.set(XV[0], SV);
-       const gV = SV.find((VV => VV.urls.length === XV.length && VV.urls.every(((VV, PV) => VV === XV[PV]))));
-       if (gV) return gV.built;
-       const jV = {
-         urls: [...XV],
-         built: PV()
-       };
-       return SV.push(jV), jV.built.catch((() => {
-         SV.splice(SV.indexOf(jV), 1)
-       })), jV.built
+     function tU(UU, oU) {
+       var yU;
+       const qU = null !== (yU = vU.get(UU)) && void 0 !== yU ? yU : oU(UU);
+       return vU.set(UU, qU), qU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L135-L142` → after: `L370-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L370-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L370-L376) · [Before (L135-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L135-L142)

```diff
-   },
-   55385: (VV, XV, PV) => {
-     function tV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const XV = new Set;
-       return (PV, tV) => {
-         XV.has(PV) || (XV.add(PV), console.warn(VV + tV))
-       }
+ 
+     function gU(UU) {
+       const oU = UU.bufferView,
+         yU = 5125 === UU.componentType ? Uint32Array : Uint16Array,
+         qU = oU.bytes.buffer,
+         RU = oU.bytes.byteOffset + (UU.byteOffset || 0);
+       return RU % yU.BYTES_PER_ELEMENT !== 0 ? new yU(qU.slice(RU, RU + UU.count * yU.BYTES_PER_ELEMENT), 0) : new yU(qU, RU, UU.count)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L144-L185` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L378-L388) · [Before (L144-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L144-L185)

```diff
-     PV.d(XV, {
-       c: () => tV
-     })
-   },
-   55429: (VV, XV, PV) => {
-     PV.d(XV, {
-       createLiteRendererAsync: () => AZ,
-       liteBabylonBackend: () => QV,
-       setPipelineFailureHook: () => SX
-     });
-     var tV = PV(40082),
-       pV = PV(40409),
-       fV = PV(40786),
-       IV = PV(40141),
-       SV = PV(40799);
-     class gV extends SV.d {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function LU(UU, oU) {
+       if (UU.min && UU.max) return [new Float64Array(UU.min), new Float64Array(UU.max)];
+       const yU = oU.find((UU => {
+           let {
+             kind: oU
+           } = UU;
+           return "position" === oU
+         })),
+         qU = yU ? (0, AU.f)(yU, UU.count) : new Float32Array(0);
+       return (0, AU.r)(qU.length / 3, ((UU, oU) => qU[3 * UU + oU]))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L196-L198` → after: `L391-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L391-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L391-L427) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L196-L198)

```diff
-     function nV(VV, XV, PV, tV) {
-       let pV = 0;
-       return VV.isVerticesDataPresent("color") && (pV |= cV), "none" !== XV && (pV |= bV), "thin" === XV && (pV |= kV, VV.isVerticesDataPresent("instanceColor") && (pV |= LV)), tV.fogEnabled && VV.applyFog && 0 !== tV.fogMode && (pV |= TV), PV >= 1 && (pV |= wV), pV
+     function IU(UU) {
+       const oU = UU.attributes.map((UU => {
+           var oU, yU;
+           let {
+             kind: qU,
+             accessor: RU
+           } = UU;
+           const {
+             bufferView: DU,
+             numComponents: VU
+           } = RU;
+           if (!DU) {
+             return {
+               kind: qU,
+               data: tU(RU, (() => new Float32Array(VU * RU.count))),
+               offset: 0,
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L202` → after: `L432-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L432-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L432-L451) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L202)

```diff
-       VV.updateColor4("color", XV.color, XV.alpha)
+       const yU = oU.attributes.map((UU => {
+         let {
+           kind: oU,
+           data: yU,
+           size: qU,
+           byteOffset: RU,
+           byteStride: DU,
+           normalized: VU
+         } = UU;
+         return {
+           kind: oU,
+           data: yU,
+           offset: RU,
+           stride: DU,
+           components: qU,
+           glType: 5120 + BU.indexOf(yU.constructor),
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L204-L253` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L453-L456) · [Before (L204-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L204-L253)

```diff
-     var sV = PV(40723),
-       YV = PV(40225);
-     var UV = PV(40154),
-       CV = PV(40098),
-       lV = PV(40708),
-       EV = PV(40721),
-       OV = PV(40125),
-       FV = PV(40134),
-       KV = PV(40148);
-     const rV = CV.d.GLSL;
-     class WV {
-       constructor(VV, XV) {
-         this.name = VV, this.RT = XV, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.HJ = {
-           addOnce: VV => {
-             this.disposers.push(VV)
-           }
- ... (34 more removed lines; see GitHub link above)
+ 
+     function SU(UU) {
+       const oU = UU.lastIndexOf("/");
+       return oU < 0 ? UU : UU.substring(oU + 1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L258` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L460-L461) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L258)

```diff
-       return dV.has(VV)
+       const oU = UU.lastIndexOf("/");
+       return oU < 0 ? "" : UU.substring(0, oU + 1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L262` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L465) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L262)

```diff
-       dV.add(VV)
+       return UU.name || `node${UU.index}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L265-L281` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L468-L469) · [Before (L265-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L265-L281)

```diff
-       create: (VV, XV) => ((0, UV.o)(VV, new WV(VV.name, XV)), FV.d.defines()),
-       write: () => {},
-       addFeature: (VV, XV) => {
-         const PV = VV.mirror;
-         XV.feature === EV.h && XV.state.dirLightCount > 0 && (VV.disableLighting = !0, (0, OV.db)(VV)), "BLOXD_LIGHTING" in XV.defines && (0, YV.m)(PV), XV.feature === lV.e && ((0, sV.i)(XV.state, rV), function(VV, XV) {
-           const PV = VV.xJ().QL();
-           setTimeout((() => {
-             PV.atlasArrays(XV.sources).then((PV => {
-               (0, sV.b)(VV, XV, PV.map((VV => ({
-                 atlas: VV,
-                 layers: VV.layers
-               }))), PV[0].layerWidth, rV)
-             })).catch((VV => {
-               console.error("Failed to build the atlas's texture arrays", VV)
-             }))
-           }))
- ... (1 more removed lines; see GitHub link above)
+         rotation: [0, 1, 0, 0],
+         scale: [1, 1, -1]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L283-L289` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L471-L476) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L283-L289)

```diff
-       texture: (VV, XV, PV) => {
-         let {
-           data: tV,
-           sets: pV
-         } = PV;
-         var fV;
-         (iV(VV), tV) && (VV.uvSet = null !== (fV = null === pV || void 0 === pV ? void 0 : pV.coordinatesIndex) && void 0 !== fV ? fV : 0, (0, UV.V)(VV.matrix, null !== pV && void 0 !== pV ? pV : {}))
+       EU = {
+         9728: 12,
+         9729: 2,
+         9984: 9,
+         9985: 11,
+         9986: 10
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L291-L357` → after: `L478-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L478-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L478-L485) · [Before (L291-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L291-L357)

```diff
-       cube: iV,
-       canvas: (VV, XV, PV) => {
-         let {
-           width: tV,
-           height: pV,
-           mipmaps: fV,
-           samplingMode: IV = KV.h.trilinear,
-           hasAlpha: SV = !1,
-           wrap: gV = KV.d.clamp
-         } = PV;
-         const jV = function(VV) {
-             return VV.getContext("2d", {
-               willReadFrequently: !0
-             }), VV
-           }(VV.QL().createCanvas(tV, pV)),
-           ZV = new KV.l("2d", {
- ... (51 more removed lines; see GitHub link above)
+       WU = {
+         9728: 1,
+         9729: 7,
+         9984: 4,
+         9985: 5,
+         9986: 8,
+         9987: 6
+       };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L359-L360` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L487-L490) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L359-L360)

```diff
-     function BV() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
+     function cU(UU) {
+       var oU, yU, qU, RU;
+       const DU = null !== (oU = UU.minFilter) && void 0 !== oU ? oU : 9987;
+       return 9729 === (null !== (yU = UU.magFilter) && void 0 !== yU ? yU : 9729) ? null !== (qU = EU[DU]) && void 0 !== qU ? qU : 3 : null !== (RU = WU[DU]) && void 0 !== RU ? RU : 4
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L363-L380` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L493-L494) · [Before (L363-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L363-L380)

```diff
-       dpV: BV,
-       vgV: (VV, XV) => {
-         const PV = new DV(VV.engine, tV.c.FromArray(XV.clearColor), tV.Color3.FromArray(XV.ambientColor));
-         (0, IV.d)(zV, PV), VV.RT = PV,
-           function(VV, XV) {
-             const PV = Object.assign((0, uV.h)(VV, "camera"), {
-               layerMask: 268435455
-             });
-             VV.model.nodes.setWorldSource(PV.row, VV.model.view.worldMatrix), VV.camera = XV.activeCamera = PV
-           }(VV, PV), (0, pV.l)(VV, ((VV, XV, PV) => (0, fV.g)(VV, XV, PV, SV.d)))
-       },
-       agV: () => {},
-       setBabylonFog: () => {},
-       BgV: BV,
-       qgV: () => {},
-       linesFromArrays: (VV, XV, PV) => (0, fV.g)(VV, XV, PV, gV),
- ... (2 more removed lines; see GitHub link above)
+       33071: 0,
+       33648: 2
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L382-L410` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L496-L499) · [Before (L382-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L382-L410)

```diff
-     var oV = PV(55480),
-       hV = PV(55489),
-       qV = PV(55495);
-     class GV {
-       constructor(VV) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const XV = new Promise((VV => {
-           this.refused = VV
-         }));
-         this.deviceLost = Promise.race([VV, XV]), this.deviceLost.then((() => {
-           this.lost = !0
-         }))
-       }
-       frameDrawn() {
-         this.refusedFrames = 0
-       }
- ... (13 more removed lines; see GitHub link above)
+ 
+     function fU(UU) {
+       var oU;
+       return null !== (oU = iU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== oU ? oU : 1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L416` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L503) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L416)

```diff
-       return Math.max(4, 4 * Math.ceil(VV / 4))
+       return 9728 === UU.minFilter || 9729 === UU.minFilter
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L419-L426` → after: `L506-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L506-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L506-L513) · [Before (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L419-L426)

```diff
-     function MV(VV, XV, PV, tV) {
-       const pV = VV.createBuffer({
-         label: tV,
-         size: RV(XV.byteLength),
-         usage: PV,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(pV.getMappedRange(), 0, XV.byteLength).set(new Uint8Array(XV.buffer, XV.byteOffset, XV.byteLength)), pV.unmap(), pV
+     function oo(UU) {
+       var oU, yU, qU;
+       const RU = Float64Array.from(null !== (oU = UU.scale) && void 0 !== oU ? oU : [1, 1, 1]);
+       return UU.hasCamera && (RU[0] = -1), {
+         translation: Float64Array.from(null !== (yU = UU.translation) && void 0 !== yU ? yU : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (qU = UU.rotation) && void 0 !== qU ? qU : [0, 0, 0, 1]),
+         scale: RU
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L430` → after: `L517-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L517-L523) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L430)

```diff
-       return Math.floor(Math.log2(Math.max(VV, XV))) + 1
+       let {
+         translation: yU,
+         rotation: qU,
+         scale: RU
+       } = UU;
+       const DU = new Float32Array(16);
+       return (0, QU.b)(RU, 0, qU, 0, yU, 0, DU), oU && (0, QU.k)(DU, oU, 0, DU), DU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L432-L478` → after: `L525-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L525-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L525-L541) · [Before (L432-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L432-L478)

```diff
- 
-     function yV(VV, XV, PV, tV, pV, fV) {
-       const IV = VV.createTexture({
-           label: fV,
-           size: {
-             width: PV,
-             height: tV,
-             depthOrArrayLayers: pV
-           },
-           format: "rgba8unorm",
-           mipLevelCount: AV(PV, tV),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         SV = (XV, PV, tV, fV) => {
-           VV.queue.writeTexture({
-             texture: IV,
- ... (31 more removed lines; see GitHub link above)
+     class qo {
+       constructor(UU, oU, yU, qU) {
+         this.model = UU, this.decode = oU, this.fileInfo = yU, this.uniqueRootUrl = qU, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const RU = new Set,
+           DU = (oU, yU) => {
+             const qU = UU.nodes[oU];
+             if (this.parents.has(qU)) throw new HU.n(`/nodes/${oU}: Invalid recursive node hierarchy`);
+             this.parents.set(qU, yU);
+             const VU = null === qU.mesh ? [] : UU.meshes[qU.mesh].primitives,
+               kU = VU.map((UU => {
+                 const oU = VU.length > 1;
+                 return {
+                   name: oU ? `${uU(qU)}_primitive${UU.index}` : uU(qU),
+                   node: qU,
+                   primitive: UU,
+                   part: oU,
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L480-L499` → after: `L543-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L543-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L543-L553) · [Before (L480-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L480-L499)

```diff
-               }
-             }
-             yield {
-               data: PV,
-               width: VV,
-               height: XV
-             }, pV = PV, fV = VV, IV = XV
-           }
-         }(XV, PV, tV, pV)) SV(jV.data, gV++, jV.width, jV.height);
-       return IV
-     }
-     const xV = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
- ... (4 more removed lines; see GitHub link above)
+               }));
+             this.uses.set(qU, kU);
+             const MU = null !== qU.mesh && RU.has(qU.mesh);
+             RU.add(qU.mesh), this.own.set(qU, MU ? [] : kU);
+             for (const UU of qU.children) DU(UU, qU)
+           };
+         for (const VU of UU.rootNodes) DU(VU, null);
+         this.primitives = UU.nodes.flatMap((UU => {
+           var oU;
+           return null !== (oU = this.own.get(UU)) && void 0 !== oU ? oU : []
+         }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L501-L522` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L555-L563) · [Before (L501-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L501-L522)

```diff
-       return VV.length > 80 ? `${VV.slice(0,80)}...` : VV
-     }
-     async function mV(VV) {
-       const XV = await fetch(VV);
-       if (!XV.ok) throw new Error(`${HV(VV)}: ${XV.status} ${XV.statusText}`);
-       return createImageBitmap(await XV.blob(), xV)
-     }
-     async function VX(VV) {
-       const XV = await mV(VV),
-         PV = new OffscreenCanvas(XV.width, XV.height),
-         tV = PV.getContext("2d", {
-           willReadFrequently: !0
-         });
-       if (!tV) throw new Error("No 2D context to decode an image");
-       tV.drawImage(XV, 0, 0);
-       const {
- ... (6 more removed lines; see GitHub link above)
+       decodeGeometries() {
+         const UU = new Map;
+         return Promise.all(this.primitives.map((async oU => {
+           const {
+             primitive: yU
+           } = oU, qU = yU.draco;
+           let RU = qU ? UU.get(qU.bufferView.index) : Promise.resolve(IU(yU));
+           RU || (RU = zU(yU, this.decode).then((UU => jU(yU, UU))), UU.set(qU.bufferView.index, RU)), oU.geometry = await RU
+         })))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L524-L547` → after: `L565-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L565-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L565-L598) · [Before (L524-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L524-L547)

```diff
-     }
- 
-     function XX(VV, XV) {
-       return (0, JV.e)(VV, XV.urls, (async () => {
-         const PV = await Promise.all(XV.urls.map((async (VV, PV) => {
-             var tV, pV, fV, IV, SV;
-             return null !== (IV = null !== (pV = null === (fV = XV.pixels) || void 0 === fV ? void 0 : fV[PV]) && void 0 !== pV ? pV : null, SV = XV.layerWidth, tV = null !== IV && void 0 !== IV && IV.byteLength && SV && IV.byteLength % (SV * SV * 4) === 0 ? {
-               pixels: IV,
-               layerWidth: SV,
-               layers: IV.byteLength / (SV * SV * 4)
-             } : null) && void 0 !== tV ? tV : await async function(VV) {
-               const {
-                 pixels: XV,
-                 width: PV
-               } = await VX(VV);
-               return {
- ... (8 more removed lines; see GitHub link above)
+       parentOf(UU) {
+         var oU;
+         return null !== (oU = this.parents.get(UU)) && void 0 !== oU ? oU : null
+       }
+       meshesUnder(UU) {
+         const oU = this.model.nodes.filter((UU => this.uses.has(UU)));
+         for (const qU of oU) {
+           const oU = this.uses.get(qU),
+             yU = oU.find((oU => oU.name === UU));
+           if (yU) return 1 === oU.length ? this.subtree(qU) : this.own.get(qU).includes(yU) ? [yU] : []
+         }
+         const yU = oU.find((oU => 1 !== this.uses.get(oU).length && uU(oU) === UU));
+         return yU ? this.subtree(yU) : null
+       }
+       subtree(UU) {
+         return [...this.own.get(UU), ...UU.children.flatMap((UU => this.subtree(this.model.nodes[UU])))]
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L549-L550` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L600) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L549-L550)

```diff
-             pixels: fV,
-             layers: IV
+             name: qU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L552-L555` → after: `L602-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L602-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L602-L649) · [Before (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L552-L555)

```diff
-           return {
-             texture: yV(VV, fV, tV, tV, IV, `atlas-${pV}-${HV(XV.urls[0])}`),
-             layerWidth: tV,
-             layers: IV
+           return `data:${UU}${qU}#image${yU}`
+         }(this.uniqueRootUrl, this.fileInfo, UU)
+       }
+       textureDesc(UU, oU) {
+         var yU;
+         let {
+           texture: qU,
+           transform: RU
+         } = UU;
+         const {
+           sampler: DU,
+           image: VU
+         } = this.model.textures[qU], {
+           bufferView: kU,
+           mimeType: MU,
+           name: ZU
+ ... (32 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L557-L594` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L651-L652) · [Before (L557-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L557-L594)

```diff
-         }))
-       }))
-     }
-     const PX = new Map([
-         [0, "zero"],
-         [1, "one"],
-         [768, "src"],
-         [769, "one-minus-src"],
-         [770, "src-alpha"],
-         [771, "one-minus-src-alpha"],
-         [772, "dst-alpha"],
-         [773, "one-minus-dst-alpha"],
-         [774, "dst"],
-         [775, "one-minus-dst"],
-         [776, "src-alpha-saturated"]
-       ]),
- ... (22 more removed lines; see GitHub link above)
+         }
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L596-L604` → after: `L654-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L654-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L654-L694) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L596-L604)

```diff
- 
-     function fX(VV) {
-       const XV = tX.get(VV);
-       if (!XV) return null;
-       const [PV, tV, pV] = XV;
-       return {
-         srcFactor: PX.get(PV),
-         dstFactor: PX.get(tV),
-         operation: pV
+     async function Ro(UU, oU, yU, qU, RU, DU) {
+       let VU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const kU = function(UU, oU, yU) {
+           return "string" !== typeof oU ? {
+             url: "",
+             rootUrl: UU,
+             name: yU()
+           } : oU ? oU.startsWith("data:") ? {
+             url: oU,
+             rootUrl: UU,
+             name: ""
+           } : UU ? {
+             url: UU + oU,
+             rootUrl: UU,
+             name: oU
+           } : {
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L607` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L697-L699) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L607)

```diff
-     let IX = null;
+     var Do = yU(40389),
+       Vo = yU(40242),
+       ko = yU(40810);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L610` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L702-L707) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L610)

```diff
-       IX = VV
+       if (null === UU || void 0 === UU || !UU.min || !UU.max) return null;
+       const [oU, yU, qU] = UU.min, [RU, DU, VU] = UU.max, {
+         BoundingInfo: kU,
+         cp: MU
+       } = (0, Do.c)();
+       return new kU(new MU(oU, yU, qU), new MU(RU, DU, VU))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L615-L621` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L711) · [Before (L615-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L615-L621)

```diff
-       return gX.has(VV)
-     }
- 
-     function ZX(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var fV;
-       jX(VV) || (null === (fV = IX) || void 0 === fV || fV(XV, PV, tV, pV))
+       (0, Vo.d)(UU) || (UU.geometry && UU.geometry.useBoundingInfoFromGeometry ? UU._updateBoundingInfo() : UU.refreshBoundingInfo(!0, !0))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L624-L657` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L714-L715) · [Before (L624-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L624-L657)

```diff
-       constructor(VV) {
-         this.resources = VV, this.matrixKey = {
-           yc: 0
-         }, this.attributesKey = {
-           yc: 0
-         }, this.inputs = Object.create(null);
-         for (let XV = 0; XV < 4; XV++) this.inputs[`world${XV}`] = new LX(this.matrixKey, 16 * XV, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
-       }
-       bind(VV, XV) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, VV, !0), XV && this.resources.vertexBufferCreated(this.attributesKey, XV, !0)
-       }
-     }
-     class bX extends cX {
- ... (18 more removed lines; see GitHub link above)
+       constructor(UU, oU) {
+         this.kC = UU, this.decode = oU, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L659-L660` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L717-L719) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L659-L660)

```diff
-       attach(VV, XV) {
-         this.matrices = VV, this.attributes = XV, this.bind(VV, XV), this.mirror(VV, VV.length, VV.length / 16)
+       viewBytes(UU) {
+         let oU = this.viewData.get(UU.index);
+         return oU || (oU = this.bufferData.then((() => UU.bytes)), this.viewData.set(UU.index, oU)), oU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L662-L663` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L721-L723) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L662-L663)

```diff
-       rebind() {
-         this.bind(this.matrices, this.attributes)
+       viewBuffer(UU) {
+         let oU = this.viewBuffers.get(UU.index);
+         return oU || (oU = this.viewBytes(UU).then((UU => new((0, Do.c)().ZT)(this.kC.Ep(), UU, !1))), this.viewBuffers.set(UU.index, oU)), oU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L665-L666` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L725-L735) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L665-L666)

```diff
-       NXV(VV) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, VV ? 64 * VV : void 0)
+       vertexBuffer(UU, oU) {
+         const {
+           kind: yU,
+           data: qU
+         } = oU, RU = `${UU.index}:${yU}`;
+         let DU = this.vertexBuffers.get(RU);
+         if (!DU) {
+           const VU = UU.bufferView;
+           DU = VU ? this.viewBuffer(VU).then((UU => this.layoutVertexBuffer(UU, oU))) : Promise.resolve(qU).then((UU => new((0, Do.c)().VertexBuffer)(this.kC.Ep(), UU, yU, !1))), this.vertexBuffers.set(RU, DU)
+         }
+         return DU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L668-L847` → after: `L737-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L737-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L737-L744) · [Before (L668-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L668-L847)

```diff
-       RXV() {
-         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
-       }
-       matrixRows(VV, XV) {
-         this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * VV, 16 * XV)
-       }
-       attributeRows(VV, XV) {
-         this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, VV * this.rowStride, XV * this.rowStride)
-       }
-       release() {
-         super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
-       }
-       mirror(VV, XV, PV) {
-         const tV = this.mesh._thinInstanceDataStorage;
-         tV.matrixData = VV, tV.matrixBufferSize = XV, tV.worldMatrices = null, tV.instancesCount = PV
-       }
- ... (164 more removed lines; see GitHub link above)
+       layoutVertexBuffer(UU, oU) {
+         let {
+           kind: yU,
+           offset: qU,
+           stride: RU,
+           components: DU,
+           glType: VU,
+           isNormalized: kU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L849-L864` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L746-L752) · [Before (L849-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L849-L864)

```diff
-         pV = VV.createRenderPipeline({
-           label: `placeholder ${tV}`,
-           layout: VV.createPipelineLayout({
-             bindGroupLayouts: []
-           }),
-           vertex: {
-             module: IV,
-             entryPoint: "v"
-           },
-           fragment: {
-             module: IV,
-             entryPoint: "f",
-             targets: [{
-               format: null !== (fV = XV._colorFormat) && void 0 !== fV ? fV : "bgra8unorm",
-               writeMask: 0
-             }]
+         const MU = this.kC.Ep();
+         return new((0, Do.c)().VertexBuffer)(MU, UU, yU, !1, void 0, RU, void 0, qU, DU, VU, kU, !0, void 0, !0)
+       }
+       load(UU, oU, yU) {
+         const qU = (0, Vo.d)(yU),
+           RU = UU => {
+             qU || (yU._delayInfo = yU._delayInfo || [], -1 === yU._delayInfo.indexOf(UU) && yU._delayInfo.push(UU))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L866-L872` → after: `L754-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L754-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L754-L790) · [Before (L866-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L866-L872)

```diff
-           depthStencil: XV._depthStencilFormat ? {
-             format: XV._depthStencilFormat,
-             depthCompare: "always",
-             depthWriteEnabled: !1
-           } : void 0,
-           multisample: {
-             count: XV._sampleCount
+           DU = oU.draco;
+         if (DU) {
+           for (const UU in DU.attributeIds) RU(UU);
+           let VU = this.dracoGeometry.get(DU.bufferView.index);
+           return VU || (VU = this.viewBytes(DU.bufferView).then((async () => {
+             let RU;
+             try {
+               RU = await zU(oU, this.decode)
+             } catch (MU) {
+               throw new HU.n(`${UU}: ${MU instanceof Error?MU.message:String(MU)}`)
+             }
+             const DU = jU(oU, RU);
+             if (qU) return DU;
+             const VU = Mo(oU.position),
+               kU = new((0, Do.c)().MirroredGeometry)(yU.name, this.kC);
+             VU && (kU._boundingInfo = VU, kU.useBoundingInfoFromGeometry = !0), DU.indexData && kU.setIndices(DU.indexData);
+ ... (21 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L874-L961` → after: `L792-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L792-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L792-L794) · [Before (L874-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L874-L961)

```diff
-         }), PV.pipelines.set(tV, pV)
-       }
-       return pV
-     }
- 
-     function WX(VV, XV, PV) {
-       const tV = XV.eye,
-         pV = XV.viewMatrix;
-       VV[0] = tV[0] + pV[2] * PV, VV[1] = tV[1] + pV[6] * PV, VV[2] = tV[2] + pV[10] * PV
-     }
-     var dX = PV(40849),
-       aX = PV(55385),
-       iX = PV(40112),
-       zX = PV(39081),
-       uX = PV(41729);
-     const vX = Math.PI,
- ... (72 more removed lines; see GitHub link above)
+           MU.setVerticesBuffer(UU, kU.vertexCount)
+         })));
+         return (0, ko.d)(oU) && (yU.hasVertexAlpha = !0), Promise.all(VU).then((() => (MU.link(kU), MU)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L964-L989` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L797-L803) · [Before (L964-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L964-L989)

```diff
-     const xX = [128, 64],
-       HX = {
-         texture: "earthSkyLut",
-         sampler: "earthSkyLutSampler"
-       };
- 
-     function mX(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !tV;
-       const fV = VV => MX(VV, tV),
-         {
-           position: IV,
-           exposure: SV,
-           turbidity: gV,
-           rayleigh: jV,
-           zenithOffset: ZV,
- ... (10 more removed lines; see GitHub link above)
+     var To, ho = yU(40183),
+       Po = yU(39972),
+       po = yU(40824),
+       mo = yU(40077),
+       Co = yU(40157),
+       wo = yU(2794),
+       Ko = yU(40120);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L992` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L806-L809) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L992)

```diff
-       return `fn ${VV}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${XV}.y;\n\tlet fogEnd = ${XV}.z;\n\tlet fogDensity = ${XV}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${XV}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+       UU.metadata = UU.metadata || {};
+       const yU = UU._internalMetadata = UU._internalMetadata || {},
+         qU = yU.yE = yU.yE || {};
+       (qU.pointers = qU.pointers || []).push(oU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1024-L1053` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L813-L815) · [Before (L1024-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1024-L1053)

```diff
-       const PV = new Map;
-       let tV = 0;
-       const pV = [],
-         fV = [],
-         IV = [];
-       for (const jV of XV) {
-         var SV, gV;
-         const XV = null !== (SV = jV.type.trim().split(/\s+/).pop()) && void 0 !== SV ? SV : jV.type,
-           ZV = PP.get(XV);
-         if (!ZV) throw new Error(`Lite: no uniform layout for ${jV.name}: ${jV.type}`);
-         const cV = null !== (gV = jV.arraySize) && void 0 !== gV ? gV : 0,
-           bV = cV ? 4 : ZV.align;
-         tV = Math.ceil(tV / bV) * bV;
-         const kV = cV ? 4 * Math.ceil(ZV.floats / 4) : ZV.floats;
-         if (PV.set(jV.name, {
-             offset: tV,
- ... (14 more removed lines; see GitHub link above)
+       if (oU && Object.keys(oU).length > 0) {
+         const yU = UU.metadata = UU.metadata || {};
+         (yU.yE = yU.yE || {}).extras = oU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1153-L1167` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L820) · [Before (L1153-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1153-L1167)

```diff
-       const PV = `${zX.j}.lit != 0u`,
-         tV = {
-           ...XV,
-           luminance: `${VV}.exposure`,
-           turbidity: `${VV}.turbidity`,
-           rayleigh: `${VV}.rayleigh`,
-           yCameraOffset: `${VV}.zenithOffset.y`,
-           fogColour: `${VV}.fogColour`,
-           sunOpacity: `${VV}.sunOpacity`,
-           moonOpacity: `${VV}.moonOpacity`,
-           starOpacity: `${VV}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${VV}.skyLightColour, ${PV})`,
-           ambientLightColour: `select(vec3f(1.0), ${VV}.ambientLightColour, ${PV})`
-         };
-       return `BloxdSkyIn(${LP.map((VV=>tV[VV])).join(", ")})`
+       oU.position = UU.translation ? Po.cp.FromArray(UU.translation) : Po.cp.Zero(), oU.rotationQuaternion = UU.rotation ? Po.Quaternion.FromArray(UU.rotation) : Po.Quaternion.Identity(), oU.AT = UU.scale ? Po.cp.FromArray(UU.scale) : Po.cp.One()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1169-L1178` → after: `L822-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L822-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L822-L833) · [Before (L1169-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1169-L1178)

```diff
- 
-     function wP(VV, XV, PV) {
-       const tV = function(VV, XV) {
-           return {
-             position: `${VV}.position`,
-             exposure: `${VV}.luminance`,
-             turbidity: `${VV}.turbidity`,
-             rayleigh: `${VV}.rayleigh`,
-             zenithOffset: `vec3f(${XV}.zenithOffset.x, ${VV}.yCameraOffset, ${XV}.zenithOffset.z)`,
-             tint: `${VV}.tint`
+     class ro {
+       constructor(UU, oU) {
+         if (this.kC = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, oU) {
+           const oU = UU.Ep(),
+             yU = UU.fW.add((() => {
+               this.dispose()
+             })),
+             qU = oU.Xp.add((() => {
+               for (const UU of [...this.geometries, ...this.meshes, ...this.textures]) UU._rebuild()
+             }));
+           this.release = () => {
+             UU.fW.remove(yU), oU.Xp.remove(qU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1228-L1247` → after: `L836-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L836-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L836-L847) · [Before (L1228-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1228-L1247)

```diff
-         const XV = VV[1],
-           jV = VV[2].trim();
-         if ("ifdef" === XV || "ifndef" === XV || "if" === XV) {
-           const VV = fV(),
-             tV = "if" === XV ? EP(jV, PV) : PV.has(jV) === ("ifdef" === XV);
-           pV.push({
-             active: VV && tV,
-             parentActive: VV,
-             taken: tV
-           })
-         } else if ("elif" === XV || "else" === XV) {
-           const VV = pV[pV.length - 1];
-           if (!VV) throw new Error(`#${XV} without #if`);
-           const tV = !VV.taken && ("else" === XV || EP(jV, PV));
-           VV.active = VV.parentActive && tV, VV.taken = VV.taken || tV
-         } else if ("endif" === XV) {
- ... (4 more removed lines; see GitHub link above)
+       }
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
+       }
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const UU of this.meshes) this.kC.vVU(UU);
+           for (const UU of this.materials) this.kC.addMaterial(UU);
+           for (const UU of this.geometries) this.kC.addGeometry(UU);
+           for (const UU of this.transformNodes) this.kC.addTransformNode(UU);
+           for (const UU of this.textures) this.kC.addTexture(UU)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1250-L1404` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L850-L856) · [Before (L1250-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1250-L1404)

```diff
-       if (pV.length) throw new Error("Unterminated #if");
-       return tV.join("\n")
-     }
- 
-     function lP(VV, XV, PV) {
-       return VV.replace(XV, (VV => {
-         const XV = PV.get(VV);
-         return "string" === typeof XV ? XV : VV
-       }))
-     }
- 
-     function EP(VV, XV) {
-       var PV;
-       const tV = null !== (PV = VV.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== PV ? PV : [];
-       let pV = 0;
-       const fV = () => tV[pV],
- ... (139 more removed lines; see GitHub link above)
+       dispose() {
+         var UU;
+         for (const oU of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const UU of oU.slice()) UU.dispose();
+           oU.length = 0
+         }
+         null === (UU = this.release) || void 0 === UU || UU.call(this), this.release = null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1408-L1409` → after: `L860-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L860-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L860-L872) · [Before (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1408-L1409)

```diff
-       constructor() {
-         this.words = new Uint32Array(Zt), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt  … [truncated]
+       constructor(UU, oU, yU, qU, RU, DU, VU) {
+         this.asset = UU, this.kC = oU, this.tree = yU, this.geometryData = RU, this.materials = DU, this.lite = VU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = qU ? yU : null
+       }
+       create(UU) {
+         if (this.lite) return UU();
+         const oU = this.kC;
+         oU._blockEntityCollection = !!this.container;
+         try {
+           const oU = UU();
+           return this.container && (oU._parentContainer = this.container), oU
+         } finally {
+           oU._blockEntityCollection = !1
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1411-L1417` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L874-L875) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1411-L1417)

```diff
-       sc(VV, XV) {
-         this.parts = 0, this.refs = 0, this.view = VV, this.viewAt = XV;
-         const PV = VV[XV + 1] * VV[XV + 6] - VV[XV + 2] * VV[XV + 5],
-           tV = VV[XV + 2] * VV[XV + 4] - VV[XV] * VV[XV + 6],
-           pV = VV[XV] * VV[XV + 5] - VV[XV + 1] * VV[XV + 4],
-           fV = Math.hypot(PV, tV, pV) || 1;
-         this.light[0] = PV / fV, this.light[1] = tV / fV, this.light[2] = pV / fV
+       node(UU, oU) {
+         return this.create((() => this.lite ? oU ? (0, po.f)(this.lite, UU) : (0, po.o)(this.lite, UU) : oU ? new((0, Do.c)().Mesh)(UU, this.kC) : new((0, Do.c)().TransformNode)(UU, this.kC)))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1419-L1454` → after: `L877-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L877-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L877-L889) · [Before (L1419-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1419-L1454)

```diff
-       add(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this.parts >= It || ! function(VV, XV, PV) {
-             const tV = VV[XV],
-               pV = VV[XV + 1],
-               fV = VV[XV + 2],
-               IV = VV[XV + 3],
-               SV = VV[XV + 4],
-               gV = VV[XV + 5],
-               jV = VV[XV + 6],
-               ZV = VV[XV + 7],
-               cV = VV[XV + 8],
-               bV = VV[XV + 9],
-               kV = VV[XV + 10],
-               LV = VV[XV + 11],
-               TV = VV[XV + 12],
- ... (20 more removed lines; see GitHub link above)
+       async load() {
+         var UU;
+         this.asset.model.json.nodes && this.createRoot();
+         const oU = this.lite ? null : this.kC,
+           yU = null !== (UU = null === oU || void 0 === oU ? void 0 : oU.blockMaterialDirtyMechanism) && void 0 !== UU && UU;
+         let qU;
+         oU && (oU.blockMaterialDirtyMechanism = !0);
+         try {
+           qU = this.loadScene()
+         } finally {
+           null === oU || void 0 === oU || oU._forceBlockMaterialDirtyMechanism(yU)
+         }
+         await qU;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1456-L1474` → after: `L891-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L891-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L891-L903) · [Before (L1456-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1456-L1474)

```diff
-           view: tV,
-           viewAt: pV
-         } = this, fV = PV;
-         let IV = 1 / 0,
-           SV = 1 / 0,
-           gV = -1 / 0,
-           jV = -1 / 0,
-           ZV = -1 / 0;
-         const [cV, bV, kV] = this.light;
-         for (let UV = 0; UV < 8; UV++) {
-           const PV = 1 & UV ? VV.hi[0] : VV.lo[0],
-             LV = 2 & UV ? VV.hi[1] : VV.lo[1],
-             TV = 4 & UV ? VV.hi[2] : VV.lo[2],
-             wV = PV * XV[fV] + LV * XV[fV + 4] + TV * XV[fV + 8] + XV[fV + 12],
-             nV = PV * XV[fV + 1] + LV * XV[fV + 5] + TV * XV[fV + 9] + XV[fV + 13],
-             eV = PV * XV[fV + 2] + LV * XV[fV + 6] + TV * XV[fV + 10] + XV[fV + 14],
- ... (3 more removed lines; see GitHub link above)
+           root: RU,
+           tree: DU
+         } = this;
+         RU && (RU.KJ(!0), DU.meshes.push(RU), DU.rootNodes.push(RU));
+         for (const kU of this.asset.model.nodes) {
+           const UU = this.nodeObjects.get(kU.index);
+           UU && ["TransformNode", "LiteNode"].includes(UU.getClassName()) && DU.transformNodes.push(UU);
+           for (const oU of null !== (VU = this.nodePrimitives.get(kU.index)) && void 0 !== VU ? VU : []) {
+             var VU;
+             DU.meshes.push(oU);
+             const UU = oU.geometry;
+             UU && !DU.geometries.includes(UU) && DU.geometries.push(UU)
+           }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1490-L1491` → after: `L906-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L906-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L906-L994) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1490-L1491)

```diff
-       finish() {
-         const VV = ft,
+       createRoot() {
+         const UU = this.node("__root__", !0);
+         this.root = UU, UU.KJ(!1), this.kC.useRightHandedSystem || so(XU, UU)
+       }
+       loadScene() {
+         const UU = [];
+         for (const oU of this.asset.model.rootNodes) UU.push(this.loadNode(this.asset.model.nodes[oU], (UU => {
+           UU.parent = this.root
+         })));
+         return UU.push(Promise.resolve()), Promise.all(UU).then((() => {}))
+       }
+       loadNode(UU, oU) {
+         const yU = `/nodes/${UU.index}`,
+           qU = [],
+           RU = RU => {
+             if (Fo(RU, yU), so(UU, RU), UU.hasCamera && !this.kC.useRightHandedSystem) {
+ ... (73 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1493-L1525` → after: `L996-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L996-L1019) · [Before (L1493-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1493-L1525)

```diff
-             counts: XV,
-             rects: PV,
-             words: tV
-           } = this;
-         XV.fill(0);
-         let pV = 0,
-           fV = 0;
-         for (; fV < this.parts; fV++) {
-           const tV = 4 * fV,
-             IV = (PV[tV + 2] - PV[tV] + 1) * (PV[tV + 3] - PV[tV + 1] + 1);
-           if (pV + IV > 65536) break;
-           pV += IV;
-           for (let pV = PV[tV + 1]; pV <= PV[tV + 3]; pV++)
-             for (let fV = PV[tV]; fV <= PV[tV + 2]; fV++) XV[pV * VV + fV]++
-         }
-         let IV = 0;
- ... (17 more removed lines; see GitHub link above)
+             style: qU,
+             unlit: RU
+           } = this.materials;
+         let DU;
+         const VU = this.create((() => {
+           const VU = (0, Ko.b)({
+             name: yU,
+             kC: this.kC,
+             sets: {
+               ...(0, ko.c)(this.asset, UU, qU, RU),
+               fillMode: oU
+             },
+             unrendered: !0
+           });
+           return DU = VU.model, VU.mirror
+         }));
+ ... (8 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1528-L1577` → after: `L1023-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1023-L1025) · [Before (L1528-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1528-L1577)

```diff
-         this.refs = pV
-       }
-     }
- 
-     function wt(VV) {
-       return Math.min(127, Math.max(0, Math.floor((.5 * VV + .5) * ft)))
-     }
- 
-     function nt(VV, XV, PV, tV, pV) {
-       for (let fV = 0; fV < 4; fV++)
-         for (let IV = 0; IV < 4; IV++) pV[4 * fV + IV] = VV[XV + 4 * fV] * PV[tV + IV] + VV[XV + 4 * fV + 1] * PV[tV + 4 + IV] + VV[XV + 4 * fV + 2] * PV[tV + 8 + IV] + VV[XV + 4 * fV + 3] * PV[tV + 12 + IV]
-     }
- 
-     function et(VV, XV, PV, tV, pV) {
-       const fV = VV[0] - XV,
-         IV = VV[1] - PV,
- ... (34 more removed lines; see GitHub link above)
+         return this.tree.materials.push(VU), {
+           material: VU,
+           promise: kU
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1608-L1652` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1031) · [Before (L1608-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1608-L1652)

```diff
-       const VV = lt;
-       return `${Ut(VV)}${Ct(VV,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${Yt.c}>,\n}\n@group(${VV.group}) @binding(${VV.work}) var<uniform> bloxd … [truncated]
-     }
-     const Ot = 2;
-     const Ft = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
- 
-     function Kt(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const tV = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${XV.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         pV = "trace" === PV || "lit" === PV,
-         fV = "maskEdge" === PV ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         IV = pV ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${XV.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         SV = VV.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${pV?function(){const[VV,XV,PV]=Yt.r;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         gV = VV.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${XV.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${XV.renderOffset} … [truncated]
-       return `${tV}${SV}${gV}`
-     }
- ... (29 more removed lines; see GitHub link above)
+       ho.e.dracoDecodes = sU.decodes, ho.e.dracoWorkersStarted = sU.workersStarted, ho.e.dracoMostWorkers = sU.mostWorkers
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1654-L1675` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1033-L1044) · [Before (L1654-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1654-L1675)

```diff
-     const ot = {
-       group: zX.g,
-       ...zX.v
-     };
- 
-     function ht(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       if (!Bt(VV)) return "";
-       if (XV) {
-         const XV = ot,
-           pV = "trace" === PV || "lit" === PV;
-         let fV = "";
-         VV.sunShadow && (fV = pV ? `${Ct(XV,!0,"lit"===PV)}${tV=XV,`@group(${tV.group}) @binding(${tV.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${tV.group}) @binding(${tV.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const tV = `@group(${VV}) @binding(${XV}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return PV ? `${tV}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Ft}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(XV.group, zX.z, "maskEdge" === PV));
- ... (6 more removed lines; see GitHub link above)
+     async function Jo(UU, oU, yU, RU, DU) {
+       try {
+         return await async function(UU, oU, yU, RU, DU, VU) {
+           var kU;
+           let MU;
+           const ZU = null === (kU = (0, wo.g)()) || void 0 === kU ? void 0 : kU.bT,
+             nU = null !== ZU && void 0 !== ZU && ZU.wm && oU === ZU.iW() ? ZU : null,
+             TU = DU && !nU;
+           return await Ro(UU, oU, yU, RU, qU.c, (UU => (MU = new ro(oU, TU), new ao(UU, oU, MU, TU, new no(oU, RU), VU, nU).load())), !DU), MU
+         }(UU, oU, yU, YU, RU, DU)
+       } finally {
+         Oo()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1701-L1703` → after: `L1047-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1047-L1052) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1701-L1703)

```diff
- 
-     function At(VV) {
-       return void 0 !== VV.uv
+     async function Go(UU, oU, yU, RU) {
+       try {
+         return await Ro(UU, oU, yU, YU, qU.c, (UU => RU(UU, new no(oU, YU))))
+       } finally {
+         Oo()
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1705-L1740` → after: `L1054-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1054-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1054-L1075) · [Before (L1705-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1705-L1740)

```diff
- 
-     function yt(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const PV = function(VV) {
-         if (!VV) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (At(VV)) return function(VV) {
-           const {
-             texture: XV,
-             cells: PV,
-             layers: tV
-           } = VV, pV = `textureDimensions(${XV}, bloxdSpLevel)`, fV = PV ? `max(vec2u(vec2f(${pV}) / ${PV}), vec2u(1u))` : pV, IV = PV ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${fV};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let SV;
-           if (PV)
-             if (1 === tV.length) SV = `\treturn bloxdSpOwnTexel(${tV[0]}, bloxdSpUv, bloxdSpLevel);\n`;
-             else {
-               const VV = tV.length - 1;
- ... (20 more removed lines; see GitHub link above)
+     To = kU, wU || (wU = {
+       scriptUrl: new URL(To.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(To.wasmBinaryUrl, location.href).href
+     })
+   },
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L1742-L1777` → after: `L1077-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1077-L1079) · [Before (L1742-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L1742-L1777)

```diff
-         u) {
-         \
-         n$ {
-           pV(IV, "\t\t")
-         }\
-         t
-       }\
-       n`;return`
-       fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
-         \
-         n\ tlet bloxdSpR = $ {
-           PV
-         };\
-         n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
-         n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
-         n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
- ... (20 more removed lines; see GitHub link above)
+       } catch (ZU) {
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L3075-L3546` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1083-L1084) · [Before (L3075-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L3075-L3546)

```diff
-   QI = new WeakMap,
-   oI = new Float64Array(16);
- 
- function hI(VV, XV, PV) {
-   var tV;
-   const pV = PV.worldMatrix;
-   VV.updateFloat3("viewFrom", pV[12], pV[13], pV[14]), VV.updateFloatsFrom("zenithOffset", XV.cameraOffset, 0, 3), VV.updateFloatsFrom("up", XV.up, 0, 3), XV.luminance > 0 && QI.set(XV, XV.luminance);
-   const fV = null !== (tV = QI.get(XV)) && void 0 !== tV ? tV : 0;
-   var IV;
-   VV.updateFloat("exposure", fV), VV.updateFloat("exposureScale", fV > 0 ? (IV = fV, Math.log2(2 / Math.pow(IV, 4))) : 0), VV.updateFloat("turbidity", XV.turbidity), VV.updateFloat("rayleigh", XV.rayleigh), VV.updateFloat("mieStrength", XV.mieCoefficient), VV.updateFloat("mieFocu … [truncated]
-   const SV = XV.sunPosition;
-   if (zI.set(SV[0], SV[1], SV[2]), !XV.useSunPosition) {
-     const VV = Math.PI * (XV.inclination - .5),
-       PV = 2 * Math.PI * (XV.azimuth - .5);
-     zI.set(XV.distance * Math.cos(PV) * Math.cos(VV), XV.distance * Math.sin(-VV), XV.distance * Math.sin(PV) * Math.cos(VV)), iI.Quaternion.FromUnitVectorsToRef(iI.hL.UpReadOnly, uI.set(XV.up[0], XV.up[1], XV.up[2]), vI), zI.rotateByQuaternionToRef(vI, zI)
-   }
- ... (456 more removed lines; see GitHub link above)
+   55966: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L3548-L10272` → after: `L1086-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/261.js#L1086-L1087) · [Before (L3548-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/261.js#L3548-L10272)

```diff
-   CS = new WeakMap;
- 
- function lS(VV) {
-   let XV = CS.get(VV);
-   if (!XV) {
-     const PV = zX.q,
-       tV = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
-       pV = VV.createTexture({
-         label: "shader-pack-noise",
-         size: [PV, PV],
-         format: "rgba8unorm",
-         usage: tV
-       });
-     VV.queue.writeTexture({
-       texture: pV
-     }, (0, zX.M)(), {
- ... (6709 more removed lines; see GitHub link above)
+   55961: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L16)

```diff
-   39119: (VV, XV, PV) => {
-     function tV(VV) {
-       return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
-     }
-     PV.d(XV, {
-       b: () => pV,
-       f: () => gV,
-       i: () => ZV,
-       j: () => SV,
-       k: () => IV,
-       n: () => jV,
-       q: () => tV,
-       s: () => fV
+   55975: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L18-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L9) · [Before (L18-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/262.js#L18-L79)

```diff
-     const pV = "https://discord.gg/playbloxd";
- 
-     function fV(VV, XV) {
-       return "download" === VV ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${VV}Title`,
-         help: `wasmUnsupported:${VV}Help${XV?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L82-L90` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/262.js#L12) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/262.js#L82-L90)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       return RU()('/*! For license information please see rnibpp.procGen.worker.1084d772.worker.js.LICENSE.txt */\n(()=>{var UU={62:UU=>{const oU="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,yU=()=>oU.now(),qU=UU=>UU===1/0||(UU= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L92-L103` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/262.js#L14-L35) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/262.js#L92-L103)

```diff
- 
-     function ZV(VV, XV, PV) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: PV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: VV.reason
-         },
-         discordLink: null === VV.name,
-         confirm: XV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+   },
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+           }
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   39133: (VV, XV, PV) => {
+   55984: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L6)

```diff
-       CreateCustomLobby: () => WV
+       default: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L9) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L8-L34)

```diff
-     PV(39139);
-     var tV = PV(5944),
-       pV = PV(70),
-       fV = PV(1982),
-       IV = PV(1250),
-       SV = PV.n(IV),
-       gV = PV(4935),
-       jV = PV(1272),
-       ZV = PV(1351),
-       cV = PV(5901),
-       bV = PV(1736),
-       kV = PV(39146),
-       LV = PV(1338),
-       TV = PV(1579),
-       wV = PV(1799),
-       nV = PV(24),
- ... (11 more removed lines; see GitHub link above)
+     var qU = yU(38577),
+       RU = yU.n(qU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L36-L503` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L11-L12) · [Before (L36-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L36-L503)

```diff
-     function WV(VV) {
-       var XV, PV, IV, WV;
-       let {
-         gameNameWithVariation: dV,
-         close: aV,
-         initialDefaultGamemode: iV
-       } = VV;
-       const {
-         t: zV
-       } = (0, LV.F)(), uV = (0, wV.useNavigatePreserveSearch)(), [vV, DV] = (0, pV.useState)("Enter"), [BV, QV] = (0, pV.useState)(""), oV = pV.useRef(null), hV = null === (XV = UV.d[dV]) || void 0 === XV ? void 0 : XV.showWorldsInsteadOfCustomLobbies, qV = hV ? 1 : null === (PV  … [truncated]
-       iV || (iV = "classic_creative" === dV || "classic_creativeFlat" === dV ? "creative" : "classic" === dV ? "peaceful" : "survival");
-       const NV = {
-         baseOptions: {
-           gameNameWithVariation: hV ? "classic" : dV,
-           name: "",
-           visibility: "unlisted"
- ... (452 more removed lines; see GitHub link above)
+     function DU() {
+       return RU()('(()=>{var UU={12:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_bg.3267ee614e06ae0f5025.wasm"},16:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_textures_bg.906ea12cde56c6a40882.wasm"},8:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/zstdDecodeWorker. … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L506-L592` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L15-L24) · [Before (L506-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L506-L592)

```diff
-   39146: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => ZV,
-       c: () => bV
-     });
-     var tV = PV(70),
-       pV = PV(1634),
-       fV = PV(1338),
-       IV = PV(1593),
-       SV = PV(5320),
-       gV = PV(6362),
-       jV = PV(1452);
- 
-     function ZV(VV) {
-       let {
-         loading: XV,
- ... (71 more removed lines; see GitHub link above)
+   38577: UU => {
+     UU.exports = function(UU, oU, yU, qU) {
+       var RU = self || window;
+       try {
+         try {
+           var DU;
+           try {
+             DU = new RU.Blob([UU])
+           } catch (ZU) {
+             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L594-L702` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L26-L36) · [Before (L594-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L594-L702)

```diff
-         })]
-       })
-     }
- 
-     function bV(VV) {
-       let {
-         ownedSchematics: XV,
-         currentWorldSchematicId: PV,
-         onClose: tV
-       } = VV;
-       pV.NotificationProvider.showCustomPopup({
-         body: VV => (0, jV.jsx)(cV, {
-           ownedSchematics: XV,
-           currentWorldSchematicId: PV,
-           onClose: VV
-         }),
- ... (93 more removed lines; see GitHub link above)
+           var VU = RU.URL || RU.webkitURL,
+             kU = VU.createObjectURL(DU),
+             MU = new RU[oU](kU, yU);
+           return VU.revokeObjectURL(kU), MU
+         } catch (ZU) {
+           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
+         }
+       } catch (ZU) {
+         if (!qU) throw Error("Inline worker is not supported");
+         return new RU[oU](qU, yU)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L704-L705` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/263.js#L38) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/263.js#L704-L705)

```diff
-   },
-   39139: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   39146: (VV, XV, PV) => {
+   38678: (UU, oU, yU) => {
+     function qU(UU, oU, yU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, oU).getContext("2d", yU);
+       const qU = document.createElement("canvas");
+       return qU.width = UU, qU.height = oU, qU.getContext("2d", yU)
+     }
+ 
+     function RU(UU, oU) {
+       return UU.getContext("2d", oU)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L6-L7` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L15-L21) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L6-L7)

```diff
-       b: () => ZV,
-       c: () => bV
+       d: () => RU,
+       f: () => qU
+     })
+   },
+   38932: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => kU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L15` → after: `L23-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L23-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L23-L183) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L15)

```diff
-     var tV = PV(70),
-       pV = PV(1634),
-       fV = PV(1338),
-       IV = PV(1593),
-       SV = PV(5320),
-       gV = PV(6362),
-       jV = PV(1452);
+     const qU = 1 << 20,
+       RU = 1 << 21,
+       DU = 1024,
+       VU = 2048;
+ 
+     function kU(UU, oU, yU) {
+       const kU = UU + qU,
+         MU = oU + DU,
+         ZU = yU + qU;
+       return kU < 0 || kU >= RU || ZU < 0 || ZU >= RU || MU < 0 || MU >= VU ? -1 : (kU * RU + ZU) * VU + MU
+     }
+   },
+   38924: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       g: () => VU,
+ ... (145 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L18-L51` → after: `L186-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L186-L213) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L18-L51)

```diff
-       let {
-         loading: XV,
-         schematics: PV,
-         onSchematicPicked: tV,
-         selectedSchematicIdList: pV = [],
-         disableAutoExport: gV
-       } = VV;
-       const {
-         t: ZV
-       } = (0, fV.F)();
-       return (0, jV.jsxs)("div", {
-         className: "SchematicList",
-         children: [XV && (0, jV.jsx)(IV.d, {}), !XV && 0 === PV.length && (0, jV.jsx)("div", {
-           className: "NoSchematicsText",
-           children: ZV("worldBuilder:noSavedSchematic")
-         }), !XV && PV.map((VV => (0, jV.jsx)(SV.e, {
- ... (18 more removed lines; see GitHub link above)
+       if (0 === UU) return kU;
+       const oU = new DU.c(qU.$b);
+       for (let yU = 0; yU < qU.$b; yU++) oU[yU] = UU >>> 8 * yU & 255;
+       return oU
+     }
+     class ZU {
+       constructor(UU, oU) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new VU(oU, {
+           ptr: () => UU.Kh(),
+           capacity: () => UU.OkU(),
+           reserve: oU => UU.WkU(oU)
+         }), this.net = new VU(oU, {
+           ptr: () => UU.zkU(),
+           capacity: () => UU.NkU(),
+           reserve: oU => UU.ckU(oU)
+         }), this.worker = new VU(oU, {
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L55-L59` → after: `L269-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L269-L284) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L55-L59)

```diff
-       let {
-         ownedSchematics: XV,
-         currentWorldSchematicId: PV,
-         onClose: pV
-       } = VV;
+       return HU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, RU.j)(UU.error) : !tU.has(UU.site) && UU.error instanceof Error
+     }
+     const LU = "events",
+       IU = [],
+       BU = "debugLog",
+       jU = "terrainTextures",
+       SU = "sunShadowTextures",
+       dU = "joinWarm",
+       uU = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       XU = new TextDecoder;
+ 
+     function EU(UU, oU) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L61-L80` → after: `L286-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L286-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L286-L717) · [Before (L61-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L61-L80)

```diff
-         t: IV
-       } = (0, fV.F)(), [SV, cV] = (0, tV.useState)(null);
-       return (0, jV.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === SV && (0, jV.jsxs)(jV.Fragment, {
-           children: [(0, jV.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: IV("worldBuilder:schematicList")
-           }), (0, jV.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: IV("worldBuilder:clickSchematicForOptions")
-           }), (0, jV.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, jV.jsx)(ZV, {
-               loading: !1,
-               schematics: XV,
- ... (4 more removed lines; see GitHub link above)
+         site: yU,
+         error: RU,
+         header: DU
+       } = UU, VU = DU ? (0, qU.je)(DU.lastError) : "noFrame", kU = `CORE-${yU===wU?VU:yU}`, MU = null === RU || void 0 === RU ? "" : ` ${(0,TU.j)(RU)}`, ZU = {
+         site: yU,
+         wasmBuild: oU.wasm,
+         clientVersion: oU.client
+       };
+       return DU && (ZU.status = String(DU.status), ZU.lastError = VU, ZU.lastErrorCode = String(DU.lastError), ZU.lastErrorDetail = String(DU.lastErrorDetail), ZU.errorCount = String(DU.errorCount), ZU.frameIndex = String(DU.frameIndex), ZU.tickIndex = String(DU.tickIndex)), {
+         code: kU,
+         message: `core ${yU}, last error ${VU};${MU}`,
+         details: ZU
+       }
+     }
+     class WU {
+       constructor(UU, oU, yU) {
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L92-L93` → after: `L720-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L720-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L720-L831) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L92-L93)

```diff
-         })]
-       })
+           nU = UU + (0, qU.we)(MU)
+         }
+         return DU
+       }
+       takeSends(UU) {
+         this.atSendsStop = !0;
+         try {
+           UU()
+         } catch (oU) {
+           this.crashOn(AU, oU)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(UU) {
+ ... (96 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L97-L111` → after: `L843-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L843-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L843-L857) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L97-L111)

```diff
-       let {
-         ownedSchematics: XV,
-         currentWorldSchematicId: PV,
-         onClose: tV
-       } = VV;
-       pV.NotificationProvider.showCustomPopup({
-         body: VV => (0, jV.jsx)(cV, {
-           ownedSchematics: XV,
-           currentWorldSchematicId: PV,
-           onClose: VV
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: tV,
-         unlockPointerKey: "schematicListPopup"
-       })
+       RU = {
+         scanned: !1
+       };
+       try {
+         return UU()
+       } finally {
+         RU = null
+       }
+     }
+ 
+     function VU() {
+       const UU = RU;
+       if (null === UU) return (0, qU.h)();
+       const oU = (0, qU.h)(!UU.scanned);
+       return UU.scanned = !0, oU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L114-L116` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L860-L862) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L114-L116)

```diff
-   55287: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       runClientGameMessage: () => WV
+   39036: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L118-L131` → after: `L864-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L864-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L864-L873) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L118-L131)

```diff
-     var tV = PV(2778),
-       pV = PV(2824),
-       fV = PV(1559),
-       IV = PV(39146),
-       SV = PV(6401),
-       gV = PV(1250),
-       jV = PV.n(gV),
-       ZV = PV(70),
-       cV = PV(1634),
-       bV = PV(1736),
-       kV = PV(411),
-       LV = PV(1338),
-       TV = PV(1596),
-       wV = PV(1452);
+     const qU = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   38774: (UU, oU, yU) => {
+     function qU() {
+       return yU(38778)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L133-L194` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L875-L876) · [Before (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L133-L194)

```diff
-     function nV(VV) {
-       let {
-         onFilePicked: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, LV.F)(), [tV, pV] = (0, ZV.useState)(null), {
-         getRootProps: fV,
-         getInputProps: IV,
-         isDragActive: gV
-       } = (0, SV.b)({
-         onDrop: VV => {
-           VV.length > 0 && pV(VV[0])
-         },
-         useFsAccessApi: !1
-       }), cV = tV && tV.size > 1024 * kV.qd;
- ... (46 more removed lines; see GitHub link above)
+     function RU() {
+       return yU(38785)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L198-L238` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L880) · [Before (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L198-L238)

```diff
-       let {
-         ownedSchematics: XV,
-         onClose: PV,
-         onChosenPreset: tV,
-         onChosenFile: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, LV.F)();
-       return (0, wV.jsxs)(wV.Fragment, {
-         children: [(0, wV.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: fV("worldBuilder:loadSchematic")
-         }), (0, wV.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: fV("worldBuilder:chooseOneOfYourSchematics")
- ... (25 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L240-L243` → after: `L882-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L882-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L882-L897) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L240-L243)

```diff
-     var sV = PV(6362),
-       YV = PV(1982),
-       UV = PV(5604),
-       CV = PV(1379);
+     yU.d(oU, {
+       d: () => DU,
+       e: () => qU,
+       h: () => RU
+     })
+   },
+   38603: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+       c: () => ZU,
+       f: () => VU,
+       j: () => TU
+     });
+     var qU = yU(38591),
+       RU = yU(15);
+     const DU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L247-L305` → after: `L907-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L907-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L907-L912) · [Before (L247-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L247-L305)

```diff
-       let {
-         ownedSchematics: PV,
-         onClose: tV,
-         onChosenEdit: pV,
-         onChosenNew: fV,
-         onChosenDownload: SV
-       } = VV;
-       const {
-         t: gV
-       } = (0, LV.F)(), [jV, cV] = (0, ZV.useState)("choose"), [kV, TV] = (0, ZV.useState)(null), [nV, eV] = (0, ZV.useState)(null);
-       return (0, wV.jsxs)(wV.Fragment, {
-         children: [(0, wV.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: gV("worldBuilder:saveSchematic")
-         }), "choose" === jV && (0, wV.jsxs)(wV.Fragment, {
-           children: [(0, wV.jsx)("h2", {
- ... (43 more removed lines; see GitHub link above)
+       const VU = UU instanceof Error ? UU.name : "thrown",
+         kU = (UU instanceof Error && null !== (RU = UU.stack) && void 0 !== RU ? RU : "").split("\n").filter((UU => DU.test(UU))).slice(0, 8).map((UU => UU.trim())),
+         MU = null === oU ? "wasm memory unknown" : `wasm memory ${Math.round(oU/2**20)} MB`,
+         ZU = null === yU.panic ? "" : `, panic: ${(0,qU.i)(yU.panic)}`,
+         nU = `${VU}: ${UU instanceof Error?UU.message:String(UU)}`;
+       return `${(0,qU.o)(yU.kind,yU.refusedBytes)} ${nU} (${MU})${ZU}${kU.length>0?` | ${kU.join(" < ")}`:""}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L309-L322` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L917-L921) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L309-L322)

```diff
-       let {
-         type: XV,
-         prepopName: PV,
-         ownedSchematics: tV,
-         onSubmit: pV,
-         onBack: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, LV.F)(), [SV, gV] = (0, ZV.useState)(""), [cV, kV] = (0, ZV.useState)(""), [TV, nV] = (0, ZV.useState)(null), [eV, sV] = (0, ZV.useState)(!0), lV = VV => {
-         var pV;
-         VV = null !== (pV = VV) && void 0 !== pV ? pV : SV;
-         const fV = (0, CV.sb)(VV, "new" === XV || "existing" === XV && VV !== PV);
-         return fV ? (nV(IV(fV.translationKey, fV.params)), !1) : "new" === XV && tV.find((XV => XV.name === VV)) ? (nV(IV("worldBuilder:schematicAlreadyExists")), !1) : (nV(null), !0)
+       var oU;
+       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !MU.test(UU.message)) return {};
+       if (!("detached" in yU)) return {
+         arrayBufferDetached: "absent"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L324-L389` → after: `L923-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L923-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L923-L940) · [Before (L324-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L324-L389)

```diff
-       return (0, wV.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, wV.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: IV("general:name")
-         }), (0, wV.jsx)(YV.c, {
-           className: jV()("SaveSchematicName", {
-             Error: TV
-           }),
-           forcedText: PV,
-           onValueChange: VV => {
-             gV(VV), lV(VV)
-           },
-           placeholderText: IV("worldBuilder:schematicNamePlaceholder"),
-           maxLength: CV.jb
-         }), (0, wV.jsx)("h2", {
- ... (50 more removed lines; see GitHub link above)
+       return {
+         arrayBufferDetached: (0, RU.W)(null === (oU = (0, RU.N)(yU, "detached")) || void 0 === oU ? void 0 : oU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const nU = 500;
+ 
+     function TU(UU) {
+       let oU = "[object Object]";
+       try {
+         oU = String(UU)
+       } catch {}
+       if ("[object Object]" !== oU) return oU;
+       try {
+         var yU, qU;
+         return null !== (yU = null === (qU = JSON.stringify(UU)) || void 0 === qU ? void 0 : qU.slice(0, nU)) && void 0 !== yU ? yU : oU
+       } catch {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L391-L394` → after: `L942-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L942-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L942-L957) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L391-L394)

```diff
-     var OV = PV(1351),
-       FV = PV(2068),
-       KV = PV(39705),
-       rV = PV(1272);
+   },
+   38778: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   38785: (UU, oU, yU) => {
+     UU.exports = yU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   },
+   38591: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       g: () => DU,
+       i: () => MU,
+       m: () => VU,
+       o: () => RU
+     });
+     const qU = /^alloc_failed (\d+) bytes$/;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L397-L542` → after: `L960-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L960-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/264.js#L960-L981) · [Before (L397-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/264.js#L397-L542)

```diff
-       if ("devDownloadJson" !== VV) ! function(VV, XV) {
-         const PV = OV.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, fV.d)().websocketUrl);
-         let SV = !1;
-         const gV = async (VV, XV) => {
-           if (SV) return;
-           SV = !0;
-           const {
-             gameNameWithVariation: tV,
-             lobbyName: IV
-           } = (0, fV.d)(), gV = {
-             gameNameWithVariation: tV,
-             lobbyName: IV
-           };
-           return await (0, rV.postJsonWithMetricsCookiesAndJsonResponse)(`${PV}/schematic/${VV}`, pV.E[VV].toBuffer({
-             ...gV,
-             ...XV
- ... (130 more removed lines; see GitHub link above)
+       return DU(UU, oU) ? `trap=alloc_failed ${oU} bytes` : `trap=${UU}`
+     }
+ 
+     function DU(UU, oU) {
+       return "unreachable" === UU && oU > 0
+     }
+ 
+     function VU(UU, oU, yU) {
+       const qU = function(UU) {
+         return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recurs … [truncated]
+       }(UU);
+       if ("unreachable" !== qU) return {
+         kind: qU,
+         panic: null,
+         refusedBytes: 0
+       };
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [63, 265];
+ export const ids = [265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L135)

```diff
-   41529: (VV, XV, PV) => {
-     var tV = {
-       "./combat_1.png": 41534,
-       "./dungeon_crumbling_crypt.png": 41536,
-       "./dungeon_frozen_hollow.png": 41544,
-       "./dungeon_wildwood_grove.png": 41548,
-       "./dungeons.png": 41556,
-       "./farming_1.png": 41560,
-       "./fishing_1.png": 41567,
-       "./hub.png": 41576,
-       "./island.png": 41583,
-       "./mining_1.png": 41587,
-       "./mining_1_bridge.png": 41594,
-       "./mining_1_gallery.png": 41599,
-       "./mining_1_hollow.png": 41603,
-       "./mining_1_village.png": 41609
- ... (116 more removed lines; see GitHub link above)
+   38649: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L137-L10462` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/265.js#L6-L10) · [Before (L137-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/265.js#L137-L10462)

```diff
-       default: () => uS
-     });
-     var tV = PV(41418);
-     const pV = "island";
-     var fV = PV(41471);
- 
-     function IV(VV, XV, PV) {
-       const tV = "local" === XV,
-         IV = VV.background,
-         gV = XV => IV ? (0, fV.e)(XV[0] - VV.mapOrigin[0], XV[2] - VV.mapOrigin[2], IV.bounds) : [50, 50],
-         jV = (VV.insideDungeon ? [] : VV.landmarks).map((VV => {
-           var XV, tV;
-           return {
-             id: VV.id,
-             name: PV(VV.visited && VV.nameKey ? null !== (XV = VV.mapLabelKey) && void 0 !== XV ? XV : VV.nameKey : "skyblockGame:mapUnknown"),
-             icon: VV.visited && null !== (tV = VV.icon) && void 0 !== tV ? tV : "unknown",
- ... (10310 more removed lines; see GitHub link above)
+       ITEM_FILES_WITHOUT_SPRITE: () => kU,
+       ITEM_SPRITES: () => DU,
+       ITEM_SPRITES_WITHOUT_FILE: () => VU,
+       ITEM_SPRITE_RUNS: () => RU,
+       MAX_SPRITE_ITEM_ID: () => qU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L10464-L10507` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/265.js#L12-L16) · [Before (L10464-L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/265.js#L10464-L10507)

```diff
-     const tV = "skyblockSkills",
-       pV = "skills_test_gym"
-   },
-   41534: (VV, XV, PV) => {
-     VV.exports = PV.p + "static/media/combat_1.72ac23641446e4f80923.png"
-   },
-   41536: (VV, XV, PV) => {
-     VV.exports = PV.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
-   },
-   41544: (VV, XV, PV) => {
-     VV.exports = PV.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
-   },
-   41548: (VV, XV, PV) => {
-     VV.exports = PV.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
-   },
-   41556: (VV, XV, PV) => {
- ... (28 more removed lines; see GitHub link above)
+     const qU = 10200,
+       RU = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       DU = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       VU = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       kU = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L29` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L298) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L29)

```diff
-   39166: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => EV
-     });
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(1807),
-       IV = PV(1248),
-       SV = PV(961),
-       gV = PV(1338),
-       jV = PV(1736),
-       ZV = PV(1799),
-       cV = PV(5399),
-       bV = PV(1596),
-       kV = PV(5320),
-       LV = PV(3981),
- ... (10 more removed lines; see GitHub link above)
+   44170: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU,
+       f: () => DU
+     });
+     var qU = yU(2720),
+       RU = yU(1320);
+ 
+     function DU(UU, oU) {
+       return null !== UU.gameSource && (0, qU.n)(oU, UU.gameSource)
+     }
+ 
+     function VU(UU, oU) {
+       if (null === UU.gameSource || "" === UU.gameSource || null === oU) return !0;
+       const yU = (0, RU.m)(oU) ? (0, RU.q)(oU) : null;
+       return null !== yU && DU(UU, yU)
+ ... (279 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L35-L37` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L304-L306) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L35-L37)

```diff
-         game: XV,
-         disabled: PV,
-         showPlaceholder: tV
+         kind: oU,
+         index: yU,
+         word: qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L39-L49` → after: `L308-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L308-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L308-L326) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L39-L49)

```diff
-       return null !== XV ? (0, TV.jsx)(kV.e, {
-         source: nV(XV),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: PV,
-         entrySource: "customGamePlace"
-       }) : tV ? (0, TV.jsx)(kV.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return `${oU}:${yU}:${qU}`
+     }
+ 
+     function KU(UU, oU) {
+       if (null === UU) throw new DU.c("fetch", `no URL for image ${wU(oU)}`, {
+         cause: null
+       });
+       return UU
+     }
+ 
+     function FU(UU, oU, yU) {
+       var qU, RU, DU;
+       const VU = new Uint8Array(16),
+         kU = new DataView(VU.buffer);
+       return kU.setUint8(0, UU.kind), kU.setUint8(1, UU.index), kU.setUint8(2, oU), kU.setUint32(4, UU.word, !0), kU.setUint32(8, null !== (qU = null === yU || void 0 === yU ? void 0 : yU.id) && void 0 !== qU ? qU : 0, !0), kU.setUint16(12, Math.min(null !== (RU = null === yU ||  … [truncated]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L53-L97` → after: `L330-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L330-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L330-L541) · [Before (L53-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L53-L97)

```diff
-       let {
-         category: PV,
-         title: tV,
-         tintColour: pV,
-         layout: fV,
-         gameCount: IV,
-         games: SV,
-         landscape: gV = !1
-       } = VV;
-       const {
-         followsLeader: jV
-       } = (0, LV.f)(), cV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.slice(0, IV)) && void 0 !== XV ? XV : [], kV = {
-         "--custom-game-place-tint": pV
-       }, nV = fV.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", sV = fV.bigTiles ? 1 : wV;
-       return (0, TV.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
- ... (29 more removed lines; see GitHub link above)
+       const yU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || yU.getUint32(0, !0) !== eU || yU.getUint32(16, !0) !== lU) return [];
+       let qU, RU = 20 + yU.getUint32(12, !0);
+       try {
+         qU = JSON.parse((new TextDecoder).decode(UU.subarray(20, RU)))
+       } catch {
+         return []
+       }
+       for (; RU + 8 <= UU.byteLength && yU.getUint32(RU + 4, !0) !== sU;) RU += 8 + yU.getUint32(RU, !0);
+       const DU = null !== (oU = qU.images) && void 0 !== oU ? oU : [];
+       if (0 === DU.length || RU + 8 > UU.byteLength) return DU.map((() => null));
+       const VU = UU.subarray(RU + 8, Math.min(UU.byteLength, RU + 8 + yU.getUint32(RU, !0)));
+       return DU.map((UU => {
+         var oU, yU, RU;
+         const DU = void 0 === UU.bufferView || null === (oU = qU.bufferViews) || void 0 === oU ? void 0 : oU[UU.bufferView];
+         if (!DU || 0 !== (null !== (yU = DU.buffer) && void 0 !== yU ? yU : 0) || void 0 === DU.byteLength) return null;
+ ... (196 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L100-L160` → after: `L544-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L544-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L544-L629) · [Before (L100-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L100-L160)

```diff
-     const YV = {
-       parkourPlace: VV => (0, TV.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, TV.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, TV.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, TV.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [VV(0), VV(2)]
-             }), VV(1)]
-           }), VV(4)]
-         }), (0, TV.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [VV(3), VV(5)]
-         })]
- ... (45 more removed lines; see GitHub link above)
+     async function ZU() {
+       return await (0, DU.i)(void 0, !0), (0, qU.n)((0, kU.m)())
+     }
+   },
+   38659: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => CU,
+       g: () => nU,
+       i: () => PU,
+       j: () => TU,
+       m: () => wU,
+       q: () => pU,
+       s: () => mU,
+       v: () => hU
+     });
+     const qU = 30,
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L164-L177` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L633-L634) · [Before (L164-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L164-L177)

```diff
-       const {
-         t: XV
-       } = (0, gV.F)(), PV = (0, fV.x)(), tV = (0, lV.k)(), bV = (0, cV.c)({
-         refresh: !0
-       }), kV = PV.customGamePlace;
-       if (!(0, IV.o)(kV)) return (0, TV.jsx)(ZV.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const LV = SV.d[kV],
-         wV = IV.b[kV],
-         nV = null !== (VV = null === bV || void 0 === bV ? void 0 : bV[kV]) && void 0 !== VV ? VV : null,
-         eV = CV[kV],
-         YV = wV.map(((VV, PV) => {
-           var tV;
+       const oU = (0, VU.A)(),
+         yU = function(UU, oU) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L179-L185` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L636-L638) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L179-L185)

```diff
-             id: VV.id,
-             category: VV.category,
-             title: XV(VV.displayTranslationKey),
-             tintColour: VV.tintColour,
-             layout: eV[PV],
-             gameCount: VV.maxGames,
-             games: null !== (tV = null === nV || void 0 === nV ? void 0 : nV[VV.id]) && void 0 !== tV ? tV : null
+             sampleCount: UU.antiAliasing ? 4 : 1,
+             n: (0, VU.r)(UU.pixelScale, oU),
+             pixelated: (0, VU.p)(UU.pixelSmoothing)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L187-L215` → after: `L640-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L640-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/266.js#L640-L900) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/266.js#L187-L215)

```diff
-         }));
-       return (0, TV.jsxs)("div", {
-         className: pV()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === kV
-         }),
-         children: [(0, TV.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${kV}/${LV.largePicture}.png)`
-           }
-         }), (0, TV.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: XV(LV.title)
-         }), (0, TV.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, TV.jsx)(jV.c, {
- ... (13 more removed lines; see GitHub link above)
+         }(RU.e.get("clientEscMenuOptions"), oU);
+       return yU.sampleCount > 1 && (0, MU.d)() && (yU.sampleCount = 1), yU.n = null !== (UU = (0, MU.m)()) && void 0 !== UU ? UU : yU.n, qU.f.includes((0, nU.getSoftwareRenderer)()) && (yU.sampleCount = 1, yU.n = Math.max(yU.n, (0, VU.r)(TU.n.pixelScale, oU))), yU
+     }
+     let PU = null,
+       pU = null;
+     const mU = new Set;
+     let CU = null;
+ 
+     function wU() {
+       for (const UU of mU) UU()
+     }
+ 
+     function KU() {
+       if (null === PU) {
+         const UU = document.createElement("div");
+         UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), pU = UU, PU = new VU.b(UU, wU)
+ ... (245 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   39194: (VV, XV, PV) => {
+   38796: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L6)

```diff
-       showInterestPopup: () => gV
+       b: () => kU,
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L8-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L9-L11) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L13)

```diff
-     PV(5963);
-     var tV = PV(70),
-       pV = PV(1634),
-       fV = PV(5966),
-       IV = PV(5557),
-       SV = PV(1452);
+     var qU = yU(5134);
+     let RU = null,
+       DU = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L17` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L818) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L17)

```diff
-         saved: !1
+         image: null !== (qU = qo.get(RU)) && void 0 !== qU ? qU : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L19-L30` → after: `L820-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L820-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L820-L836) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L19-L30)

```diff
-       return pV.NotificationProvider.showCustomPopup({
-         body: XV => (0, SV.jsx)(jV, {
-           onSave: PV => {
-             VV.saved = !0, (0, IV.j)(PV), XV()
-           },
-           onSkip: XV
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           VV.saved || (0, IV.n)("popup")
+       return yo.set(RU, VU), oU().then((async UU => {
+         if (null === UU) return null;
+         const oU = new Image;
+         oU.crossOrigin = "anonymous", oU.src = UU, await oU.decode();
+         const qU = await createImageBitmap(oU);
+         if (!yU) return qU;
+         try {
+           return function(UU, oU) {
+             let [yU, qU, RU] = oU;
+             const DU = (0, ZU.f)(UU.width, UU.height),
+               {
+                 canvas: VU
+               } = DU;
+             return DU.drawImage(UU, 0, 0), DU.globalCompositeOperation = "multiply", DU.fillStyle = `rgb(${yU}, ${qU}, ${RU})`, DU.fillRect(0, 0, VU.width, VU.height), DU.globalCompositeOperation = "destination-in", DU.drawImage(UU, 0, 0), VU
+           }(qU, yU)
+         } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L32-L46` → after: `L838-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L838-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/267.js#L838-L920) · [Before (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/267.js#L32-L46)

```diff
-       })
-     }
- 
-     function jV(VV) {
-       let {
-         onSave: XV,
-         onSkip: PV
-       } = VV;
-       return (0, tV.useEffect)((() => {
-         (0, IV.i)()
-       }), []), (0, SV.jsx)(fV.c, {
-         onSave: XV,
-         onSkip: PV,
-         padDefaultFocus: !0
-       })
+       })).then((UU => {
+         yo.get(RU) === VU && qo.delete(RU), UU !== VU.image && (VU.image = UU, cU(!1))
+       }), (oU => {
+         console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, oU), yo.get(RU) === VU && (yo.delete(RU), qo.delete(RU), null !== VU.image && cU(!1))
+       })), VU.image
+     }(0, PU.c)((() => {
+       qo.clear();
+       for (const [UU, {
+           image: oU
+         }] of yo) null !== oU && qo.set(UU, oU);
+       yo.clear(), cU(!1)
+     }));
+     const Do = new Set(qU.e),
+       Vo = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
+ 
+     function ko() {
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   39215: (VV, XV, PV) => {
+   42825: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L14` → after: `L6-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L6-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L6-L23) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L6-L14)

```diff
-       d: () => gX,
-       g: () => sX,
-       k: () => kX,
-       o: () => ZX,
-       p: () => LX,
-       t: () => bX,
-       x: () => YX,
-       y: () => cX,
-       C: () => wX
+       c: () => qU,
+       d: () => RU
+     });
+     const qU = "The world isn't loaded, so no blocks can be seen.",
+       RU = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42080: (UU, oU, yU) => {
+     function qU(UU) {
+       return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
+     }
+     yU.d(oU, {
+       e: () => qU
+     })
+   },
+   39671: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L16-L70` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L25) · [Before (L16-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L70)

```diff
-     const tV = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       pV = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       fV = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       IV = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       SV = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       gV = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       jV = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       ZV = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       cV = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       bV = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       kV = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       LV = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       TV = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       wV = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       nV = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       eV = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (39 more removed lines; see GitHub link above)
+     const qU = 3,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L140` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L27-L30) · [Before (L72-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L72-L140)

```diff
-         ambient: tV,
-         cars: pV,
-         crowd: fV,
-         customGame_horror: IV,
-         dig: SV,
-         fire: gV,
-         fishing: jV,
-         gameStart: ZV,
-         gunMisc: cV,
-         gunPistol: bV,
-         gunRifle: kV,
-         gunSemiAutomatic: LV,
-         gunShotgun: TV,
-         gunSubmachineGun: wV,
-         liquid: nV,
-         mobBear: eV,
- ... (53 more removed lines; see GitHub link above)
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L142-L145` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L32-L38) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L142-L145)

```diff
-     const gX = new Map([...fX].map((VV => {
-       const XV = Object.keys(IX).filter((XV => XV.startsWith(VV) && /^[A-Z]/.test(XV.slice(VV.length))));
-       return [VV, XV]
-     })));
+   },
+   39675: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU,
+       f: () => RU
+     });
+     let qU = () => null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L148-L149` → after: `L41-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L41-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L41-L76) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L148-L149)

```diff
-       const XV = SX.get(VV);
-       if (void 0 === XV) throw new Error(`Invalid sound name ${VV} (not in any sound group)`);
+       qU = UU
+     }
+ 
+     function DU(UU, oU) {
+       return qU(UU, oU)
+     }
+   },
+   43972: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => mU,
+       e: () => FU,
+       f: () => KU,
+       j: () => CU
+     });
+     var qU = yU(28),
+       RU = yU(43976),
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L154` → after: `L81-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L81-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L81-L98) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L154)

```diff
-       return jX(VV).group
+       const oU = null !== PU && PU.key === TU(UU.pos) ? PU.type : null;
+       if (null === oU) return UU;
+       let yU = null;
+       if ("Iron" === oU) {
+         const {
+           cachedPasskey: oU,
+           ...qU
+         } = wU(UU.pos);
+         yU = {
+           zV: null !== oU && void 0 !== oU ? oU : [0, 0, 0, 0],
+           ...qU
+         }
+       }
+       return {
+         ...UU,
+         type: oU,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L158` → after: `L102-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L102-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L102-L220) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L158)

```diff
-       return jX(VV).file
+       const oU = nU(UU),
+         yU = null === oU || void 0 === oU ? void 0 : oU.ownerDbId,
+         qU = function(UU) {
+           var oU;
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU(UU);
+           const qU = TU(UU),
+             RU = hU.get(qU);
+           return RU ? RU.lastOpened < (null !== (oU = null === yU || void 0 === yU ? void 0 : yU.passkeyLastUpdated) && void 0 !== oU ? oU : 0) ? (hU.delete(qU), null) : [...RU.zV] : null
+         }(UU, oU);
+       return void 0 === yU ? {
+         cachedPasskey: qU
+       } : {
+         ownerDbId: yU,
+         cachedPasskey: qU
+       }
+     }(0, ZU.n)(VU.d, (UU => {
+ ... (103 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L162` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L224-L234) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L162)

```diff
-       return SX.has(VV)
+       const oU = (0, DU.j)();
+       if (null !== oU) return UU(oU);
+       let yU = null;
+       const qU = (0, RU.u)((() => {
+         const oU = (0, DU.j)();
+         null !== oU && null === yU && (qU(), yU = UU(oU))
+       }));
+       return () => {
+         var UU;
+         qU(), null === (UU = yU) || void 0 === UU || UU()
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L165-L166` → after: `L237-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L237-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L237-L264) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L165-L166)

```diff
-     function kX(VV, XV) {
-       return LX(VV).includes(XV)
+     function MU(UU, oU, yU) {
+       return {
+         current: () => {
+           const yU = (0, DU.j)();
+           return null === yU ? oU : UU(yU)()
+         },
+         watch: oU => kU((qU => {
+           const RU = UU(qU);
+           let DU = RU();
+           return oU(DU), yU((() => {
+             const UU = RU();
+             UU !== DU && (DU = UU, oU(UU))
+           }))
+         }))
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L170-L171` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L268-L274) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L170-L171)

```diff
-       if (!(VV in IX)) throw new Error(`Invalid sound group ${VV}`);
-       return Object.keys(IX[VV].sounds)
+       return {
+         current: () => VU().states[UU].current(),
+         watch: oU => (0, RU.j)((yU => {
+           const qU = yU.itemBridgeSources.states[UU];
+           return oU(qU.current()), qU.watch(oU)
+         }))
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L176-L177` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L278-L280) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L176-L177)

```diff
-       let XV = TX.get(VV);
-       return void 0 === XV && (XV = [...SX.keys()].filter((XV => XV.startsWith(VV))), TX.set(VV, XV)), XV
+       return {
+         watch: oU => (0, RU.j)((yU => yU.itemBridgeSources.events[UU].watch(oU)))
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L179-L180` → after: `L282-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L282-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L282-L321) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L179-L180)

```diff
-     const nX = new Map,
-       eX = new Map;
+     const ZU = {
+       states: {
+         inventory: kU("inventory"),
+         hotbar: kU("hotbar"),
+         crafting: kU("crafting"),
+         heldItemAim: kU("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: MU("hotbarSlotRequested"),
+         hotbarScrolled: MU("hotbarScrolled"),
+         numberKeyPressed: MU("numberKeyPressed"),
+         inventoryDropRequested: MU("inventoryDropRequested"),
+         chestToggled: MU("chestToggled"),
+         chestRefreshed: MU("chestRefreshed"),
+         inventorySynced: MU("inventorySynced"),
+         enchantingTableOpened: MU("enchantingTableOpened")
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L183-L187` → after: `L324-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L324-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L324-L589) · [Before (L183-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L183-L187)

```diff
-       const XV = wX(VV),
-         PV = XV[Math.floor(Math.random() * XV.length)];
-       if (XV.length > 1) {
-         const XV = function(VV, XV) {
-           const PV = `${XV}\n${VV}`;
+       return {
+         current: () => UU,
+         watch: () => () => {}
+       }
+     }
+ 
+     function VU() {}
+     const kU = Object.freeze([0, 0, 0]),
+       MU = {
+         states: {
+           health: DU({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+ ... (250 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L189-L191` → after: `L591-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L591-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L591-L757) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L189-L191)

```diff
-           return void 0 === tV && (tV = wX(VV).filter((VV => SX.get(VV).group === XV)), eX.set(PV, tV)), tV
-         }(VV, SX.get(PV).group);
-         XV.length > 1 ? nX.set(PV, XV) : nX.delete(PV)
+           return void 0 === qU && (qU = UU(yU), void 0 !== qU && oU.set(yU, qU)), qU
+         };
+       return new Proxy({}, {
+         get: (UU, oU) => yU(oU),
+         has: (UU, oU) => void 0 !== yU(oU)
+       })
+     }
+ 
+     function KU(UU) {
+       const oU = (0, kU.e)(UU);
+       return void 0 !== oU && (0, kU.g)(oU) === UU
+     }
+ 
+     function FU(UU) {
+       var oU;
+       const yU = null === (oU = (0, nU.j)()) || void 0 === oU ? void 0 : oU.tables;
+ ... (151 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L197` → after: `L762-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L762-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L762-L785) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L197)

```diff
-       return nX.get(VV)
+       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     }
+     const DU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function VU(UU) {
+       var oU;
+       return UU instanceof WebAssembly.RuntimeError || UU instanceof qU || RU(UU) && DU.test(null !== (oU = UU.stack) && void 0 !== oU ? oU : "")
+     }
+ 
+     function kU(UU, oU) {
+       if (VU(UU)) throw UU;
+       console.error(oU, UU)
+     }
+ 
+     function MU(UU, oU, yU, RU, DU) {
+       if (oU % RU !== 0 || oU + yU > UU.byteLength) throw new qU(`${DU}: ${yU} bytes at ${oU}, ${RU}-aligned, outside ${UU.byteLength} bytes of memory`)
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L200` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L788) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L200)

```diff
-   39218: (VV, XV, PV) => {
+   38958: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L203` → after: `L791-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L791-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L791-L798) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L203)

```diff
-       g: () => fV
+       i: () => wU,
+       j: () => mU,
+       m: () => CU,
+       o: () => hU,
+       q: () => PU,
+       u: () => nU,
+       w: () => TU,
+       z: () => pU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L205-L206` → after: `L800-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L800-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L800-L811) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L205-L206)

```diff
-     const tV = "__default",
-       pV = ["end", "stop", "playerror"];
+     class qU extends Error {
+       constructor(UU) {
+         super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
+           cause: UU
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
+       }
+     }
+     let RU = null,
+       DU = null,
+       VU = null;
+     const kU = [];
+     let MU = null;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L209-L218` → after: `L814-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L814-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/268.js#L814-L870) · [Before (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/268.js#L209-L218)

```diff
-       const PV = () => {
-         if (function(VV) {
-             return "loaded" === VV.state() && !VV.playing() && !VV._playLock
-           }(VV)) {
-           for (const XV of pV) VV.off(XV, PV);
-           VV.unload(), null === XV || void 0 === XV || XV()
-         }
-       };
-       for (const tV of pV) VV.on(tV, PV);
-       PV()
+       try {
+         UU(oU)
+       } catch (yU) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", yU)
+       }
+     }
+ 
+     function nU() {
+       return MU
+     }
+ 
+     function TU(UU) {
+       kU.push(UU), null !== MU && ZU(UU, MU)
+     }
+ 
+     function hU(UU) {
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   39331: (VV, XV, PV) => {
+   56051: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L34` → after: `L6-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L180) · [Before (L6-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L34)

```diff
-       settleGuestBackupConflict: () => kV
-     });
-     var tV = PV(1326),
-       pV = PV(2234),
-       fV = PV(1475),
-       IV = PV(2178),
-       SV = PV(24),
-       gV = PV(2575),
-       jV = PV(1351),
-       ZV = PV(871),
-       cV = PV(1272),
-       bV = PV(2594);
-     async function kV() {
-       try {
-         await IV.b;
-         const XV = await cV.userContextManager.getCurrentUserContext(),
- ... (13 more removed lines; see GitHub link above)
+       e: () => CU,
+       f: () => kU,
+       g: () => VU,
+       i: () => ZU
+     });
+     var qU = yU(40080),
+       RU = yU(41710),
+       DU = yU(41707);
+ 
+     function VU(UU, oU, yU, qU) {
+       const RU = DU.t;
+       oU.fill(0), UU.gravity.toArray(oU, RU.gravity), UU.colorDead.toArray(oU, RU.colorDead), yU[RU.ramp] = UU.useRampGradients ? 1 : 0;
+       const VU = UU.getColorGradients(),
+         kU = hU(UU, VU, "colour", qU);
+       yU[RU.colorCount] = kU;
+       for (let DU = 0; DU < kU; DU++) {
+ ... (159 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L36-L39` → after: `L182-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L182-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L182-L218) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L39)

```diff
-         await async function(VV, XV) {
-           if ("reason" in XV) {
-             var PV;
-             return "hasProgress" === XV.reason && (null === (PV = ZV.c.heldConflict()) || void 0 === PV ? void 0 : PV.pageAccountId) !== VV.pageAccountId ? void TV("Zg", VV) : (await ZV.c.settle(), void TV("hasProgress" === XV.reason ? "Pc" : XV.reason, VV))
+       }
+       getClassName() {
+         return "LinesMesh"
+       }
+     }
+     const ZU = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
+       nU = UU => 1 << ZU.indexOf(UU),
+       TU = nU("VERTEXCOLOR"),
+       hU = nU("INSTANCES"),
+       PU = nU("THIN_INSTANCES"),
+       pU = nU("INSTANCESCOLOR"),
+       mU = nU("FOG"),
+       CU = nU("LITE_FRONT_LAYER");
+ 
+     function wU(UU, oU, yU, qU) {
+       let RU = 0;
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L41` → after: `L220-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L220-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L220-L399) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L41)

```diff
-           if (!LV(await cV.userContextManager.getCurrentUserContext(), VV)) return void TV("Zg", VV);
+         }, this.uniqueId = oU.getUniqueId()
+       }
+       get isFrozen() {
+         return this.checkReadyOnlyOnce
+       }
+       iW() {
+         return this.kC
+       }
+       getClassName() {
+         return "LiteMaterial"
+       }
+       freeze() {
+         this.checkReadyOnlyOnce = !0
+       }
+       unfreeze() {
+         this.checkReadyOnlyOnce = !1
+ ... (164 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L43` → after: `L401-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L401-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L401-L550) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L43)

```diff
-             backup: tV
+             name: oU,
+             message: yU
+           } = null !== UU && void 0 !== UU ? UU : {};
+           return "InvalidStateError" === oU && "string" === typeof yU && yU.startsWith("GPUDevice.")
+         })(UU) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
+           reason: "unknown",
+           message: UU.message,
+           framesRefused: !0
+         }))
+       }
+     }
+     var SU = yU(44520),
+       dU = yU(41719);
+ 
+     function uU(UU) {
+       return Math.max(4, 4 * Math.ceil(UU / 4))
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L45-L56` → after: `L552-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L552-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L552-L787) · [Before (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L45-L56)

```diff
-           TV("yielded", VV);
-           const {
-             gameAccountReleased: pV
-           } = XV, fV = await (0, bV.h)(tV, {
-             leftKeepsGameAccount: !pV,
-             gameAccountReleased: pV
-           });
-           if (fV !== tV.accountId) return void console.error(`The app's guest backup gave the device ${tV.accountId}, but it signed in as ${fV}`);
-           (0, gV.d)(await cV.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(PV, tV)
-       } catch (VV) {
-         console.error("Failed to settle the app's guest backup's conflict:", VV)
+           return {
+             texture: WU(UU, DU, qU, qU, VU, `atlas-${RU}-${iU(oU.urls[0])}`),
+             layerWidth: qU,
+             layers: VU
+           }
+         }))
+       }))
+     }
+     const yo = new Map([
+         [0, "zero"],
+         [1, "one"],
+         [768, "src"],
+         [769, "one-minus-src"],
+         [770, "src-alpha"],
+         [771, "one-minus-src-alpha"],
+         [772, "dst-alpha"],
+ ... (220 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L61-L65` → after: `L792-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L792-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L792-L824) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L61-L65)

```diff
-       let {
-         whamm: PV,
-         type: fV
-       } = VV;
-       return PV === XV.pageAccountId && null !== fV && (fV === tV.d.ANONYMOUS || (0, pV.c)(fV)) && !(0, SV.e)(SV.b.get("gameState"))
+       UU._renderables.push(oU)
+     }
+ 
+     function eo(UU) {
+       return UU._device
+     }
+ 
+     function so(UU) {
+       var oU, yU;
+       return null !== (oU = null === (yU = UU._frameGraph) || void 0 === yU ? void 0 : yU._tasks) && void 0 !== oU ? oU : []
+     }
+ 
+     function ro(UU) {
+       return UU._currentEncoder
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L69-L72` → after: `L832-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L832-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L832-L934) · [Before (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L69-L72)

```diff
-       let {
-         unread: PV,
-         pageAccountId: tV,
-         backup: pV
+       let yU = Yo.get(UU);
+       if (!yU) {
+         yU = {
+           module: UU.createShaderModule({
+             label: "placeholder",
+             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
+           }),
+           pipelines: new Map
+         }, Yo.set(UU, yU)
+       }
+       const qU = `${oU._colorFormat}|${oU._depthStencilFormat}|${oU._sampleCount}`;
+       let RU = yU.pipelines.get(qU);
+       if (!RU) {
+         var DU;
+         const {
+           module: VU
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L74-L79` → after: `L936-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L936-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/269.js#L936-L992) · [Before (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/269.js#L74-L79)

```diff
-       (0, fV.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: VV,
-         unread: PV ? "1" : "0",
-         page: tV,
-         backup: pV.accountId
-       })
+       return (UU * (oU * UU + qU * yU) + RU * DU) / (UU * (oU * UU + yU) + RU * VU) - DU / VU
+     }(1e3);
+ 
+     function So(UU, oU, yU) {
+       return Math.min(Math.max(UU, oU), yU)
+     }
+     const uo = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
+       Xo = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH:  … [truncated]
+       Eo = Xo.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);
+ 
+     function Wo(UU, oU) {
+       return oU ? `${oU}${UU[0].toUpperCase()}${UU.slice(1)}` : UU
+     }
+ 
+     function co(UU) {
+       return Xo.replace(new RegExp(`\\b(${Eo.join("|")})\\b`, "g"), (oU => Wo(oU, UU)))
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L520` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L520)

```diff
-   44174: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       LobbyManageView: () => sX
-     });
-     var tV = PV(70),
-       pV = PV(1763),
-       fV = PV(39895),
-       IV = PV(3743),
-       SV = PV(3748),
-       gV = PV(3727),
-       jV = PV(39471);
- 
-     function ZV() {
-       const [VV, XV] = (0, tV.useState)(new Map);
-       return {
-         get: XV => VV.get(XV),
- ... (501 more removed lines; see GitHub link above)
+   39029: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L524` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L6) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L522-L524)

```diff
-       const XV = new Set;
-       for (const PV of VV) XV.add(PV.toLowerCase());
-       return XV
+       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1654` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L12) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1654)

```diff
-       k: () => ZV,
+       j: () => kU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1657-L1658` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L15-L16) · [Before (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1657-L1658)

```diff
-       r: () => tV,
-       t: () => fV
+       p: () => qU,
+       s: () => DU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1660-L1692` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L18) · [Before (L1660-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1660-L1692)

```diff
-     const tV = 2;
- 
-     function pV(VV, XV, PV) {
-       const tV = VV.filter((VV => VV.name !== XV)),
-         pV = tV.filter((VV => "none" === VV.role)).sort(((VV, XV) => XV.at - VV.at)),
-         fV = tV.filter((VV => "none" !== VV.role)).sort(((VV, XV) => PV.indexOf(VV.role) - PV.indexOf(XV.role) || XV.at - VV.at));
-       return [...VV.some((VV => VV.name === XV)) && null !== XV ? [XV] : [], ...[...pV, ...fV].map((VV => VV.name))]
-     }
- 
-     function fV(VV, XV) {
-       const PV = VV.banned.map((VV => VV.name)),
-         tV = new Set(PV);
-       return {
-         here: pV(VV.here, XV, VV.roles.map((VV => VV.role))),
-         away: VV.away.filter((VV => !tV.has(VV.name))).map((VV => VV.name)),
-         banned: PV
- ... (17 more removed lines; see GitHub link above)
+     const RU = "https://discord.gg/playbloxd";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1695-L1708` → after: `L21-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L21-L36) · [Before (L1695-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1695-L1708)

```diff
-       const PV = VV.here.find((VV => VV.name === XV));
-       if (PV) return {
-         section: "here",
-         player: PV
-       };
-       const tV = VV.banned.find((VV => VV.name === XV));
-       if (tV) return {
-         section: "banned",
-         bannedAt: tV.at
-       };
-       const pV = VV.away.find((VV => VV.name === XV));
-       return pV ? {
-         section: "away",
-         player: pV
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1710` → after: `L38-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L38-L44) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1710)

```diff
-         section: "gone"
+         icon: "face-dizzy",
+         title: oU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: oU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1737-L1742` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L50-L51) · [Before (L1737-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1737-L1742)

```diff
-         gamemode: fV,
-         roles: pV,
-         fixedRole: 0 !== pV.length || "none" === PV.role && !fV ? null : PV.role,
-         kick: tV && PV.can.kick,
-         ban: PV.can.ban,
-         unban: !1
+         ...DU(UU, oU),
+         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1764-L2019` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L56-L64) · [Before (L1764-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L1764-L2019)

```diff
-       let {
-         label: XV,
-         icon: PV,
-         placeholder: pV,
-         onSubmit: cV
-       } = VV;
-       const bV = (0, tV.useRef)(null),
-         [kV, LV] = (0, tV.useState)(""),
-         [TV, wV] = (0, tV.useState)("Enter"),
-         [nV, eV] = (0, tV.useState)(null);
-       (0, tV.useEffect)((() => {
-         if ("Success" !== TV && "Error" !== TV) return;
-         const VV = setTimeout((() => {
-           "Success" === TV && bV.current && (bV.current.value = "", LV("")), wV("Enter")
-         }), "Success" === TV ? 1e3 : 4e3);
-         return () => {
- ... (240 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2040-L2047` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L69-L77) · [Before (L2040-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L2040-L2047)

```diff
-         isError: !1,
-         name: VV,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== XV && void 0 !== XV ? XV : {},
-         nameColour: null !== (PV = null === XV || void 0 === XV ? void 0 : XV.nameColour) && void 0 !== PV ? PV : tV.c,
-         location: {
-           status: "offline"
-         }
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: oU,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2051-L2179` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L81) · [Before (L2051-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L2051-L2179)

```diff
-     function bV(VV) {
-       let {
-         player: XV,
-         isFriend: PV = !1,
-         status: tV,
-         showLocation: gV = void 0 === tV,
-         rc: cV,
-         onSendFriendRequest: bV,
-         actions: kV,
-         zIndex: LV
-       } = VV;
-       const {
-         t: TV
-       } = (0, pV.F)();
-       let wV = tV;
-       null !== cV && void 0 !== cV && cV.on && (wV = (0, ZV.jsxs)(ZV.Fragment, {
- ... (113 more removed lines; see GitHub link above)
+     function ZU() {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2181-L2212` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L83-L89) · [Before (L2181-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L2181-L2212)

```diff
-         settings: PV,
-         loading: gV,
-         answered: ZV,
-         retry: eV,
-         refresh: sV,
-         change: async function(XV, PV) {
-           let {
-             quiet: tV = !1,
-             onAnswer: IV
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const SV = bV.current;
-           if (null === SV) return !1;
-           YV(PV(SV)), LV.current > 0 && (TV.current = !0), LV.current++;
-           const gV = await pV.d.setSocialSettings(VV, XV);
-           LV.current--;
-           const jV = !("error" in gV);
- ... (16 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2291-L2292` → after: `L95-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/270.js#L95-L103) · [Before (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/270.js#L2291-L2292)

```diff
-         ...VV,
-         whitelist: VV.whitelist.filter((VV => !tV(XV, VV)))
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L7)

```diff
-   39822: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => UV,
-       f: () => YV
+   39047: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CreateCustomLobby: () => QU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L9-L20` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L12) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L20)

```diff
-     var tV = PV(3448),
-       pV = PV(1728),
-       fV = PV(70),
-       IV = PV(7922),
-       SV = PV(3335),
-       gV = PV(1458),
-       jV = PV(2298),
-       ZV = PV(2271),
-       cV = PV(1736),
-       bV = PV(1338),
-       kV = PV(39828),
-       LV = PV(1250),
+     yU(39050);
+     var qU = yU(5995),
+       RU = yU(68),
+       DU = yU(2028),
+       VU = yU(1350),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L22-L26` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L14-L34) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L22-L26)

```diff
-       wV = PV(1551),
-       nV = PV(1596),
-       eV = PV(1439),
-       sV = PV(1452);
-     const YV = "SleepingOverlay";
+       MU = yU(4961),
+       ZU = yU(1377),
+       nU = yU(1449),
+       TU = yU(5962),
+       hU = yU(1799),
+       PU = yU(39056),
+       pU = yU(1440),
+       mU = yU(1683),
+       CU = yU(1870),
+       wU = yU(21),
+       KU = yU(1803),
+       FU = yU(734),
+       eU = yU(6401),
+       lU = yU(996),
+       sU = yU(1493),
+       rU = yU(1477),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L28` → after: `L36-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L36-L42) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L28)

```diff
-     function UV() {
+     function QU(UU) {
+       var oU, yU, VU, QU;
+       let {
+         gameNameWithVariation: AU,
+         close: HU,
+         initialDefaultGamemode: bU
+       } = UU;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L31` → after: `L45-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L45-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L45-L81) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L31)

```diff
-       } = (0, bV.F)(), [XV, PV] = (0, fV.useState)(!1), [LV, UV] = (0, fV.useState)(null), [lV, EV] = (0, fV.useState)(1), [OV, FV] = (0, fV.useState)(!1), [KV, rV] = (0, fV.useState)(!1), WV = (0, fV.useRef)(0), dV = (0, fV.useRef)(!1), aV = (0, fV.useRef)(!1), iV = (0, fV.useRe … [truncated]
+       } = (0, pU.J)(), NU = (0, CU.useNavigatePreserveSearch)(), [zU, vU] = (0, RU.useState)("Enter"), [tU, gU] = (0, RU.useState)(""), LU = RU.useRef(null), IU = null === (oU = lU.c[AU]) || void 0 === oU ? void 0 : oU.showWorldsInsteadOfCustomLobbies, BU = IU ? 1 : null === (yU  … [truncated]
+       bU || (bU = "classic_creative" === AU || "classic_creativeFlat" === AU ? "creative" : "classic" === AU ? "peaceful" : "survival");
+       const dU = {
+         baseOptions: {
+           gameNameWithVariation: IU ? "classic" : AU,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === AU ? "flat" : "default",
+           schematicIdList: []
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L33-L35` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L83-L90) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L33-L35)

```diff
-       function uV() {
-         const VV = null !== LV && void 0 !== LV ? LV : "Rested Speed";
-         jV.gameBridge.send("wakeUp", KV ? VV : null), zV.current = null, PV(!1), UV(null), EV(1), FV(!1), rV(!1)
+       function cU(UU, oU) {
+         XU({
+           ...uU,
+           baseOptions: {
+             ...uU.baseOptions,
+             [UU]: oU
+           }
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L38-L39` → after: `L93-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L93-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L93-L110) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L38-L39)

```diff
-       function vV() {
-         return !OV && (uV(), !0)
+       function iU(UU, oU) {
+         XU({
+           ...uU,
+           listedOptions: {
+             ...uU.listedOptions,
+             [UU]: oU
+           }
+         })
+       }
+ 
+       function fU(UU, oU) {
+         XU({
+           ...uU,
+           worldOptions: {
+             ...uU.worldOptions,
+             [UU]: oU
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L41-L46` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L112-L118) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L41-L46)

```diff
-       return (0, pV.f)("PlayerPhysicsTypeUpdate", (VV => {
-         VV !== zV.current && (zV.current = VV, VV === IV.o.SLEEPING ? (aV.current || (WV.current = jV.gameBridge.lookup("cameraZoom", null), aV.current = !0), dV.current = !0, jV.gameBridge.send("setCameraZoom", 3), PV(!0), EV(function() {
-           for (const VV of jV.gameBridge.lookup("blocksStandingOn", null)) {
-             if (kV.e.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
-             if (kV.e.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
-             if (kV.e.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
+ 
+       function Uo(UU) {
+         XU({
+           ...uU,
+           mapOptions: {
+             ...uU.mapOptions,
+             ...UU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L48-L51` → after: `L120-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L120-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L120-L132) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L48-L51)

```diff
-           return 1
-         }())) : (aV.current = !1, PV(!1), UV(null), EV(1)))
-       })), (0, fV.useEffect)((() => () => {
-         (0, gV.p)(YV)
+         })
+       }(0, RU.useEffect)((() => {
+         TU.d.getNewStarterName().then((UU => {
+           XU((oU => "" !== oU.baseOptions.name ? oU : {
+             ...oU,
+             baseOptions: {
+               ...oU.baseOptions,
+               name: UU
+             }
+           }))
+         })).catch((UU => {
+           console.error("Error getting new starter name:", UU)
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L53-L64` → after: `L134-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L134-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L134-L152) · [Before (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L53-L64)

```diff
-         XV ? (0, gV.t)(YV) : ((0, gV.p)(YV), dV.current && (jV.gameBridge.send("setCameraZoom", WV.current), dV.current = !1))
-       }), [XV]), (0, eV.l)("overlay", iV, vV, XV), (0, sV.jsx)(tV.e, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: XV,
-         timeout: 300,
-         nodeRef: iV,
-         unmountOnExit: !0,
-         children: (0, sV.jsx)("div", {
-           ref: iV,
-           onClick: VV => {
-             vV() && VV.stopPropagation()
+         "customSchematic" === uU.mapOptions.mapType && null === EU && (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${nU.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((UU => {
+           WU(UU)
+         }))
+       }), [uU.mapOptions.mapType, EU]);
+       const oo = {
+           tpRequests: {
+             isEnabled: () => !uU.worldOptions.disableTpRequests,
+             KJ: UU => {
+               fU("disableTpRequests", !UU)
+             }
+           },
+           spawnProtection: {
+             isEnabled: () => uU.worldOptions.spawnProtection,
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L67-L73` → after: `L233-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L233-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L233-L275) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L67-L73)

```diff
-             className: "SleepingOverlayBody",
-             children: [(0, sV.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: SV.e.map((XV => (0, sV.jsxs)(CV, {
-                 restedEffect: XV,
-                 aZ: LV,
-                 setChosenRestedEffect: UV,
+             className: "CreateCustomLobbyFields",
+             children: [!jU && qo, jU && (0, YU.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, YU.jsx)("div", {
+                 className: "SectionTitle",
+                 children: xU("customLobby:generalOptions")
+               }), (0, YU.jsxs)("div", {
+                 className: "SectionBody",
+                 children: [qo, (0, YU.jsx)(eU.d, {
+                   label: "customLobby:visibility",
+                   circleInfoText: xU("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)(MU.c, {
+                     options: qU.q.map((UU => ({
+                       value: UU,
+                       label: qU.g[UU]
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L75-L80` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L277-L280) · [Before (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L75-L80)

```diff
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, sV.jsx)(ZV.b, {
-                     text: [{
-                       icon: XV
-                     }]
-                   }), SV.d[XV].shortName]
+                   className: "SchematicListTitle AnimFadeIn",
+                   children: [IU && xU("customLobby:selectWorldSchematic"), !IU && xU("customLobby:selectCustomLobbySchematics", {
+                     schematicLimit: BU
+                   })]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L82-L84` → after: `L282-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L282-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L282-L301) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L82-L84)

```diff
-                   className: "SleepingOverlayPerkDescription",
-                   children: VV(SV.d[XV].description, {
-                     time: SV.d[XV].effectLevelDurations[lV] / 6e4
+                   className: kU()("SchematicListContainer AnimFadeIn", {
+                     SchematicListContainerDisabled: "Enter" !== zU
+                   }),
+                   children: (0, YU.jsx)(PU.d, {
+                     loading: null === EU,
+                     schematics: null !== EU && void 0 !== EU ? EU : [],
+                     onSchematicPicked: function(UU) {
+                       const oU = uU.mapOptions.schematicIdList;
+                       if (oU.includes(UU.schematicId)) Uo({
+                         schematicIdList: oU.filter((oU => oU !== UU.schematicId))
+                       });
+                       else {
+                         if (BU && uU.mapOptions.schematicIdList.length >= BU) return;
+                         Uo({
+                           schematicIdList: [...uU.mapOptions.schematicIdList, UU.schematicId]
+                         })
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L87-L89` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L304-L306) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L87-L89)

```diff
-               }, XV)))
-             }), (0, sV.jsxs)("div", {
-               className: "SleepingOverlayPerkBottom",
+               })
+             }), jU && (0, YU.jsxs)("div", {
+               className: "BloxdForm",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L91-L104` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L308-L309) · [Before (L91-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L91-L104)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, sV.jsxs)(cV.d, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: VV => {
-                   KV ? uV() : (FV(!0), (0, wV.bb)((() => {
-                     FV(!1), rV(!0)
-                   }), !0)), VV.stopPropagation()
-                 },
-                 loading: OV,
-                 children: [!KV && (0, sV.jsxs)(sV.Fragment, {
-                   children: [(0, sV.jsx)(nV.e, {
-                     name: "film"
-                   }), " ", VV("classicGame:watchAdToGetRestedPerk")]
-                 }), KV && VV("classicGame:wakeUp")]
+                 className: "SectionTitle",
+                 children: xU("customLobby:listedOptions")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L106-L114` → after: `L311-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L311-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L311-L321) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L106-L114)

```diff
-                 className: "SleepingOverlayPerkBottomSide",
-                 children: [(0, sV.jsx)("div", {
-                   className: TV()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 1 === lV
-                   }),
-                   children: (0, sV.jsx)(ZV.b, {
-                     text: [{
-                       icon: "Leaf Bed"
-                     }]
+                 className: "SectionBody",
+                 children: [(0, YU.jsx)(eU.d, {
+                   label: "general:description",
+                   className: "CustomLobbyDescription",
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)(DU.d, {
+                     onValueChange: (UU, oU) => {
+                       iU("description", UU)
+                     },
+                     maxLength: 100,
+                     defaultValue: uU.listedOptions.description
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L116-L123` → after: `L323-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L323-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L323-L335) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L116-L123)

```diff
-                 }), (0, sV.jsx)("div", {
-                   className: TV()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 2 === lV
-                   }),
-                   children: (0, sV.jsx)(ZV.b, {
-                     text: [{
-                       icon: "Red Bed"
-                     }]
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "general:color",
+                   circleInfoText: "customLobby:lobbyColorDescription",
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)("div", {
+                     className: "OtherInput",
+                     children: (0, YU.jsx)("input", {
+                       type: "color",
+                       value: uU.listedOptions.color,
+                       onChange: UU => {
+                         iU("color", UU.target.value)
+                       }
+                     })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L125-L132` → after: `L337-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L337-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L337-L346) · [Before (L125-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L125-L132)

```diff
-                 }), (0, sV.jsx)("div", {
-                   className: TV()("SleepingOverlayBedIcon", {
-                     SleepingOverlayBedIconActive: 3 === lV
-                   }),
-                   children: (0, sV.jsx)(ZV.b, {
-                     text: [{
-                       icon: "Red Strongbed"
-                     }]
+                 }), (0, YU.jsx)(eU.d, {
+                   label: "general:emojis",
+                   circleInfoText: "customLobby:lobbyEmojisDescription",
+                   disabled: "Enter" !== zU,
+                   children: (0, YU.jsx)(DU.d, {
+                     onValueChange: (UU, oU) => {
+                       iU("emojis", UU)
+                     },
+                     maxLength: 6,
+                     defaultValue: uU.listedOptions.emojis
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L138` → after: `L437-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L437-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L437-L474) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L138)

```diff
-         })
+         }), (0, YU.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, YU.jsx)(hU.l, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: "Enter" !== zU,
+             onClick: () => {
+               !async function() {
+                 if ("Enter" === zU) {
+                   vU("Loading"), gU("");
+                   try {
+                     await TU.d.createCustomLobby(uU), vU("Success")
+                   } catch (UU) {
+                     gU(UU.message), console.error(UU.message), vU("Enter")
+                   }
+                 }
+ ... (22 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L141` → after: `L477-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L477-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L477-L488) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L141)

```diff
-     const CV = (0, fV.memo)((function(VV) {
+   },
+   39072: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(68),
+       VU = yU(5951),
+       kU = yU(1548);
+ 
+     function MU(UU) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L143-L151` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L490) · [Before (L143-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L143-L151)

```diff
-         children: XV,
-         restedEffect: PV,
-         aZ: tV,
-         setChosenRestedEffect: pV
-       } = VV;
-       return PV === tV ? (0, sV.jsx)(cV.k, {
-         onClick: VV => {
-           VV.stopPropagation()
-         },
+         locked: oU,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L153-L156` → after: `L492-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L492-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L492-L501) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L153-L156)

```diff
-       }) : (0, sV.jsx)(cV.e, {
-         onClick: VV => {
-           pV(PV), VV.stopPropagation()
-         },
+       } = UU;
+       const qU = (0, DU.useRef)(null),
+         MU = (0, VU.g)(qU, "y");
+       return (0, kU.jsx)("div", {
+         ref: qU,
+         className: RU()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: MU.before,
+           CreateCustomLobbyBodyMoreBelow: MU.after
+         }),
+         "data-pad-ignore": oU || void 0,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L159` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L504) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L159)

```diff
-     }))
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L161` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L506) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L161)

```diff
-   43878: (VV, XV, PV) => {
+   39056: (UU, oU, yU) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L163` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L508-L509) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L163)

```diff
-       d: () => HV
+       d: () => nU,
+       e: () => hU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L165-L280` → after: `L511-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L511-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L511-L538) · [Before (L165-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L165-L280)

```diff
-     var tV = PV(24),
-       pV = PV(32),
-       fV = PV(5478),
-       IV = PV(396),
-       SV = PV(1949),
-       gV = PV(9911),
-       jV = PV(5498),
-       ZV = PV(10425),
-       cV = PV(9945),
-       bV = PV(9924),
-       kV = PV(9950),
-       LV = PV(1669),
-       TV = PV(1991),
-       wV = PV(9957),
-       nV = PV(10380),
-       eV = PV(10560),
- ... (100 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(1440),
+       VU = yU(1812),
+       kU = yU(5395),
+       MU = yU(6397),
+       ZU = yU(1548);
+ 
+     function nU(UU) {
+       let {
+         loading: oU,
+         schematics: yU,
+         onSchematicPicked: qU,
+         selectedSchematicIdList: RU = [],
+         disableAutoExport: MU
+       } = UU;
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L282-L283` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L540-L543) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L282-L283)

```diff
-           pressPicked: (VV, XV) => {
-             fV(VV, XV, [(0, gV.k)("menuConfirm"), (0, gV.k)("actionButton")], performance.now())
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             qU(UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L285-L319` → after: `L545-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L545-L553) · [Before (L285-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L285-L319)

```diff
-           release: () => {
-             PV.release(), tV(), (0, EV.c)(null), (0, EV.d)(!1)
-           }
-         }
-       };
-     var dV = PV(9896);
-     var aV = PV(43875),
-       iV = PV(10485),
-       zV = PV(3750),
-       uV = PV(9942),
-       vV = PV(10597);
-     var DV = PV(43868),
-       BV = PV(10599),
-       QV = PV(43887),
-       oV = PV(10585),
-       hV = PV(10488),
- ... (19 more removed lines; see GitHub link above)
+           isSelected: RU.includes(UU.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: UU.isAutoExported && MU,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, UU.schematicId)))]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L321-L427` → after: `L555-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L555-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L555-L582) · [Before (L321-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L321-L427)

```diff
-     var NV = PV(10385),
-       RV = PV(10451);
-     const MV = () => NV.d[(0, bV.j)().tapHoldTime].wheelMs,
-       AV = () => ((0, ZV.d)(), (0, RV.b)("controllerMenuKey")),
-       yV = (VV, XV, PV) => new KV((PV => {
-         const tV = VV.bodies();
-         return {
-           bodies: tV,
-           press: XV(tV, PV)
-         }
-       }), (VV => {
-         let {
-           bodies: XV,
-           press: tV
-         } = VV;
-         PV(XV, tV)
- ... (91 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
+           children: [(0, ZU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: VU("worldBuilder:schematicList")
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L430-L575` → after: `L591-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L591-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L591-L613) · [Before (L430-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L430-L575)

```diff
-           eX = (VV, XV) => {
-             const PV = (0, gV.k)("chat");
-             if ("off" === (0, bV.j)().quickChat) return void(VV.wasPressed(PV) && (cV.d.consumeButton(PV), pV.j.mZ(iV.b)));
-             const tV = mV.update(VV.wasPressed(PV), VV.isHeld(PV), XV, MV());
-             "tap" === tV || "hold" === tV && null === (0, TV.e)() ? pV.j.mZ(iV.b) : "hold" === tV && (cV.d.consumeButton(PV), pV.j.mZ(sV.m))
-           },
-           sX = (XV, PV) => {
-             ((VV, XV) => {
-               const PV = (0, eV.c)(),
-                 tV = (0, gV.k)("emoteWheel");
-               if ("wheel" === (0, bV.j)().emoteButton) return VV.wasPressed(tV) && (cV.d.consumeButton(tV), pV.j.mZ("requestEmoteWheelPadOpen", !0)), (0, eV.c)() !== PV;
-               const fV = VX.update(VV.wasPressed(tV), VV.isHeld(tV), XV, MV());
-               return "tap" === fV ? pV.j.mZ("requestEmoteRepeatLast") : "hold" === fV && (cV.d.consumeButton(tV), pV.j.mZ("requestEmoteWheelPadOpen", !1)), (0, eV.c)() !== PV
-             })(XV, PV) || eX(XV, PV), XV.wasPressed((0, gV.k)("inventory")) && (cV.d.consumeButton((0, gV.k)("inventory")), (0, SV.E)(AV(), "inventory", VV.hasFullInventory())), XV.wasPressed((0, gV.k)("pause")) && (cV.d.consumeButton((0, gV.k)("pause")), (0, jV.d)() === IV.m.SOC … [truncated]
-               if ("shop" === (0, uV.c)()) return pV.j.mZ(vV.k), void(0, SV.D)(VV, IV.m.SHOP, !0);
-               (0, SV.H)(VV, XV, (0, zV.s)())
- ... (130 more removed lines; see GitHub link above)
+           onClose: () => {
+             TU(null), RU()
+           }
+         })]
+       })
+     }
+ 
+     function hU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: qU
+       } = UU;
+       RU.NotificationProvider.showCustomPopup({
+         body: UU => (0, ZU.jsx)(TU, {
+           ownedSchematics: oU,
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L660` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L616) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L660)

```diff
-   43887: (VV, XV, PV) => {
+   39064: (UU, oU, yU) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L663` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L619) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L663)

```diff
-       e: () => tV
+       f: () => nU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L665` → after: `L621-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L621-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L621-L629) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L665)

```diff
-     const tV = VV => {
+     yU(68);
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(5995),
+       VU = yU(390),
+       kU = yU(1440),
+       MU = yU(1548);
+ 
+     function ZU(UU) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L667-L673` → after: `L631-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L631-L634) · [Before (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L667-L673)

```diff
-         mode: XV,
-         sneakHeld: PV,
-         sneakPressed: tV,
-         sneakTogglePressed: pV,
-         descending: fV,
-         canCrouch: IV,
-         toggled: SV
+         value: oU,
+         onChange: yU,
+         showAll: qU,
+         disabled: ZU = !1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L675-L704` → after: `L636-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L636-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L636-L702) · [Before (L675-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L675-L704)

```diff
-       return IV ? fV ? {
-         crouchHeld: PV,
-         toggled: !1
-       } : "hold" === XV ? {
-         crouchHeld: PV,
-         toggled: pV ? !SV : SV
-       } : {
-         crouchHeld: !1,
-         toggled: tV || pV ? !SV : SV
-       } : {
-         crouchHeld: !1,
-         toggled: !1
-       }
-     };
-     class pV {
-       constructor() {
- ... (14 more removed lines; see GitHub link above)
+       const {
+         t: nU
+       } = (0, kU.J)();
+       return (0, MU.jsxs)("div", {
+         className: RU()("BloxdForm GamemodeForm", {
+           BasicOptions: !qU
+         }),
+         children: [(0, MU.jsx)("div", {
+           className: "SectionTitle",
+           children: nU("classic:defaultGamemode")
+         }), (0, MU.jsx)("div", {
+           className: "SectionBody",
+           children: DU.I.map((UU => qU || (0, DU.y)(UU) ? (0, MU.jsx)("button", {
+             type: "button",
+             className: RU()("WorldGamemode", {
+               Selected: oU === UU
+ ... (51 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L707-L802` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/271.js#L705) · [Before (L707-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/271.js#L707-L802)

```diff
-   43859: (VV, XV, PV) => {
-     PV(10599)
-   },
-   43865: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => sV
-     });
-     var tV = PV(32),
-       pV = PV(10536),
-       fV = PV(10552),
-       IV = PV(9911),
-       SV = PV(9945),
-       gV = PV(9924),
-       jV = PV(43868),
-       ZV = PV(43875),
-       cV = PV(9957),
- ... (80 more removed lines; see GitHub link above)
+   39050: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   41402: (VV, XV, PV) => {
+   39056: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       c: () => LV
+       d: () => nU,
+       e: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L607` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L9-L15) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L607)

```diff
-     var tV = PV(219),
-       pV = PV(40541);
-     const fV = 1.2,
-       IV = {
-         poseRig: "golem",
-         physicsBodyDimensions: {
-           width: .5,
-           height: 2.5
-         },
-         hitBoxDimensions: {
-           width: 2.2,
-           height: 2.8
-         },
-         eyeHeight: 2.3,
-         rideHeight: 2.3,
-         pg: .5,
- ... (584 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(1440),
+       VU = yU(1812),
+       kU = yU(5395),
+       MU = yU(6397),
+       ZU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L610` → after: `L18-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L18-L51) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L610)

```diff
-       return kV[VV]
+       let {
+         loading: oU,
+         schematics: yU,
+         onSchematicPicked: qU,
+         selectedSchematicIdList: RU = [],
+         disableAutoExport: MU
+       } = UU;
+       const {
+         t: nU
+       } = (0, DU.J)();
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicList",
+         children: [oU && (0, ZU.jsx)(VU.b, {}), !oU && 0 === yU.length && (0, ZU.jsx)("div", {
+           className: "NoSchematicsText",
+           children: nU("worldBuilder:noSavedSchematic")
+         }), !oU && yU.map((UU => (0, ZU.jsx)(kU.d, {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L612-L774` → after: `L53-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L53-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L53-L111) · [Before (L612-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L612-L774)

```diff
-   },
-   39948: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => tV
-     });
-     const tV = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (147 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       let {
+         ownedSchematics: oU,
+         currentWorldSchematicId: yU,
+         onClose: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       return (0, ZU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
+           children: [(0, ZU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: VU("worldBuilder:schematicList")
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L777-L779` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L114-L116) · [Before (L777-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L777-L779)

```diff
-   40543: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => IV
+   55942: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       runClientGameMessage: () => QU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L781` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L118-L123) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L781)

```diff
-     var tV = PV(420),
+     var qU = yU(2861),
+       RU = yU(2895),
+       DU = yU(1667),
+       VU = yU(39056),
+       kU = yU(6440),
+       MU = yU(1350),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L783-L786` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L125-L131) · [Before (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L783-L786)

```diff
-       fV = PV(2263);
-     let IV;
-     var SV, gV, jV, ZV, cV, bV, kV, LV, TV;
-     const wV = [217, 0, 1, 181, "c", "a", 141, 34, "e", 139, "d", 8, 255, "length", "f", 60, 183, "i", "undefined", void 0, 2, 33, 3, 63, 6, "fromCodePoint", 7, 12, "push", 121, 160, 114, 222, 9, "g", 91, 5, 8191, 88, 13, 14, 4, "h", 244, 11, 109, !1, 80, 152, 40, 170, 188, 229,  … [truncated]
+       nU = yU(68),
+       TU = yU(1687),
+       hU = yU(1799),
+       PU = yU(411),
+       pU = yU(1440),
+       mU = yU(1721),
+       CU = yU(1548);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L788-L800` → after: `L133-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L133-L194) · [Before (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L788-L800)

```diff
-     function nV(...VV) {
-       return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
-         for (WV(VV[wV[13]] = wV[2], VV[wV[5]] = '103|^BxqM!@/]X{}b&.4<8pdeWSO*Vc$jzmNahn+Zr)EUR,FTk>97wJ~2(Af#L6"_s`ivolKuG?:Yy=%DgC5QtIPH[;', VV[wV[0]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[0]].length, VV[wV[10]] = [], VV[wV[8]] = wV[1], VV[wV[9]] = wV[1], VV[-wV[7]] = -wV … [truncated]
-           if (VV[wV[6]] = VV[wV[5]].indexOf(VV[wV[0]][VV[wV[3]]]), VV[wV[6]] !== -wV[2])
-             if (VV[-wV[7]] < wV[1]) VV[-wV[7]] = VV[wV[6]];
-             else {
-               WV(VV[-wV[7]] += VV[wV[6]] * wV[35], VV[wV[8]] |= VV[-wV[7]] << VV[wV[9]], VV[wV[9]] += (VV[-wV[7]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
-               do {
-                 WV(VV[wV[10]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[wV[9]] -= wV[11])
-               } while (VV[wV[9]] > wV[26]);
-               VV[-wV[7]] = -wV[2]
-             } return VV[-wV[7]] > -wV[2] && VV[wV[10]].push((VV[wV[8]] | VV[-wV[7]] << VV[wV[9]]) & wV[12]), eV(VV[wV[10]])
-       }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
+     function wU(UU) {
+       let {
+         onFilePicked: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, pU.J)(), [qU, RU] = (0, nU.useState)(null), {
+         getRootProps: DU,
+         getInputProps: VU,
+         isDragActive: MU
+       } = (0, kU.e)({
+         onDrop: UU => {
+           UU.length > 0 && RU(UU[0])
+         },
+         useFsAccessApi: !1
+       }), TU = qU && qU.size > 1024 * PU.Jd;
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L803-L804` → after: `L197-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L197-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L197-L238) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L803-L804)

```diff
-     function eV(...VV) {
-       return VV[wV[13]] = wV[2], typeof ZV !== wV[18] && ZV ? (new ZV).decode(new cV(VV[wV[1]])) : typeof bV !== wV[18] && bV ? bV.from(VV[wV[1]]).toString("utf-8") : TV(VV[wV[1]])
+     function KU(UU) {
+       let {
+         ownedSchematics: oU,
+         onClose: yU,
+         onChosenPreset: qU,
+         onChosenFile: RU
+       } = UU;
+       const {
+         t: DU
+       } = (0, pU.J)();
+       return (0, CU.jsxs)(CU.Fragment, {
+         children: [(0, CU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: DU("worldBuilder:loadSchematic")
+         }), (0, CU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+ ... (26 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L807-L821` → after: `L245-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L245-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L245-L305) · [Before (L807-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L807-L821)

```diff
-     function sV(...VV) {
-       if (VV[wV[13]] = wV[22], VV[wV[1]] === function(...VV) {
-           return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
-             for (WV(VV[wV[13]] = wV[2], VV[wV[32]] = '7HUkfmVrpe[5*!91q]uhAs%l#2.b6O3/Q;"Ga$8^PZ<MnD=F|vzi+d:c_~x@NY}{B?>EJ4)Ww`TK0X,oIjRSCgt&L(y', VV[-wV[30]] = "" + (VV[wV[1]] || ""), VV[wV[22]] = VV[-wV[30]].length, VV[wV[41]] = [], VV[wV[36]] = wV[1], VV[wV[24]] = wV[1], VV[w … [truncated]
-               if (VV[wV[33]] = VV[wV[32]].indexOf(VV[-wV[30]][VV[wV[31]]]), VV[wV[33]] !== -wV[2])
-                 if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
-                 else {
-                   WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[wV[24]], VV[wV[24]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
-                   do {
-                     WV(VV[wV[41]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[wV[24]] -= wV[11])
-                   } while (VV[wV[24]] > wV[26]);
-                   VV[wV[34]] = -wV[2]
-                 } return VV[wV[34]] > -wV[2] && VV[wV[41]].push((VV[wV[36]] | VV[wV[34]] << VV[wV[24]]) & wV[12]), eV(VV[wV[41]])
-           }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
-         }(75) + wV[88]) return VV[wV[2]] + VV[wV[20]]
+     function rU(UU) {
+       var oU;
+       let {
+         ownedSchematics: yU,
+         onClose: qU,
+         onChosenEdit: RU,
+         onChosenNew: DU,
+         onChosenDownload: kU
+       } = UU;
+       const {
+         t: MU
+       } = (0, pU.J)(), [ZU, TU] = (0, nU.useState)("choose"), [PU, mU] = (0, nU.useState)(null), [wU, KU] = (0, nU.useState)(null);
+       return (0, CU.jsxs)(CU.Fragment, {
+         children: [(0, CU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: MU("worldBuilder:saveSchematic")
+ ... (45 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L824-L875` → after: `L308-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L308-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L308-L322) · [Before (L824-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L824-L875)

```diff
-     function YV() {}
-     WV(SV = {}, gV = ["Yf/jJw8r$8ulPK^eOd*VGo]lN(_`:nJmLfS:mN].j}|Ca5]<:v#@", "[m.j>QgX/sFe0", "QR5SI=rog}52xB/", "4,zjWZZ]I4*eGa`chTOuG(;7BAgpCogZ", '|"FJa=5X1(~D#a:Sv!=*Am%tN!w`v|EnIGC9C=G(!s;?:|', "G/!OSJoq1(,*jF5rChfwCac7X`Bv!hS)y<,^=?1", "[RL*N=pAcf5yQfwN[1", "ShM!7Ch:Y{Kl%F … [truncated]
-       WV(VV[wV[13]] = wV[1], VV[wV[8]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], VV[wV[14]] = wV[19], VV[-wV[15]] = []);
-       try {
-         WV(VV[wV[14]] = Object, VV[-wV[15]][wV[28]]("".__proto__.constructor.name))
-       } catch (gV) {}
-       VV: for (VV[-wV[16]] = wV[1]; VV[-wV[16]] < VV[wV[8]][wV[13]]; VV[-wV[16]]++) try {
-         for (VV[wV[14]] = VV[wV[8]][VV[-wV[16]]](), VV[wV[17]] = wV[1]; VV[wV[17]] < VV[-wV[15]][wV[13]]; VV[wV[17]]++)
- ... (36 more removed lines; see GitHub link above)
+     function aU(UU) {
+       let {
+         type: oU,
+         prepopName: yU,
+         ownedSchematics: qU,
+         onSubmit: RU,
+         onBack: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, pU.J)(), [kU, MU] = (0, nU.useState)(""), [TU, PU] = (0, nU.useState)(""), [mU, wU] = (0, nU.useState)(null), [KU, FU] = (0, nU.useState)(!0), rU = UU => {
+         var RU;
+         UU = null !== (RU = UU) && void 0 !== RU ? RU : kU;
+         const DU = (0, sU.nb)(UU, "new" === oU || "existing" === oU && UU !== yU);
+         return DU ? (wU(VU(DU.translationKey, DU.params)), !1) : "new" === oU && qU.find((oU => oU.name === UU)) ? (wU(VU("worldBuilder:schematicAlreadyExists")), !1) : (wU(null), !0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L877-L879` → after: `L324-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L324-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L324-L389) · [Before (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L877-L879)

```diff
- 
-     function WV() {
-       WV = function() {}
+       return (0, CU.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, CU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: VU("general:name")
+         }), (0, CU.jsx)(eU.d, {
+           className: ZU()("SaveSchematicName", {
+             Error: mU
+           }),
+           forcedText: yU,
+           onValueChange: UU => {
+             MU(UU), rU(UU)
+           },
+           placeholderText: VU("worldBuilder:schematicNamePlaceholder"),
+           maxLength: sU.db
+         }), (0, CU.jsx)("h2", {
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L881-L1126` → after: `L391-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L391-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L391-L472) · [Before (L881-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L881-L1126)

```diff
-     IV = (VV, XV, PV, tV, IV, jV, ZV, cV) => {
-       function bV(...VV) {
-         return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
-           for (WV(VV[wV[13]] = wV[2], VV[wV[52]] = 'muDeoTZEpM7KAJ}_j6fYdwhx^?:BRr|[&2#U{=F;(ab.V%X+LG]CnyOc1vkI3sN*P4~gWSltH/08`qQ,<i$z5>9@")!', VV[wV[20]] = "" + (VV[wV[1]] || ""), VV[-wV[51]] = VV[wV[20]].length, VV[wV[10]] = [], VV[wV[8]] = wV[1], VV[wV[24]] = wV[1], VV[wV[26 … [truncated]
-             if (VV[-wV[53]] = VV[wV[52]].indexOf(VV[wV[20]][VV[wV[50]]]), VV[-wV[53]] !== -wV[2])
-               if (VV[wV[26]] < wV[1]) VV[wV[26]] = VV[-wV[53]];
-               else {
-                 WV(VV[wV[26]] += VV[-wV[53]] * wV[35], VV[wV[8]] |= VV[wV[26]] << VV[wV[24]], VV[wV[24]] += (VV[wV[26]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
-                 do {
-                   WV(VV[wV[10]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[wV[24]] -= wV[11])
-                 } while (VV[wV[24]] > wV[26]);
-                 VV[wV[26]] = -wV[2]
-               } return VV[wV[26]] > -wV[2] && VV[wV[10]].push((VV[wV[8]] | VV[wV[26]] << VV[wV[24]]) & wV[12]), eV(VV[wV[10]])
-         }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
-       }
-       nV(wV[90]) + "5" in YV && function(...VV) {
- ... (230 more removed lines; see GitHub link above)
+     var OU = yU(1449),
+       JU = yU(2105),
+       GU = yU(39702),
+       YU = yU(1377);
+ 
+     function QU(UU, oU) {
+       if ("devDownloadJson" !== UU) ! function(UU, oU) {
+         const yU = OU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, DU.d)().websocketUrl);
+         let kU = !1;
+         const MU = async (UU, oU) => {
+           if (kU) return;
+           kU = !0;
+           const {
+             gameNameWithVariation: qU,
+             lobbyName: VU
+           } = (0, DU.d)(), MU = {
+ ... (66 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L1128-L1130` → after: `L474-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L474-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L474-L515) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L1128-L1130)

```diff
- 
-           function NV(...VV) {
-             return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = JV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === UU) ! function(UU) {
+           let {
+             ownedSchematics: oU,
+             onChosenFile: yU,
+             onChosenPreset: qU,
+             onClose: RU
+           } = UU;
+           TU.NotificationProvider.showCustomPopup({
+             body: UU => (0, CU.jsx)(KU, {
+               ownedSchematics: oU,
+               onChosenFile: yU,
+               onChosenPreset: qU,
+               onClose: UU
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+ ... (26 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L1132-L1141` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L517-L522) · [Before (L1132-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L1132-L1141)

```diff
- 
-           function RV(...VV) {
-             WV(VV[wV[13]] = wV[1], VV[wV[57]] = function(...XV) {
-               return WV(XV[wV[13]] = wV[20], XV[wV[20]] = [], XV[wV[87]] = XV[wV[1]].length, XV[wV[1]].sort(((VV, XV) => VV - XV)), VV[wV[4]](XV[wV[20]], [], wV[1], XV[wV[87]], XV[wV[1]], XV[wV[2]])), XV[wV[20]]
-             }, VV[wV[4]] = function(...XV) {
-               if (WV(XV[wV[13]] = wV[24], XV[wV[5]] = wV[62]), !(XV[wV[36]] < wV[1])) {
-                 if (XV[wV[36]] === wV[1]) return XV[wV[1]].push(XV[wV[2]]);
-                 for (XV[wV[50]] = XV[wV[20]]; XV[wV[50]] < XV[wV[22]] && !(XV[wV[41]][XV[wV[50]]] > XV[wV[36]]); XV[wV[50]]++) XV[wV[50]] > XV[wV[20]] && XV[wV[41]][XV[wV[50]]] === XV[wV[41]][XV[wV[50]] - wV[2]] || WV(XV[wV[5]] = Array.from(XV[wV[2]]), XV[wV[5]].push(XV[wV[41]][X … [truncated]
-               }
-             }, console.log(VV[wV[57]]))
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, VU.e)({
+           ownedSchematics: Array.isArray(oU) ? oU : oU.schematics,
+           currentWorldSchematicId: Array.isArray(oU) ? null : oU.currentWorldSchematicId,
+           onClose: () => {
+             MU("cancel", {})
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L1143-L1145` → after: `L524-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L524-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/272.js#L524-L542) · [Before (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/272.js#L1143-L1145)

```diff
-           NV(wV[83]) + "V" in YV && RV(), pV()[NV(156)](UV, UV, lV, GV)
-         }
-         WV(aV = (wV[1], fV.u)(aV, 1, Math[QV(wV[113])](wV[2], Math[QV(wV[87])](wV[1], -qV, wV[2] - hV / jV))), pV()[QV(158)](UV, UV, EV))
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
+           var ZU;
+           const UU = null !== (ZU = oU.schematic) && void 0 !== ZU ? ZU : oU;
+           (0, FU.l)({
+             schematic: UU,
+             inSourceWorld: UU.schematicId === oU.currentWorldSchematicId,
+             presetGameCategory: (0, GU.j)(),
+             onClose: () => {
+               MU("cancel", {})
+             }
+           })
+         } else console.error(`Unknown plugin message type ${UU}`)
+       }(UU, oU);
+       else {
+         const UU = JSON.stringify(oU.data, null, 2);
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [64, 273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L135) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   43132: (VV, XV, PV) => {
+   41525: (UU, oU, yU) => {
+     var qU = {
+       "./combat_1.png": 41532,
+       "./dungeon_crumbling_crypt.png": 41538,
+       "./dungeon_frozen_hollow.png": 41544,
+       "./dungeon_wildwood_grove.png": 41553,
+       "./dungeons.png": 41560,
+       "./farming_1.png": 41569,
+       "./fishing_1.png": 41575,
+       "./hub.png": 41582,
+       "./island.png": 41591,
+       "./mining_1.png": 41594,
+       "./mining_1_bridge.png": 41598,
+       "./mining_1_gallery.png": 41607,
+       "./mining_1_hollow.png": 41613,
+       "./mining_1_village.png": 41616
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L10` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L137) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L10)

```diff
-       getBlockFaces: () => bV,
-       getIngameIconUrl: () => TV,
-       getItemIconUrl: () => LV,
-       getItemTextureUrl: () => kV,
-       getParticleTextureUrl: () => wV
+       default: () => xk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L18` → after: `L139-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L139-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L139-L6904) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L12-L18)

```diff
-     var tV = PV(5768),
-       pV = PV(39921),
-       fV = PV(11057),
-       IV = PV(4993);
-     const SV = new Set,
-       gV = new Set;
-     let jV = null;
+     var qU = yU(41408);
+     const RU = "island";
+     var DU = yU(41463);
+ 
+     function VU(UU, oU, yU) {
+       const qU = "local" === oU,
+         VU = UU.background,
+         MU = oU => VU ? (0, DU.e)(oU[0] - UU.mapOrigin[0], oU[2] - UU.mapOrigin[2], VU.bounds) : [50, 50],
+         ZU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
+           var oU, qU;
+           return {
+             id: UU.id,
+             name: yU(UU.visited && UU.nameKey ? null !== (oU = UU.mapLabelKey) && void 0 !== oU ? oU : UU.nameKey : "skyblockGame:mapUnknown"),
+             icon: UU.visited && null !== (qU = UU.icon) && void 0 !== qU ? qU : "unknown",
+             visited: UU.visited,
+             current: !1,
+ ... (6750 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L23` → after: `L6907-L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6907-L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L6907-L6925) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L21-L23)

```diff
-       SV.has(VV) || (SV.add(VV), gV.add(VV), jV ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${gV.size} names`, [...gV]), gV.clear(), jV = null
-       }), 1e3))
+       let {
+         itemName: oU,
+         amount: yU,
+         owned: qU
+       } = UU;
+       return (0, PR.jsxs)("span", {
+         className: RR()("SmugglerPackPrice", {
+           Short: yU > qU
+         }),
+         children: [(0, PR.jsx)("span", {
+           className: "SmugglerPackPriceIcon",
+           children: (0, PR.jsx)(MR.d, {
+             itemName: oU,
+             amount: 0
+           })
+         }), (0, PR.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L27-L31` → after: `L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L6929) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L27-L31)

```diff
-       try {
-         return (0, fV.getDefaultTexture)(VV, XV).url
-       } catch {
-         return ZV(VV), null
-       }
+       return oU.justBought ? UU.justBought : oU.soldOut ? UU.soldOut : UU.buy
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L35-L37` → after: `L6933-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6933-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L6933-L7832) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L35-L37)

```diff
-       var XV, PV;
-       const fV = pV.q[VV];
-       if (!fV || fV.itemTexture || !fV.textureInfo) return null;
+       let {
+         keys: oU,
+         deal: yU,
+         pending: qU,
+         boughtCount: RU,
+         onBuy: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, TR.J)(), kU = function(UU) {
+         return UU.prices.every((UU => {
+           let {
+             amount: oU,
+             owned: yU
+           } = UU;
+           return oU <= yU
+ ... (884 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L39-L49` → after: `L7834-L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L7834-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L7834-L7857) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L39-L49)

```diff
-         textureInfo: SV,
-         texturePerSide: gV
-       } = fV, jV = VV => {
-         return "string" === typeof(XV = gV && Array.isArray(SV) ? SV[gV[VV]] : SV) ? cV(XV, IV.h.BLOCK) : XV && "object" === typeof XV && "animTextures" in XV ? cV((0, tV.l)(XV), IV.h.BLOCK) : null;
-         var XV
-       }, ZV = jV(2);
-       return ZV ? {
-         top: ZV,
-         left: null !== (XV = jV(4)) && void 0 !== XV ? XV : ZV,
-         right: null !== (PV = jV(0)) && void 0 !== PV ? PV : ZV
-       } : null
+         t: qU
+       } = (0, TR.J)(), RU = (0, hR.l)(vq, oU.getSnapshot()), DU = RU.islands.find((UU => UU.id === yU));
+       if (!RU.enabled || void 0 === DU) return null;
+       const VU = qU("skyblockGame:regularsOpen");
+       return (0, PR.jsxs)("button", {
+         type: "button",
+         className: "SkyblockRegularsStrip",
+         "aria-label": VU,
+         title: VU,
+         onClick: () => {
+           oU.openIsland(yU)
+         },
+         children: [(0, PR.jsx)("span", {
+           className: "SkyblockRegularsStripTitle",
+           children: qU("skyblockGame:regularsTitle")
+         }), DU.regulars.map((UU => (0, PR.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L54-L55` → after: `L7862-L8237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L7862-L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L7862-L8237) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L54-L55)

```diff
-       const PV = pV.q[VV];
-       return cV(null !== (XV = null === PV || void 0 === PV ? void 0 : PV.itemTexture) && void 0 !== XV ? XV : "string" === typeof(null === PV || void 0 === PV ? void 0 : PV.textureInfo) ? PV.textureInfo : VV, IV.h.ITEM)
+       let {
+         controller: yU
+       } = UU;
+       const qU = (0, hR.l)(vq, yU.getSnapshot()),
+         {
+           t: RU
+         } = (0, TR.J)(),
+         DU = aR();
+       if (!qU.enabled) return null;
+       const VU = null !== (oU = qU.islands.find((UU => UU.id === qU.selected))) && void 0 !== oU ? oU : null;
+       return (0, PR.jsx)(lR.e, {
+         show: qU.open,
+         close: yU.dismiss,
+         togglePointerLock: !1,
+         className: "SkyblockSkillsOverlay",
+         children: (0, PR.jsxs)("section", {
+ ... (360 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L60` → after: `L8242-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L8242-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L8242-L9317) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L60)

```diff
-       return pV.q[VV] ? null !== (XV = null === (PV = bV(VV)) || void 0 === PV ? void 0 : PV.top) && void 0 !== XV ? XV : kV(VV) : null
+       let {
+         controller: qU,
+         regulars: RU,
+         hiddenWaters: DU
+       } = UU;
+       const VU = (0, hR.l)(hq, qU.getSnapshot()),
+         kU = function(UU) {
+           return (0, hR.l)(Bq, UU.getSnapshot())
+         }(DU),
+         MU = (0, hR.l)(vq, RU.getSnapshot()),
+         {
+           t: ZU
+         } = (0, TR.J)(),
+         nU = aR();
+       if (!VU.enabled) return null;
+       const TU = null !== (oU = VU.pages.find((UU => UU.id === VU.selected))) && void 0 !== oU ? oU : null;
+ ... (1060 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L64` → after: `L9321-L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L9321-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L9321-L9526) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L64)

```diff
-       return cV(VV, IV.h.ICON)
+       let {
+         controller: oU
+       } = UU;
+       const yU = (0, hR.l)(Yq, oU.getSnapshot()),
+         {
+           t: qU
+         } = (0, TR.J)(),
+         RU = yU.chip;
+       if (!yU.enabled || null === RU) return null;
+       const DU = qU("skyblockGame:tideChartsChipLabel", {
+         island: RU.islandName,
+         lit: String(RU.lit),
+         ink: String(RU.ink)
+       });
+       return (0, PR.jsx)(VR.d, {
+         placement: "statBars",
+ ... (190 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L68-L71` → after: `L9530-L9915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L9530-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L9530-L9915) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L68-L71)

```diff
-       try {
-         return PV(5129)(`./${VV}.png`)
-       } catch {
-         return ZV(VV), null
+       let {
+         controller: oU
+       } = UU;
+       return (0, PR.jsxs)(PR.Fragment, {
+         children: [(0, PR.jsx)(AR, {
+           controller: oU.map,
+           navigation: oU.navigation
+         }), (0, PR.jsx)(xR, {
+           controller: oU.skills,
+           surface: "menu"
+         }), (0, PR.jsx)(BR, {
+           controller: oU.quests,
+           surface: "menu"
+         }), (0, PR.jsx)(sD, {
+           controller: oU.dungeons
+         }), (0, PR.jsx)(OD, {
+ ... (370 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L75` → after: `L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L10419) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L75)

```diff
-   39948: (VV, XV, PV) => {
+   41471: (UU, oU, yU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L77` → after: `L10421-L10422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10421-L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L10421-L10422) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L77)

```diff
-       e: () => tV
+       b: () => DU,
+       f: () => RU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L79-L235` → after: `L10424-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10424-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/273.js#L10424-L10455) · [Before (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/273.js#L79-L235)

```diff
-     const tV = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (141 more removed lines; see GitHub link above)
+     var qU = yU(411);
+     const RU = (0, qU._b)([0, 0, -1]),
+       DU = [{
+         name: "S",
+         bearing: (0, qU._b)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, qU._b)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: RU
+       }, {
+         name: "W",
+         bearing: (0, qU._b)([1, 0, 0])
+       }]
+   },
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L8)

```diff
-   39975: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => fV,
-       h: () => tV,
-       l: () => pV
+   39082: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => aU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10-L195` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L131) · [Before (L10-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L195)

```diff
-     const tV = 1 / 2.2,
-       pV = 2.2;
-     Math.sqrt(5);
-     let fV = .001
-   },
-   40003: (VV, XV, PV) => {
-     function tV(VV) {
-       return parseInt(VV.toString().replace(/\W/g, ""))
-     }
- 
-     function pV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(VV - XV) <= PV
-     }
- 
-     function fV(VV, XV, PV) {
- ... (170 more removed lines; see GitHub link above)
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1877),
+       VU = yU(1347),
+       kU = yU(996),
+       MU = yU(1440),
+       ZU = yU(1799),
+       nU = yU(1870),
+       TU = yU(5463),
+       hU = yU(1721),
+       PU = yU(5395),
+       pU = yU(4024),
+       mU = yU(1548);
+     const CU = 2;
+ 
+     function wU(UU) {
+ ... (108 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L227` → after: `L133-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L133-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/274.js#L133-L215) · [Before (L197-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/274.js#L197-L227)

```diff
-         if ("function" !== typeof tV) return null;
-         const pV = function() {
-           const tV = VV.length,
-             fV = pV.previous.apply(VV, arguments);
-           return PV(XV, tV), fV
-         };
-         return tV.next = pV, pV.previous = tV, VV[XV] = pV, () => {
-           const PV = pV.previous;
-           if (!PV) return;
-           const tV = pV.next;
-           tV ? (PV.next = tV, tV.previous = PV) : (PV.next = void 0, VV[XV] = PV), pV.next = void 0, pV.previous = void 0
-         }
-       }(VV, PV, XV)));
-       return () => {
-         for (const VV of PV) VV?.()
-       }
- ... (15 more removed lines; see GitHub link above)
+         return (0, mU.jsx)(FU, {
+           ...oU,
+           landscape: !0
+         }, oU.id)
+       }))
+     }
+     const sU = {
+       parkourPlace: [{
+         columnCount: 2
+       }, {
+         columnCount: 6
+       }, {
+         columnCount: 4
+       }, {
+         columnCount: 3
+       }, {
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L3)

```diff
- export const ids = [275, 282];
+ export const ids = [275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L5-L25)

```diff
-   41193: VV => {
-     VV.exports = function(VV) {
-       return null != VV && null != VV.constructor && "function" === typeof VV.constructor.isBuffer && VV.constructor.isBuffer(VV)
-     }
-   },
-   41176: (VV, XV, PV) => {
-     var tV = PV(41183),
-       pV = PV(41190),
-       fV = PV(41193);
-     PV.g.__TYPEDARRAY_POOL || (PV.g.__TYPEDARRAY_POOL = {
-       UINT8: pV([32, 0]),
-       UINT16: pV([32, 0]),
-       UINT32: pV([32, 0]),
-       INT8: pV([32, 0]),
-       INT16: pV([32, 0]),
-       INT32: pV([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   39105: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => rU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L27-L31` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L15) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L27-L31)

```diff
-     var IV = "undefined" !== typeof Uint8ClampedArray,
-       SV = PV.g.__TYPEDARRAY_POOL;
-     SV.UINT8C || (SV.UINT8C = pV([32, 0])), SV.BUFFER || (SV.BUFFER = pV([32, 0]));
-     var gV = SV.DATA,
-       jV = SV.BUFFER;
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(39118),
+       kU = yU(39131),
+       MU = yU(39140),
+       ZU = yU(39110);
+     const nU = new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L34-L37` → after: `L18-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L18-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L18-L26) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L34-L37)

```diff
-       if (VV) {
-         var XV = VV.length || VV.byteLength,
-           PV = tV.log2(XV);
-         gV[PV].push(VV)
+       const oU = `${UU.palette.join(",")}|${UU.pixels}`;
+       let yU = nU.get(oU);
+       if (void 0 === yU) {
+         const qU = document.createElement("canvas");
+         qU.width = ZU.i, qU.height = ZU.i;
+         const RU = qU.getContext("2d");
+         (0, VU.e)(UU).forEach(((UU, oU) => {
+           null !== UU && (RU.fillStyle = UU, RU.fillRect(oU % ZU.i, Math.floor(oU / ZU.i), 1, 1))
+         })), yU = qU.toDataURL(), nU.set(oU, yU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L42-L77` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L41) · [Before (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L42-L77)

```diff
-       VV = tV.nextPow2(VV);
-       var XV = tV.log2(VV),
-         PV = gV[XV];
-       return PV.length > 0 ? PV.pop() : new ArrayBuffer(VV)
-     }
- 
-     function bV(VV) {
-       return new Uint8Array(cV(VV), 0, VV)
-     }
- 
-     function kV(VV) {
-       return new Uint16Array(cV(2 * VV), 0, VV)
-     }
- 
-     function LV(VV) {
-       return new Uint32Array(cV(4 * VV), 0, VV)
- ... (20 more removed lines; see GitHub link above)
+       return PU.has(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L81-L82` → after: `L45-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L45-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L45-L63) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L81-L82)

```diff
-       return IV ? new Uint8ClampedArray(cV(VV), 0, VV) : bV(VV)
-     }
+       const oU = PU.get(UU);
+       if (!oU) return Promise.resolve(null);
+       let yU = pU.get(UU);
+       return yU || (yU = oU().catch((oU => (console.error(`Failed to load achievement icons for ${UU}`, oU), pU.delete(UU), null))), pU.set(UU, yU)), yU
+     }
+     const wU = new Map([
+       [ZU.cb, () => yU.e(339).then((() => yU(53851))).then((UU => UU.default))]
+     ]);
+     var KU = yU(1721),
+       FU = yU(1548);
+     const eU = (0, VU.g)({
+         palette: {
+           a: "#b9bdc8",
+           b: "#8a8f9e",
+           c: "#5d6272"
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L85-L242` → after: `L66-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L66-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L66-L83) · [Before (L85-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L85-L242)

```diff
-       return new DataView(cV(VV), 0, VV)
-     }
-     XV.free = function(VV) {
-       if (fV(VV)) jV[tV.log2(VV.length)].push(VV);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(VV) && (VV = VV.buffer), !VV) return;
-         var XV = VV.length || VV.byteLength,
-           PV = 0 | tV.log2(XV);
-         gV[PV].push(VV)
-       }
-     }, XV.freeUint8 = XV.freeUint16 = XV.freeUint32 = XV.freeInt8 = XV.freeInt16 = XV.freeInt32 = XV.freeFloat32 = XV.freeFloat = XV.freeFloat64 = XV.freeDouble = XV.freeUint8Clamped = XV.freeDataView = function(VV) {
-       ZV(VV.buffer)
-     }, XV.freeArrayBuffer = ZV, XV.freeBuffer = function(VV) {
-       jV[tV.log2(VV.length)].push(VV)
-     }, XV.malloc = function(VV, XV) {
-       if (void 0 === XV || "arraybuffer" === XV) return cV(VV);
- ... (142 more removed lines; see GitHub link above)
+       var oU;
+       const [yU, RU] = (0, qU.useState)(null);
+       return (0, qU.useEffect)((() => {
+         if (null === UU || lU.has(UU) || ! function(UU) {
+             return mU(UU) || wU.has(UU)
+           }(UU)) return;
+         let oU = !0;
+         return async function(UU) {
+           const oU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wU).get(UU),
+             [yU, qU] = await Promise.all([CU(UU), oU ? oU().catch((oU => (console.error(`Failed to load achievement art for ${UU}`, oU), null))) : null]);
+           if (oU && !qU || mU(UU) && !yU) return null;
+           if (!qU) return yU;
+           const RU = {
+             ...yU
+           };
+           for (const DU of Object.keys(qU)) RU[DU] = {
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L245` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L93) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L245)

```diff
-       }
+       }), [UU]), null === UU ? null : (null === yU || void 0 === yU ? void 0 : yU.scope) === UU ? yU.art : null !== (oU = lU.get(UU)) && void 0 !== oU ? oU : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L247-L289` → after: `L95-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L95-L140) · [Before (L247-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L247-L289)

```diff
- 
-     function ZV(VV, XV) {
-       tV.push([VV, XV])
-     }
-   },
-   41215: (VV, XV) => {
-     var PV = "d",
-       tV = "ax",
-       pV = "fp",
-       fV = "es",
-       IV = "rs",
-       SV = "re",
-       gV = "rb",
-       jV = "bs",
-       ZV = "be",
-       cV = "bb",
- ... (27 more removed lines; see GitHub link above)
+     const rU = (0, qU.memo)((function(UU) {
+       var oU;
+       let {
+         scope: yU,
+         id: qU,
+         locked: RU,
+         hidden: VU = !1,
+         silhouette: ZU = !1,
+         className: nU
+       } = UU;
+       const hU = sU(VU ? null : yU),
+         PU = null !== (oU = hU && Object.hasOwn(hU, qU) ? hU[qU] : null) && void 0 !== oU ? oU : eU,
+         pU = function(UU) {
+           return "svg" in UU
+         }(PU),
+         mU = VU ? null : function(UU, oU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L291-L413` → after: `L142-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L142-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L142-L159) · [Before (L291-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L291-L413)

```diff
-   41208: (VV, XV, PV) => {
-     VV.exports = function(VV, XV, PV, fV, ZV, KV, rV, WV, dV) {
-       ! function(VV, XV) {
-         var PV = 8 * pV.log2(XV + 1) * (VV + 1) | 0,
-           fV = pV.nextPow2(YV * PV);
-         CV.length < fV && (tV.free(CV), CV = tV.mallocInt32(fV));
-         var IV = pV.nextPow2(UV * PV);
-         lV.length < IV && (tV.free(lV), lV = tV.mallocDouble(IV))
-       }(VV, fV + rV);
-       var aV, iV = 0,
-         zV = 2 * VV;
-       EV(iV++, 0, 0, fV, 0, rV, PV ? 16 : 0, -1 / 0, 1 / 0), PV || EV(iV++, 0, 0, rV, 0, fV, 1, -1 / 0, 1 / 0);
-       for (; iV > 0;) {
-         var uV = (iV -= 1) * YV,
-           vV = CV[uV],
-           DV = CV[uV + 1],
- ... (107 more removed lines; see GitHub link above)
+   39149: (UU, oU, yU) => {
+     yU.d(oU, {
+       C: () => hU,
+       G: () => nU,
+       J: () => KU,
+       d: () => wU,
+       h: () => mU,
+       k: () => PU,
+       o: () => CU,
+       q: () => VU,
+       s: () => pU,
+       t: () => kU,
+       x: () => MU,
+       z: () => TU
+     });
+     var qU = yU(1922),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L415-L435` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L161-L162) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L415-L435)

```diff
-     function FV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
-       var ZV = 2 * VV,
-         cV = SV * ZV,
-         bV = gV[cV + XV];
-       VV: for (var kV = tV, LV = tV * ZV; kV < pV; ++kV, LV += ZV) {
-         var TV = IV[kV];
-         if (TV !== jV) {
-           var wV = fV[LV + XV],
-             nV = fV[LV + XV + VV];
-           if (!(bV < wV || nV < bV)) {
-             for (var eV = XV + 1; eV < VV; ++eV) {
-               wV = fV[LV + eV], nV = fV[LV + eV + VV];
-               var sV = gV[cV + eV],
-                 YV = gV[cV + eV + VV];
-               if (nV < sV || YV < wV) continue VV
-             }
- ... (5 more removed lines; see GitHub link above)
+     function VU(UU, oU) {
+       return UU(`achievements:set_${oU}`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L484-L493` → after: `L165-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L165-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L165-L179) · [Before (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L484-L493)

```diff
-     function fV(VV, XV, PV, tV, pV, fV) {
-       for (var IV = 2 * VV, SV = IV * (PV + 1) + XV, gV = PV + 1; gV < tV; ++gV, SV += IV)
-         for (var jV = pV[SV], ZV = gV, cV = IV * (gV - 1); ZV > PV && pV[cV + XV] > jV; --ZV, cV -= IV) {
-           for (var bV = cV, kV = cV + IV, LV = 0; LV < IV; ++LV, ++bV, ++kV) {
-             var TV = pV[bV];
-             pV[bV] = pV[kV], pV[kV] = TV
-           }
-           var wV = fV[ZV];
-           fV[ZV] = fV[ZV - 1], fV[ZV - 1] = wV
-         }
+     function kU(UU, oU, yU, qU) {
+       const kU = qU.filter((UU => {
+         var oU;
+         return (null === (oU = (0, RU.k)(UU)) || void 0 === oU ? void 0 : oU.scope) === yU
+       })).length;
+       if (yU === DU.cb) return 1 === kU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
+         count: kU.toLocaleString(oU)
+       });
+       const MU = VU(UU, yU);
+       return 1 === kU ? UU("achievements:toastBackfillOne", {
+         game: MU
+       }) : UU("achievements:toastBackfillMany", {
+         count: kU.toLocaleString(oU),
+         game: MU
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L513-L521` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L183-L189) · [Before (L513-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L513-L521)

```diff
-       for (var tV = 2 * (VV + 1), pV = VV + 1; pV <= XV; ++pV) {
-         for (var fV = PV[tV++], IV = PV[tV++], SV = pV, gV = tV - 2; SV-- > VV;) {
-           var jV = PV[gV - 2],
-             ZV = PV[gV - 1];
-           if (jV < fV) break;
-           if (jV === fV && ZV < IV) break;
-           PV[gV] = jV, PV[gV + 1] = ZV, gV -= 2
-         }
-         PV[gV] = fV, PV[gV + 1] = IV
+       const qU = yU.slice(0, 2).join(UU("achievements:toastTitlesSeparator")),
+         RU = yU.length - 2;
+       return {
+         named: qU,
+         more: RU > 0 ? UU("achievements:toastMoreTitles", {
+           count: RU.toLocaleString(oU)
+         }) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L526-L544` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L194-L199) · [Before (L526-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L526-L544)

```diff
-       XV *= 2;
-       var tV = PV[VV *= 2],
-         pV = PV[VV + 1];
-       PV[VV] = PV[XV], PV[VV + 1] = PV[XV + 1], PV[XV] = tV, PV[XV + 1] = pV
-     }
- 
-     function pV(VV, XV, PV) {
-       XV *= 2, PV[VV *= 2] = PV[XV], PV[VV + 1] = PV[XV + 1]
-     }
- 
-     function fV(VV, XV, PV, tV) {
-       XV *= 2, PV *= 2;
-       var pV = tV[VV *= 2],
-         fV = tV[VV + 1];
-       tV[VV] = tV[XV], tV[VV + 1] = tV[XV + 1], tV[XV] = tV[PV], tV[XV + 1] = tV[PV + 1], tV[PV] = pV, tV[PV + 1] = fV
-     }
- ... (3 more removed lines; see GitHub link above)
+       const qU = yU.amount.toLocaleString(oU);
+       return 1 === yU.amount ? UU(`achievements:reward_${yU.currency}_one`, {
+         count: qU
+       }) : UU(`achievements:reward_${yU.currency}_many`, {
+         count: qU
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L548-L789` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L203-L206) · [Before (L548-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L548-L789)

```diff
-       XV *= 2;
-       var tV = PV[VV *= 2],
-         pV = PV[XV];
-       return !(tV < pV) && (tV !== pV || PV[VV + 1] > PV[XV + 1])
-     }
- 
-     function gV(VV, XV, PV, tV) {
-       var pV = tV[VV *= 2];
-       return pV < XV || pV === XV && tV[VV + 1] < PV
-     }
- 
-     function jV(VV, ZV, cV) {
-       var bV = (ZV - VV + 1) / 6 | 0,
-         kV = VV + bV,
-         LV = ZV - bV,
-         TV = VV + ZV >> 1,
- ... (226 more removed lines; see GitHub link above)
+       let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
+       return yU <= 0 || null === (0, qU.f)(RU) ? null : UU("achievements:seasonPassXp", {
+         xp: yU.toLocaleString(oU)
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L793-L804` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L210-L212) · [Before (L793-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L793-L804)

```diff
-       VV[PV] = tV, XV[tV] = PV
-     }
-   },
-   41190: VV => {
-     function XV(VV, PV, tV) {
-       var pV = 0 | VV[tV];
-       if (pV <= 0) return [];
-       var fV, IV = new Array(pV);
-       if (tV === VV.length - 1)
-         for (fV = 0; fV < pV; ++fV) IV[fV] = PV;
-       else
-         for (fV = 0; fV < pV; ++fV) IV[fV] = XV(VV, PV, tV + 1);
+       const RU = nU(UU, oU, yU),
+         DU = null === RU ? [] : [RU];
+       for (const VU of qU) DU.push(ZU(UU, oU, VU));
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L854-L1092` → after: `L216-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L216-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L216-L226) · [Before (L854-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L854-L1092)

```diff
-       function cV() {
-         SV.multiComps.length && function(VV) {
-           for (var XV = 0; XV < VV.length; XV++) {
-             var {
-               entID: PV,
-               data: tV
-             } = VV[XV], pV = tV.hash[PV];
-             if (pV) {
-               for (var fV = 0; fV < pV.length; fV++) pV[fV] || (pV.splice(fV, 1), fV--);
-               0 === pV.length && (tV.remove(PV), SV.removals.push(tV))
-             }
-           }
-           VV.length = 0
-         }(SV.multiComps), SV.removals.length && function(VV) {
-           for (var XV = 0; XV < VV.length; XV++) {
-             VV[XV].flush()
- ... (223 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU, qU, RU) {
+       const DU = TU(UU, oU, yU, qU);
+       if (0 === DU.length) return null;
+       const kU = 1 === DU.length ? DU[0] : UU("achievements:claimAnd", {
+         first: DU.slice(0, -1).join(", "),
+         last: DU.at(-1)
+       });
+       return null === RU ? kU : UU("achievements:toastClaimIn", {
+         what: kU,
+         game: VU(UU, RU)
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1096-L1119` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L230) · [Before (L1096-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1096-L1119)

```diff
-       return VV.add(XV), VV
-     }
- 
-     function GV(VV, XV, PV, tV) {
-       var pV = -1,
-         fV = VV ? VV.length : 0;
-       for (tV && fV && (PV = VV[++pV]); ++pV < fV;) PV = XV(PV, VV[pV], pV, VV);
-       return PV
-     }
- 
-     function JV(VV) {
-       var XV = !1;
-       if (null != VV && "function" != typeof VV.toString) try {
-         XV = !!(VV + "")
-       } catch (PV) {}
-       return XV
- ... (8 more removed lines; see GitHub link above)
+       return UU(`achievements:difficulty_${oU}`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1123-L1199` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L234) · [Before (L1123-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1123-L1199)

```diff
-       return function(PV) {
-         return VV(XV(PV))
-       }
-     }
- 
-     function MV(VV) {
-       var XV = -1,
-         PV = Array(VV.size);
-       return VV.forEach((function(VV) {
-         PV[++XV] = VV
-       })), PV
-     }
-     var AV = Array.prototype,
-       yV = Function.prototype,
-       xV = Object.prototype,
-       HV = DV["__core-js_shared__"],
- ... (61 more removed lines; see GitHub link above)
+       return oU.hidden ? UU("achievements:secretTitle") : oU.definition.title
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1203-L1216` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L238-L240) · [Before (L1203-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1203-L1216)

```diff
-       var PV = MX(VV) || function(VV) {
-           return function(VV) {
-             return function(VV) {
-               return !!VV && "object" == typeof VV
-             }(VV) && AX(VV)
-           }(VV) && XX.call(VV, "callee") && (!jX.call(VV, "callee") || PX.call(VV) == fV)
-         }(VV) ? function(VV, XV) {
-           for (var PV = -1, tV = Array(VV); ++PV < VV;) tV[PV] = XV(PV);
-           return tV
-         }(VV.length, String) : [],
-         tV = PV.length,
-         pV = !!tV;
-       for (var IV in VV) !XV && !XX.call(VV, IV) || pV && ("length" == IV || GX(IV, tV)) || PV.push(IV);
-       return PV
+       return oU.hidden ? oU.definition.hint ? UU("achievements:secretHint", {
+         hint: oU.definition.hint
+       }) : "" : oU.definition.description
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1220-L1355` → after: `L244-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L244-L254) · [Before (L1220-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1220-L1355)

```diff
-       var tV = VV[XV];
-       XX.call(VV, XV) && RX(tV, PV) && (void 0 !== PV || XV in VV) || (VV[XV] = PV)
-     }
- 
-     function zX(VV, XV) {
-       for (var PV = VV.length; PV--;)
-         if (RX(VV[PV][0], XV)) return PV;
-       return -1
-     }
- 
-     function uX(VV, XV, PV, tV, pV, kV, eV) {
-       var aV;
-       if (tV && (aV = kV ? tV(VV, pV, kV, eV) : tV(VV)), void 0 !== aV) return aV;
-       if (!HX(VV)) return VV;
-       var iV = MX(VV);
-       if (iV) {
- ... (120 more removed lines; see GitHub link above)
+       const qU = UU(`achievements:rarity_${yU.tier}`);
+       if (yU.percent > 0 && yU.percent < .1) return UU("achievements:rarityUnderTenth", {
+         tier: qU
+       });
+       const RU = yU.percent < 1 ? 1 : 0;
+       return UU("achievements:rarityLine", {
+         tier: qU,
+         percent: (Math.floor(yU.percent * 10 ** RU) / 10 ** RU).toLocaleString(oU, {
+           maximumFractionDigits: RU
+         })
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1359-L1363` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L258-L262) · [Before (L1359-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1359-L1363)

```diff
-       var PV = VV.__data__;
-       return function(VV) {
-         var XV = typeof VV;
-         return "string" == XV || "number" == XV || "symbol" == XV || "boolean" == XV ? "__proto__" !== VV : null === VV
-       }(XV) ? PV["string" == typeof XV ? "string" : "hash"] : PV.map
+       return new Date(1e3 * oU).toLocaleDateString(UU, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1366-L1460` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L265-L270) · [Before (L1366-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1366-L1460)

```diff
-     function oX(VV, XV) {
-       var PV = function(VV, XV) {
-         return null == VV ? void 0 : VV[XV]
-       }(VV, XV);
-       return vX(PV) ? PV : void 0
-     }
-     KX.prototype.clear = function() {
-       this.__data__ = sX ? sX(null) : {}
-     }, KX.prototype.delete = function(VV) {
-       return this.has(VV) && delete this.__data__[VV]
-     }, KX.prototype.get = function(VV) {
-       var XV = this.__data__;
-       if (sX) {
-         var PV = XV[VV];
-         return PV === tV ? void 0 : PV
-       }
- ... (79 more removed lines; see GitHub link above)
+     function KU(UU, oU, yU) {
+       return UU("achievements:levelProgress", {
+         value: yU.xpIntoLevel.toLocaleString(oU),
+         target: yU.xpForNextLevel.toLocaleString(oU),
+         next: (yU.level + 1).toLocaleString(oU)
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1462-L1481` → after: `L272-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L272-L280) · [Before (L1462-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1462-L1481)

```diff
- 
-     function RX(VV, XV) {
-       return VV === XV || VV !== VV && XV !== XV
-     }(LX && qX(new LX(new ArrayBuffer(1))) != YV || TX && qX(new TX) != ZV || wX && qX(wX.resolve()) != kV || nX && qX(new nX) != TV || eX && qX(new eX) != eV) && (qX = function(VV) {
-       var XV = PX.call(VV),
-         PV = XV == bV ? VV.constructor : void 0,
-         tV = PV ? NX(PV) : void 0;
-       if (tV) switch (tV) {
-         case YX:
-           return YV;
-         case UX:
-           return ZV;
-         case CX:
-           return kV;
-         case lX:
-           return TV;
- ... (4 more removed lines; see GitHub link above)
+   },
+   39094: (UU, oU, yU) => {
+     const qU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, yU(1440).b)(qU)
+   },
+   39118: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU,
+       g: () => MU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1483` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L282-L285) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1483)

```diff
-     var MX = Array.isArray;
+     var qU = yU(39110);
+     const RU = ".",
+       DU = "#000000",
+       VU = qU.i - 2;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1485-L1501` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L287-L289) · [Before (L1485-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1485-L1501)

```diff
-     function AX(VV) {
-       return null != VV && function(VV) {
-         return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= pV
-       }(VV.length) && !xX(VV)
-     }
-     var yX = bX || function() {
-       return !1
-     };
- 
-     function xX(VV) {
-       var XV = HX(VV) ? PX.call(VV) : "";
-       return XV == gV || XV == jV
-     }
- 
-     function HX(VV) {
-       var XV = typeof VV;
- ... (1 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU) {
+       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
+       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1505-L1523` → after: `L293-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L293-L315) · [Before (L1505-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1505-L1523)

```diff
-       return AX(VV) ? aX(VV) : function(VV) {
-         if (!JX(VV)) return kX(VV);
-         var XV = [];
-         for (var PV in Object(VV)) XX.call(VV, PV) && "constructor" != PV && XV.push(PV);
-         return XV
-       }(VV)
-     }
-     VV.exports = function(VV) {
-       return uX(VV, !0, !0)
-     }
-   },
-   41382: VV => {
-     function XV(VV, XV, PV) {
-       for (var tV = VV.length, pV = -1 / 0, fV = 1 / 0, IV = 0; IV < tV; IV++) {
-         var SV = (PV[0][IV] - VV[IV]) / XV[IV],
-           gV = (PV[1][IV] - VV[IV]) / XV[IV];
- ... (3 more removed lines; see GitHub link above)
+       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
+       const oU = [DU],
+         yU = new Map;
+       for (const qU in UU.palette) {
+         const RU = UU.palette[qU].toLowerCase();
+         if (RU === DU) throw new Error("Item art has no pure black fill; the outline is the only black");
+         yU.set(qU, oU.length), oU.push(RU)
+       }
+       const MU = new Array(qU.i * qU.i).fill(-1);
+       for (let DU = 0; DU < VU; DU++)
+         for (let oU = 0; oU < VU; oU++) {
+           const VU = UU.grid[DU][oU];
+           if (VU === RU) continue;
+           const kU = yU.get(VU);
+           if (void 0 === kU) throw new Error(`Palette has no colour for "${VU}"`);
+           MU[(DU + 1) * qU.i + oU + 1] = kU
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1525-L1526` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L317-L319) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1525-L1526)

```diff
-         if (gV < pV || SV > fV) return 1 / 0;
-         SV > pV && (pV = SV), gV < fV && (fV = gV)
+       return {
+         palette: oU,
+         pixels: nU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L1544-L1547` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/275.js#L324-L325) · [Before (L1544-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/275.js#L1544-L1547)

```diff
-       for (var XV, PV, pV = 0, fV = VV.length, IV = 0; IV < VV.length;) {
-         for (XV = VV[IV], PV = 0; IV < fV && VV[IV] === XV;) ++IV, ++PV;
-         pV += tV.log2(PV) / 7 | 0, pV += tV.log2(XV >>> 0) / 7 | 0, pV += 2
-       }
+       const oU = [];
+       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276, 282, 286];
+ export const ids = [276];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   43565: (VV, XV, PV) => {
+   39127: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L7)

```diff
-       d: () => IV,
-       h: () => SV
+       b: () => kU,
+       c: () => ZU,
+       g: () => MU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L46` → after: `L10-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L10-L55) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L46)

```diff
-     var tV = PV(41666),
-       pV = PV(43358),
-       fV = PV(43544),
-       IV = {};
-     class SV {
-       constructor(VV) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
-       }
-       add(VV) {
-         const XV = VV.getSimpleName();
-         this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(t … [truncated]
-       }
-       remove(VV) {
-         for (const XV in this.attached) {
-           const PV = this.attached[XV];
-           if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
- ... (22 more removed lines; see GitHub link above)
+     var qU = yU(39110);
+ 
+     function RU(UU) {
+       return Number.isInteger(UU) && UU > 0 && UU <= qU.q
+     }
+ 
+     function DU(UU, oU, yU, DU) {
+       const VU = (0, qU.lb)(oU);
+       return void 0 === oU.reward || DU && RU(oU.reward) || VU.push(`reward must be an integer 1-${qU.q}, in a set with a reward`), (0, qU.fb)(UU) || VU.push(`id must match ${qU.l} and not be a prototype key`), oU.progress && (Object.hasOwn(yU, oU.progress.counter) || VU.push(`pr … [truncated]
+     }
+     const VU = function(UU) {
+         var oU, yU, VU, kU, MU;
+         const ZU = null !== (oU = UU.counters) && void 0 !== oU ? oU : {},
+           nU = function(UU) {
+             const oU = [],
+               yU = UU.scope === qU.cb;
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L48-L58` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L57-L59) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const XV in this.attached) this.attached[XV].detachControl(), VV && (this.attached[XV].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const VV in this.attached) {
-           const XV = this.attached[VV];
-           XV.checkInputs && (this.checkInputs = this._addCheckInputs(XV.checkInputs.bind(XV)))
+         if (nU.length > 0) {
+           const oU = `Invalid achievement set "${UU.scope}":\n${nU.join("\n")}`;
+           0, console.error(oU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L60-L69` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L61-L70) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(VV) {
-         const XV = {};
-         for (const PV in this.attached) {
-           const VV = this.attached[PV],
-             tV = pV.b.Serialize(VV);
-           XV[VV.getClassName()] = tV
+         return {
+           scope: UU.scope,
+           games: UU.games,
+           earnIn: null !== (VU = UU.earnIn) && void 0 !== VU ? VU : "publicLobbies",
+           seedVersion: null !== (kU = UU.seedVersion) && void 0 !== kU ? kU : null,
+           killsPerVictim: null !== (MU = UU.killsPerVictim) && void 0 !== MU ? MU : 3,
+           reward: hU,
+           launchedAt: UU.launchedAt,
+           counters: ZU,
+           achievements: PU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L71-L83` → after: `L72-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L72-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L72-L124) · [Before (L71-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L71-L83)

```diff
-         VV.inputsmgr = XV
-       }
-       parse(VV) {
-         const XV = VV.inputsmgr;
-         if (XV) {
-           this.clear();
-           for (const VV in XV) {
-             const PV = IV[VV];
-             if (PV) {
-               const tV = XV[VV],
-                 fV = pV.b.Parse((() => new PV), tV, null);
-               this.add(fV)
-             }
+       }({
+         scope: qU.cb,
+         games: qU.x,
+         launchedAt: "2026-11-12",
+         seedVersion: 2,
+         counters: {
+           games_played: {
+             maxPerMinute: 5,
+             publicOnly: !0
+           },
+           wins: {
+             maxPerMinute: 5,
+             counts: "matchResults"
+           },
+           losses: {
+             maxPerMinute: 5,
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L85-L90` → after: `L126-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L126-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L126-L139) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L85-L90)

```diff
-         } else
-           for (const PV in this.attached) {
-             const XV = IV[this.attached[PV].getClassName()];
-             if (XV) {
-               const tV = pV.b.Parse((() => new XV), VV, null);
-               this.remove(this.attached[PV]), this.add(tV)
+         },
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 public games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L93` → after: `L433-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L433-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L433-L450) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L93)

```diff
-       }
+         }
+       }),
+       kU = [{
+         set: VU,
+         loadIcons: () => yU.e(277).then((() => yU(54057))).then((UU => UU.globalAchievementIcons))
+       }],
+       MU = kU.map((UU => {
+         let {
+           set: oU
+         } = UU;
+         return oU.scope
+       }));
+ 
+     function ZU(UU, oU) {
+       var yU;
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L96` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L453) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L96)

```diff
-   43570: (VV, XV, PV) => {
+   39140: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L98` → after: `L455-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L455-L458) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L98)

```diff
-       c: () => tV.e
+       c: () => VU,
+       f: () => DU,
+       g: () => kU,
+       k: () => MU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L100-L101` → after: `L460-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L460-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L460-L480) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L100-L101)

```diff
-     var tV = PV(43573);
-     (0, tV.f)()
+     var qU = yU(39110);
+     const RU = /^custom_[A-Za-z0-9_-]{21}$/;
+ 
+     function DU(UU, oU) {
+       return `${UU}/${oU}`
+     }
+     const VU = DU(qU.cb, qU.o);
+ 
+     function kU(UU) {
+       return RU.test(UU)
+     }
+ 
+     function MU(UU) {
+       const oU = UU.indexOf("/"),
+         yU = UU.slice(0, oU),
+         RU = UU.slice(oU + 1);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L103` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L482) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L103)

```diff
-   43573: (VV, XV, PV) => {
+   39184: (UU, oU, yU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L106` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L485-L486) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L106)

```diff
-       f: () => bV
+       g: () => pU,
+       i: () => TU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L108-L191` → after: `L488-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L488-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L488-L499) · [Before (L108-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L108-L191)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(40089),
-       SV = PV(43582),
-       gV = PV(43549),
-       jV = PV(40011);
-     let ZV = (() => {
-         var VV;
-         let XV, PV, gV = SV.e,
-           jV = [],
-           ZV = [],
-           cV = [],
-           bV = [];
-         return VV = class extends gV {
-           constructor(VV, XV, PV, pV) {
- ... (68 more removed lines; see GitHub link above)
+     var qU = yU(36526);
+     const RU = !1,
+       DU = 12e3,
+       VU = 101,
+       kU = qU.d,
+       MU = (() => {
+         const UU = (DU / 1e3) ** (1 / (VU - 2)),
+           oU = 1e3 / kU,
+           yU = [0, 0];
+         for (let qU = 2; qU <= VU; qU++) yU.push(yU[qU - 1] + Math.round(oU * UU ** (qU - 2)) * kU);
+         return yU
+       })();
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L193-L194` → after: `L501-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L501-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L501-L548) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L193-L194)

```diff
-     function bV() {
-       cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
+     function ZU(UU) {
+       return UU < VU ? MU[UU + 1] - MU[UU] : DU
+     }
+ 
+     function nU(UU) {
+       return UU <= VU ? MU[Math.max(UU, 1)] : MU[VU] + (UU - VU) * DU
+     }
+ 
+     function TU(UU) {
+       let oU;
+       if (UU >= MU[VU]) oU = VU + Math.floor((UU - MU[VU]) / DU);
+       else
+         for (oU = 1; MU[oU + 1] <= UU;) oU++;
+       return {
+         level: oU,
+         xpIntoLevel: UU - nU(oU),
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L197-L205` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L551) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L197-L205)

```diff
-   40082: (VV, XV, PV) => {
-     PV.d(XV, {
-       Color3: () => tV.d,
-       c: () => tV.e
-     });
-     var tV = PV(40089);
-     (0, tV.h)()
-   },
-   40643: (VV, XV, PV) => {
+   39156: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L207` → after: `L553-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L553-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L553-L557) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L207)

```diff
-       d: () => pV
+       b: () => MU,
+       e: () => kU,
+       f: () => hU,
+       j: () => ZU,
+       m: () => PU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L209-L246` → after: `L559-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L559-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L559-L583) · [Before (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L209-L246)

```diff
-     var tV = PV(40651);
-     class pV {
-       static GetPlanes(VV) {
-         const XV = [];
-         for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
-         return pV.GetPlanesToRef(VV, XV), XV
-       }
-       static GetNearPlaneToRef(VV, XV) {
-         const PV = VV.m;
-         XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
-       }
-       static GetFarPlaneToRef(VV, XV) {
-         const PV = VV.m;
-         XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
-       }
-       static GetLeftPlaneToRef(VV, XV) {
- ... (22 more removed lines; see GitHub link above)
+     var qU = yU(236),
+       RU = yU(39140),
+       DU = yU(39110),
+       VU = yU(39160);
+     const kU = 3,
+       MU = 64,
+       ZU = 20,
+       nU = 64,
+       TU = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function hU() {
+       return {
+         unlocks: (0, qU.i)(),
+         claims: (0, qU.i)(),
+         counters: (0, qU.i)(),
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L250` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L596) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L250)

```diff
-   40651: (VV, XV, PV) => {
+   39131: (UU, oU, yU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L252` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L598-L599) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L252)

```diff
-       d: () => pV
+       e: () => VU,
+       g: () => kU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L254` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L601-L603) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L254)

```diff
-     var tV = PV(39969);
+     var qU = yU(39140),
+       RU = yU(39110),
+       DU = yU(39127);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L256-L315` → after: `L605-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L605-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L605-L611) · [Before (L256-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L256-L315)

```diff
-       constructor(VV, XV, PV, pV) {
-         this.normal = new tV.o(VV, XV, PV), this.d = pV
-       }
-       lfV() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let VV = this.normal.getHashCode();
-         return VV = 397 * VV ^ this.d, VV
-       }
- ... (44 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const oU = UU.filter((UU => UU.games === RU.x));
+         if (1 !== oU.length) throw new Error(`Expected one global achievement set, got ${oU.length}`);
+         this.globalSet = oU[0];
+         for (const yU of UU) this.add(yU);
+         for (const yU of this.setsByGame.values()) yU.sort(((UU, oU) => UU.games.length - oU.games.length))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L317-L319` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L613-L620) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L317-L319)

```diff
-       static FromPoints(VV, XV, PV) {
-         const tV = new pV(0, 0, 0, 0);
-         return tV.copyFromPoints(VV, XV, PV), tV
+       add(UU) {
+         if (this.setByScope.has(UU.scope) || (0, qU.g)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(UU.scope, UU), UU.games !== RU.x)
+           for (const yU of UU.games) {
+             var oU;
+             const qU = null !== (oU = this.setsByGame.get(yU)) && void 0 !== oU ? oU : [];
+             qU.push(UU), this.setsByGame.set(yU, qU)
+           }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L321-L323` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L622-L624) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L321-L323)

```diff
-       static FromPositionAndNormal(VV, XV) {
-         const PV = new pV(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(VV, XV, PV)
+       getAchievementSet(UU) {
+         var oU;
+         return null !== (oU = this.setByScope.get(UU)) && void 0 !== oU ? oU : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L325-L326` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L626-L628) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(VV, XV, PV) {
-         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
+       getAchievementSetsForGame(UU) {
+         var oU;
+         return null !== (oU = this.setsByGame.get(UU)) && void 0 !== oU ? oU : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L328-L330` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L630-L632) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
-         const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
-         return tV.o.Dot(PV, XV) + pV
+       getModeKey(UU) {
+         var oU, yU;
+         return null !== (oU = null === (yU = this.getAchievementSetsForGame(UU)[0]) || void 0 === yU ? void 0 : yU.scope) && void 0 !== oU ? oU : UU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L332-L354` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L634-L637) · [Before (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L332-L354)

```diff
-     }
-     pV._TmpMatrix = tV.b.Identity()
-   },
-   39964: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       Matrix: () => tV.b,
-       Quaternion: () => tV.f,
-       RegisterMathVector: () => tV.i,
-       TmpVectors: () => tV.l,
-       Vector2: () => tV.n,
-       hL: () => tV.o,
-       Vector4: () => tV.r
-     });
-     var tV = PV(39969);
-     (0, tV.i)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       getDefinition(UU) {
+         const oU = (0, qU.k)(UU),
+           yU = oU && this.getAchievementSet(oU.scope);
+         return yU && Object.hasOwn(yU.achievements, oU.name) ? yU.achievements[oU.name] : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L356-L357` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L639-L642) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L356-L357)

```diff
-       toGlobal(VV, XV) {
-         return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
+       getReward(UU) {
+         const oU = (0, qU.k)(UU),
+           yU = oU && this.getAchievementSet(oU.scope);
+         return yU ? (0, RU.P)(yU, oU.name) : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L359-L360` → after: `L644-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L644-L648) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L359-L360)

```diff
-       toGlobalToRef(VV, XV, PV) {
-         return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
+       isClaimableIn(UU, oU) {
+         var yU;
+         if (null === this.getReward(UU)) return !0;
+         const RU = null === (yU = (0, qU.k)(UU)) || void 0 === yU ? void 0 : yU.scope;
+         return void 0 !== RU && oU.includes(RU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L362-L363` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L650-L651) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L362-L363)

```diff
-       clone() {
-         return new tV(this.x, this.y, this.width, this.height)
+       getKnownKeys(UU) {
+         return UU.filter((UU => null !== this.getDefinition(UU)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L367` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L661) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L367)

```diff
-   43713: (VV, XV, PV) => {
+   39110: (UU, oU, yU) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L369` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L663-L686) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L369)

```diff
-       b: () => jV
+       A: () => PU,
+       D: () => eU,
+       E: () => GU,
+       I: () => aU,
+       M: () => QU,
+       P: () => JU,
+       S: () => AU,
+       V: () => HU,
+       Z: () => OU,
+       _: () => YU,
+       cb: () => TU,
+       e: () => ZU,
+       fb: () => CU,
+       h: () => RU,
+       i: () => pU,
+       jb: () => rU,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L371-L375` → after: `L688-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L688-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L688-L704) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L371-L375)

```diff
-     var tV = PV(39969),
-       pV = PV(40089),
-       fV = PV(43717),
-       IV = PV(43730),
-       SV = PV(43751);
+     var qU = yU(236);
+     const RU = ["easy", "medium", "hard"],
+       DU = {
+         easy: 100,
+         medium: 250,
+         hard: 500
+       },
+       VU = 5e3,
+       kU = ["coins", "diamonds"],
+       MU = 1e3,
+       ZU = ["general", "combat", "building", "exploration", "social", "mastery"],
+       nU = "*",
+       TU = "account",
+       hU = "play_minutes",
+       PU = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
+       pU = 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L378-L427` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/276.js#L707) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/276.js#L378-L427)

```diff
-       let XV = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const PV = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         fV = [],
-         gV = VV.width || VV.size || 1,
-         jV = VV.height || VV.size || 1,
-         ZV = VV.depth || VV.size || 1,
-         cV = VV.wrap || !1;
-       let bV = void 0 === VV.topBaseAt ? 1 : VV.topBaseAt,
-         kV = void 0 === VV.bottomBaseAt ? 0 : VV.bottomBaseAt;
-       bV = (bV + 4) % 4, kV = (kV + 4) % 4;
-       let LV = [2, 0, 3, 1][bV],
-         TV = [2, 0, 1, 3][kV],
-         wV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (cV) {
-         XV = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], wV = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let VV = [
- ... (34 more removed lines; see GitHub link above)
+       return mU.test(UU) && !(0, qU.h)(UU)
```
