# Changed — Bundle Modifications Report (Part 008 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `8 / 83` (**324** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 49. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L344-L346` → after: `L5085-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5085-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5085-L5134) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L344-L346)

```diff
-     function JV() {
-       var VV;
-       return (null !== (VV = aV) && void 0 !== VV ? VV : uV()).basis
+           function yU(UU) {
+             switch (((UU & CU[116]) !== CU[2]) * CU[0] + (UU < CU[2]) * CU[1]) {
+               case CU[2]:
+                 return [UU % CU[116], Math.trunc(UU / CU[117])];
+               case CU[0]:
+                 return [UU % CU[116] - CU[116], Math.trunc(UU / CU[117]) + CU[0]];
+               case CU[1]:
+                 return [((UU + CU[116]) % CU[116] + CU[116]) % CU[116], Math.round(UU / CU[117])];
+               case CU[20]:
+                 return [UU % CU[116], Math.trunc(UU / CU[117])]
+             }
+           }
+           UU[CU[11]] = CU[2], YU(UU[CU[118]] = oU([CU[1], CU[31]]), UU[CU[4]] = oU([CU[0], CU[1]]), UU[CU[39]] = UU[CU[118]] + UU[CU[4]], UU[CU[7]] = UU[CU[39]] - UU[CU[4]], UU[CU[31]] = UU[CU[7]] * CU[1], UU[CU[37]] = UU[CU[31]] / CU[1], console.log(yU(UU[CU[39]])), console.log( … [truncated]
+         }
+         oU(177) + "8" in FU && LU();
+         let IU = UU[CU[1]][gU(CU[109]) + gU(179)] * PU;
+ ... (34 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L349-L350` → after: `L5186-L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5186-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5186-L5196) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L349-L350)

```diff
-     function NV(VV, XV) {
-       return VV.setChunkCap(XV.chunkCap)
+     function MU(UU, oU, yU, kU, MU, ZU, nU) {
+       if (MU.speed) return (0, qU.b)(oU, yU, kU, MU, ZU, nU, UU), void(MU.ticksToReachMaxIdleFriction = DU);
+       const TU = kU.isOnGround(),
+         hU = oU.bloxd.getSyncedClientOptions(oU.bloxd.getPlayerReader(yU)),
+         PU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "groundFrictionScale") : hU.groundFrictionScale,
+         pU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "airFrictionScale") : hU.airFrictionScale,
+         mU = TU ? PU : pU,
+         CU = Math.max(VU, mU),
+         wU = MU.ticksToReachMaxIdleFriction / DU,
+         KU = (0, RU.z)(CU, mU, wU);
+       ZU.friction = UU.standingFriction * ((null === hU ? oU.bloxd.getClientPredictedOption(yU, "airMomentumConservation") : hU.airMomentumConservation) ? KU : mU), MU.ticksToReachMaxIdleFriction > 0 && MU.ticksToReachMaxIdleFriction--
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L353` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5199) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L353)

```diff
-   38975: (VV, XV, PV) => {
+   41141: (UU, oU, yU) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L357-L358` → after: `L5205-L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5205-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5205-L5210) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L357-L358)

```diff
-       i: () => ZV,
-       k: () => jV
+       k: () => CU,
+       m: () => PU,
+       p: () => mU,
+       q: () => GU,
+       t: () => YU,
+       x: () => pU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L360-L370` → after: `L5212-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5212-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5212-L5236) · [Before (L360-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L360-L370)

```diff
-     var tV = PV(38710);
-     const pV = 216 * tV.g,
-       fV = 92 * tV.e,
-       IV = 64 * tV.g,
-       SV = 136 * tV.g,
-       gV = 16 * tV.g;
- 
-     function jV() {
-       var VV, XV;
-       return null !== (VV = null === (XV = performance.memory) || void 0 === XV ? void 0 : XV.hY) && void 0 !== VV ? VV : null
-     }
+     var qU = yU(7938),
+       RU = yU(39925),
+       DU = yU(11120),
+       VU = yU(40547);
+     const kU = (0, DU.j)("Water"),
+       MU = (0, DU.j)("Lava"),
+       ZU = (0, DU.j)("Air"),
+       nU = {
+         physicsState: {
+           type: qU.n.CAR,
+           tier: qU.i.KART
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+ ... (9 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L372-L421` → after: `L5238-L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5238-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5238-L5255) · [Before (L372-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L372-L421)

```diff
-     function ZV(VV) {
-       return "floor" === VV ? SV : IV
-     }
-     class cV {
-       constructor(VV, XV) {
-         this.budgetBytes = VV, this.reads = XV, this.estimate = null, this.shedAt = null
-       }
-       read(VV) {
-         var XV;
-         const PV = this.reads.storedChunks(),
-           tV = this.reads.gpuBytes(),
-           IV = Math.max(null !== (XV = this.reads.jsHeapBytes()) && void 0 !== XV ? XV : 0, this.reads.jsHeapFloorBytes),
-           SV = pV + VV + IV + tV + PV * fV;
-         this.estimate = {
-           wasmBytes: VV,
-           jsHeapBytes: IV,
- ... (34 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU) {
+       return {
+         meshItemName: `INTERNAL_MESH_${UU}`,
+         physicsState: {
+           type: qU.n.CAR,
+           tier: oU
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L423` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5257) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L423)

```diff
-           footprintBudgetMiB: null === XV ? -1 : Number((0, tV.l)(XV))
+           ...yU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L427-L446` → after: `L5261-L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5261-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5261-L5467) · [Before (L427-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L427-L446)

```diff
-   },
-   38982: (VV, XV, PV) => {
-     PV.d(XV, {
-       A: () => OV,
-       C: () => bV,
-       d: () => FV,
-       j: () => UV,
-       l: () => cV,
-       p: () => CV,
-       r: () => eV,
-       v: () => EV
-     });
-     var tV = PV(38710),
-       pV = PV(38972);
-     const fV = 64 * tV.e,
-       IV = 40 * tV.g,
- ... (4 more removed lines; see GitHub link above)
+     const PU = {
+         Boat: {
+           meshItemName: "INTERNAL_MESH_Boat",
+           physicsState: {
+             type: qU.n.BOAT,
+             tier: qU.h.WOOD
+           },
+           validBlockIds: [kU, MU],
+           meshSize: 1.2,
+           placeSound: "splash1"
+         },
+         "Obsidian Boat": {
+           meshItemName: "INTERNAL_MESH_Obsidian Boat",
+           physicsState: {
+             type: qU.n.BOAT,
+             tier: qU.h.OBSIDIAN
+ ... (191 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L449` → after: `L5470-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5470-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5470-L5472) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L449)

```diff
-       return "footprint" !== VV && "gcPressure" !== VV
+       for (const oU of RU.b)
+         if (PU[oU].meshItemName === UU) return oU;
+       return null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L452-L453` → after: `L5475-L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5475-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5475-L5481) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L452-L453)

```diff
-     function bV(VV) {
-       return cV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     function CU(UU, oU) {
+       const yU = UU.validBlockIds;
+       if (Array.isArray(yU)) return yU.includes(oU);
+       if (oU === ZU) return !1;
+       if ("solidBlocks" === yU) return !0 !== DU.i[oU].bP;
+       if ("solidBlocksOrFluid" === yU) return !0;
+       throw new Error(`Unsupported validBlockIds for ${oU}: ${JSON.stringify(yU)}`)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L455-L459` → after: `L5483-L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5483-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5483-L5603) · [Before (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L455-L459)

```diff
-     const kV = 2 * tV.g,
-       LV = 4 * tV.g,
-       TV = 35 * tV.g + kV + LV,
-       wV = 6.5 * tV.g,
-       nV = 132.5 * tV.e;
+     const wU = {
+         meshAttachment: {
+           size: .12,
+           offset: [0, 1.8, -.24],
+           rotation: [0, 0, 0]
+         }
+       },
+       KU = {
+         "Yellow Balloon": {
+           ...wU,
+           physicsState: {
+             type: qU.n.BALLOON,
+             tier: qU.e.YELLOW
+           }
+         },
+         "White Balloon": {
+ ... (105 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L462-L463` → after: `L5606-L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5606-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5606-L5607) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L462-L463)

```diff
-       const XV = wV + (0, pV.k)(VV) + VV * nV;
-       return Math.ceil((2 * TV + XV) / fV) * fV
+       var oU;
+       return null === UU || void 0 === UU ? null : null !== (oU = KU[UU]) && void 0 !== oU ? oU : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L467-L468` → after: `L5610-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5610-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5610-L5614) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L467-L468)

```diff
-         targetBytes: IV,
-         leastBytes: gV
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L471-L472` → after: `L5617-L5644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5617-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5617-L5644) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L471-L472)

```diff
-         targetBytes: SV,
-         leastBytes: gV
+         "Wood Hang Glider": {
+           ...eU,
+           physicsState: {
+             type: qU.n.GLIDER,
+             tier: qU.l.WOOD
+           }
+         },
+         "Iron Hang Glider": {
+           ...eU,
+           physicsState: {
+             type: qU.n.GLIDER,
+             tier: qU.l.IRON
+           }
+         },
+         "Gold Hang Glider": {
+           ...eU,
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L476-L479` → after: `L5648-L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5648-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5648-L5649) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L476-L479)

```diff
-       return {
-         targetBytes: VV,
-         leastBytes: 0
-       }
+       var oU;
+       return null === UU || void 0 === UU ? null : null !== (oU = lU[UU]) && void 0 !== oU ? oU : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L483` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5655) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L483)

```diff
-       return VV >= pV.c ? sV : YV
+       return rU.has(UU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L487-L488` → after: `L5658-L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5658-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5658-L5659) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L487-L488)

```diff
-     function EV(VV, XV, PV) {
-       return VV + XV + lV > PV
+     function JU(UU) {
+       return aU.has(UU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L490-L695` → after: `L5661-L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5661-L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5661-L5669) · [Before (L490-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L490-L695)

```diff
-     const OV = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? VV => {
-         requestIdleCallback(VV)
-       } : null
-     };
-     class FV {
-       constructor(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OV;
-         this.memory = VV, this.readPeakStoredChunks = XV, this.onError = PV, this.clock = tV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(VV, XV, PV) {
-         this.shedding = {
- ... (190 more removed lines; see GitHub link above)
+ 
+     function GU(UU) {
+       return UU === qU.n.DEFAULT || function(UU) {
+         return rU.has(UU) || aU.has(UU)
+       }(UU)
+     }
+ 
+     function YU(UU) {
+       return !GU(UU) && UU !== qU.n.SLEEPING
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L699-L700` → after: `L5717-L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5717-L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/138.js#L5717-L5724) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/138.js#L699-L700)

```diff
-       const XV = (VV, XV) => `${VV}/${(0,tV.l)(XV)}`;
-       return `memory ${(0,tV.l)(VV.memoryBytes)} live ${(0,tV.l)(VV.liveBytes)} peak ${(0,tV.l)(VV.peakLiveBytes)} unused ${(0,tV.l)(VV.unusedBytes)} ceiling ${(0,tV.l)(VV.ceilingBytes)} MiB; grows upFront ${XV(VV.grows.upFront,VV.grownBytes.upFront)} ahead ${XV(VV.grows.ahead,VV … [truncated]
+       const oU = UU.indexOf("|");
+       return -1 === oU ? {
+         item: UU,
+         clientPredictedThrower: null
+       } : {
+         item: UU.slice(0, oU),
+         clientPredictedThrower: UU.slice(oU + 1)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 731];
+ export const ids = [139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L1348` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L1348)

```diff
-   39129: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => vX
-     });
-     var tV = PV(396),
-       pV = PV(5337),
-       fV = PV(4300),
-       IV = PV(5365),
-       SV = PV(5357),
-       gV = PV(1338),
-       jV = PV(42),
-       ZV = PV(2068),
-       cV = PV(1646),
-       bV = PV(1736),
-       kV = PV(1250),
-       LV = PV.n(kV),
- ... (1329 more removed lines; see GitHub link above)
+   7940: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1524-L1612` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L47) · [Before (L1524-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/139.js#L1524-L1612)

```diff
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- 
-     function IV() {
-       const {
-         t: VV,
-         selectedLanguage: XV
-       } = (0, pV.F)();
-       return {
-         statusText: XV => VV(fV[XV]),
-         rowText: PV => {
- ... (73 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1614-L1699` → after: `L49-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L49-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/139.js#L49-L173) · [Before (L1614-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/139.js#L1614-L1699)

```diff
-       }), []), VV
-     }
-   },
-   10694: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => wV,
-       d: () => nV
-     });
-     var tV = PV(185),
-       pV = PV(219),
-       fV = PV(1232),
-       IV = PV(1239),
-       SV = PV(1379),
-       gV = PV(2298),
-       jV = PV(3631),
-       ZV = PV(1786),
- ... (70 more removed lines; see GitHub link above)
+       },
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   10477: (VV, XV, PV) => {
+   7961: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       c: () => IV,
-       f: () => fV
+       d: () => VU,
+       f: () => RU,
+       h: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L9-L32` → after: `L10-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L10-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L10-L43) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L9-L32)

```diff
-     var tV = PV(2370);
-     const pV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       fV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && pV.test(VV.keycode),
-       IV = VV => "Space" === VV ? "_" : tV.l[VV]
-   },
-   39382: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => pV,
-       g: () => fV
-     });
-     let tV = !1;
- 
-     function pV() {
-       return tV
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+     var qU = yU(921);
+     class RU extends Error {
+       constructor(UU) {
+         super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const DU = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L35-L53` → after: `L46-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L46-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L46-L396) · [Before (L35-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L35-L53)

```diff
-         this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(VV, XV) {
-         if (null === VV) return this.recent.length = 0, void this.endEpisode(XV);
-         if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const PV = function(VV) {
-           let XV = 0;
-           for (const PV of VV) XV += PV;
-           return XV / VV.length
-         }(this.recent);
-         this.minWindowAvg = null === this.minWindowAvg ? PV : Math.min(this.minWindowAvg, PV), null === this.episode && PV < 20 ? (this.episode = {
-           startedAtMs: XV - 5e3,
-           minFps: Math.min(...this.recent),
-           sum: 5 * PV,
-           count: 5
-         }, this.events.onEpisodeStarted(PV)) : null !== this.episode && PV >= 25 && this.endEpisode(XV)
- ... (3 more removed lines; see GitHub link above)
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new qU.c(45e3, UU), this.slow = new qU.c(8e3, (() => {
+           this.countedSlow = !0, DU.add()
+         }))
+       }
+       restart() {
+         DU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+         this.stop(), DU.answer()
+       }
+       socketOpened() {
+         this.slow.stop(), this.uncountSlow(), DU.answer()
+       }
+ ... (335 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L55-L70` → after: `L398-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L398-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L398-L423) · [Before (L55-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L55-L70)

```diff
-           startedAtMs: XV,
-           minFps: PV,
-           sum: tV,
-           count: pV
-         } = this.episode;
-         this.episode = null, this.events.onEpisodeEnded({
-           startedAtMs: XV,
-           durationMs: VV - XV,
-           minFps: fV(PV),
-           avgFps: fV(tV / pV)
-         })
-       }
-       getTags() {
-         return null === this.minWindowAvg ? null : {
-           fps_min_bucket: pV(this.minWindowAvg),
-           fps_avg_bucket: pV(this.sampleSum / this.sampleCount)
+           estimate: UU,
+           budgetBytes: oU,
+           shedAt: yU
+         } = this;
+         return !(null === UU || null === oU || UU.totalBytes < oU || null !== yU && UU.totalBytes < yU + MU) && (this.shedAt = UU.totalBytes, !0)
+       }
+       describe() {
+         const {
+           estimate: UU,
+           budgetBytes: oU
+         } = this;
+         return null === UU ? null : `estimate ${(0,qU.m)(UU.totalBytes)} MiB of budget ${null===oU?"none":(0,qU.m)(oU)}: wasm ${(0,qU.m)(UU.wasmBytes)} js ${(0,qU.m)(UU.jsHeapBytes)} gpu ${(0,qU.m)(UU.gpuBytes)} chunks ${UU.storedChunks}`
+       }
+       snapshot() {
+         const {
+           estimate: UU,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L83-L312` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L428) · [Before (L83-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L83-L312)

```diff
-   42842: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV
-     });
-     var tV = PV(1483);
- 
-     function pV(VV) {
-       if ("error" === VV.type) {
-         const {
-           error: XV,
-           filename: PV
-         } = VV;
-         return XV instanceof Error && (PV.startsWith(window.location.origin) || PV.startsWith("wasm://"))
-       }
-       const XV = VV.reason;
-       if (XV instanceof Error) {
- ... (214 more removed lines; see GitHub link above)
+   38870: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L316` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L432-L437) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L316)

```diff
-       i: () => gV
+       h: () => TU,
+       k: () => sU,
+       n: () => KU,
+       q: () => aU,
+       w: () => OU,
+       x: () => hU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L318-L391` → after: `L439-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L439-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/140.js#L439-L700) · [Before (L318-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/140.js#L318-L391)

```diff
-     const tV = new Map,
-       pV = [];
- 
-     function fV() {
-       for (const VV of pV) VV()
-     }
- 
-     function IV(VV) {
-       var XV;
-       return tV.set(VV, (null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : 0) + 1), fV(), () => {
-         const XV = tV.get(VV) - 1;
-         0 === XV ? tV.delete(VV) : tV.set(VV, XV), fV()
-       }
-     }
- 
-     function SV() {
- ... (58 more removed lines; see GitHub link above)
+     var qU = yU(38595),
+       RU = yU(38859);
+     const DU = 64 * qU.e,
+       VU = 40 * qU.g,
+       kU = 36 * qU.g,
+       MU = 20 * qU.g,
+       ZU = 2 * qU.g,
+       nU = 5 * qU.g;
+ 
+     function TU(UU) {
+       return "footprint" !== UU && "gcPressure" !== UU
+     }
+ 
+     function hU(UU) {
+       return TU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     }
+ ... (246 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L2)

```diff
- export const ids = [141, 142];
+ export const ids = [141, 745];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L1461` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L6) · [Before (L4-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L1461)

```diff
-   8025: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV
-     });
-     var tV = PV(1452);
- 
-     function pV(VV) {
-       let {
-         href: XV,
-         children: PV
-       } = VV;
-       return (0, tV.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: XV,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (1442 more removed lines; see GitHub link above)
+   39041: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => Lo
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1464` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L43-L48) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1464)

```diff
-     function CV() {
+     function tU(UU) {
+       var oU;
+       let {
+         eventName: yU,
+         children: qU
+       } = UU;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1466-L1490` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L50-L91) · [Before (L1466-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1466-L1490)

```diff
-         countries: VV,
-         subdivisions: XV
-       } = function(VV) {
-         const XV = [],
-           PV = [];
-         for (const [tV, pV] of Object.entries(eV))
-           if ("bySubdivision" === pV.status) {
-             const XV = Object.entries(sV).filter((XV => {
-               let [PV, pV] = XV;
-               return PV.startsWith(`${tV}-`) && VV(pV)
-             })).map((VV => {
-               let [, XV] = VV;
-               return XV.name
-             }));
-             XV.length > 0 && PV.push({
-               country: pV.name,
- ... (9 more removed lines; see GitHub link above)
+         t: RU
+       } = (0, MU.J)(), DU = GU.c[yU], [VU, kU] = (0, CU.useState)((() => Date.now() >= DU.endsAt.getTime())), [ZU, nU] = (0, CU.useState)("overall"), TU = function(UU, oU) {
+         const {
+           userContext: yU,
+           isUserContextUpdating: qU
+         } = (0, lU.c)(), RU = `${UU}:${oU}`, [DU, VU] = (0, CU.useState)({
+           requestKey: RU,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, CU.useEffect)((() => {
+           if (qU) return;
+           let DU, kU = !1;
+           const MU = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1492-L1509` → after: `L93-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L93-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L93-L250) · [Before (L1492-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1492-L1509)

```diff
-       }((VV => {
-         let {
-           status: XV
-         } = VV;
-         return "off" === XV
-       }));
-       return (0, LV.jsxs)("ul", {
-         children: [(0, LV.jsxs)("li", {
-           children: ["Countries and territories: ", UV.format(VV), "."]
-         }), XV.map((VV => {
-           let {
-             country: XV,
-             names: PV
-           } = VV;
-           return (0, LV.jsxs)("li", {
-             children: ["In ", XV, ": ", UV.format(PV), "."]
- ... (2 more removed lines; see GitHub link above)
+       }(yU, ZU), hU = function(UU) {
+         const oU = (0, CU.useRef)(null),
+           yU = (0, CU.useRef)(0),
+           qU = (0, CU.useRef)(),
+           [RU, DU] = (0, CU.useState)({});
+         return (0, CU.useEffect)((() => {
+           const RU = null === UU || void 0 === UU ? void 0 : UU.entries;
+           if (!RU) return;
+           const VU = new Map(RU.map((UU => [UU.player.name, UU.value]))),
+             kU = oU.current;
+           if (oU.current = VU, null === kU) return;
+           const MU = {};
+           for (const [UU, oU] of VU) {
+             const qU = kU.get(UU);
+             void 0 !== qU && oU > qU && (MU[UU] = {
+               amount: oU - qU,
+ ... (142 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1513-L1543` → after: `L254-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L254-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L254-L297) · [Before (L1513-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1513-L1543)

```diff
-     function lV() {
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, LV.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
-         }), (0, LV.jsx)(CV, {}), (0, LV.jsx)("p", {
- ... (15 more removed lines; see GitHub link above)
+     function gU(UU) {
+       let {
+         event: oU,
+         progress: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, MU.J)(), RU = null !== yU && oU.prizeGoals.some(((UU, oU) => yU[oU] >= UU.target));
+       let DU = 1 === oU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return RU && (DU = "gameEvents:prizeEarned"), (0, NU.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, NU.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: qU(DU)
+         }), (0, NU.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1548-L1556` → after: `L307-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L307-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L307-L400) · [Before (L1548-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1548-L1556)

```diff
-     function EV() {
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, LV.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
+     function dU(UU) {
+       let {
+         gameNameWithVariation: oU
+       } = UU;
+       const yU = (0, LU.D)(oU),
+         [qU, RU] = (0, CU.useState)(null);
+       if ((0, CU.useEffect)((() => {
+           if (!yU) return;
+           let UU = !0;
+           return (0, IU.f)(yU).then((oU => {
+             UU && RU(oU)
+           })).catch((UU => {
+             console.error(`Failed to load the page copy for ${yU.name}`, UU)
+           })), () => {
+             UU = !1
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1560-L1639` → after: `L428-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L428-L449) · [Before (L1560-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1560-L1639)

```diff
-     function OV() {
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, LV.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, LV.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, LV.jsxs)("ul", {
-           children: [(0, LV.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, LV.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, LV.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, LV.jsx)("li", {
- ... (64 more removed lines; see GitHub link above)
+     function wo(UU) {
+       let {
+         preview: oU,
+         isBroken: yU
+       } = UU;
+       const qU = null === oU ? null : (0, DU.e)(oU, "small"),
+         VU = (0, RU.f)(null !== qU && void 0 !== qU ? qU : DU.m);
+       return null === oU ? (0, NU.jsx)("div", {
+         className: pU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: yU
+         }),
+         children: (0, NU.jsx)(uU.c, {
+           name: yU ? "triangle-exclamation" : "star"
+         })
+       }) : (0, NU.jsx)("div", {
+         className: pU()("FeaturedGamesPopupSlotThumbnail", kU.i),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1646` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L455-L456) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1646)

```diff
-         section: XV
+         schematicId: oU,
+         gameName: yU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1648-L1670` → after: `L458-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L458-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L458-L556) · [Before (L1648-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1648-L1670)

```diff
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsxs)("h3", {
-           children: [XV, " The AI Helper in the Code Editor"]
-         }), (0, LV.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, LV.jsxs)("ul", {
-           children: [(0, LV.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: FV.h,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, LV.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, LV.jsxs)("li", {
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
-               href: FV.k,
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: RU
+       } = (0, lU.c)(), DU = (0, Co.e)(), [VU, kU] = (0, CU.useState)(null), [MU, ZU] = (0, CU.useState)(null), [nU, TU] = (0, CU.useState)(!1), PU = (0, CU.useCallback)((() => {
+         ZU(null), YU.b.getFeaturedGames(RU).then((UU => {
+           DU.current && kU(UU.slots)
+         })).catch((UU => {
+           console.error("Failed to get featured games", UU), DU.current && ZU("Failed to load featured games")
+         }))
+       }), [RU, DU]);
+       (0, CU.useEffect)((() => {
+         PU()
+       }), [PU]);
+       const pU = (UU, oU) => {
+         nU || (TU(!0), YU.b.setFeaturedGame(RU, UU, oU).then((() => {
+           DU.current && PU()
+         })).catch((UU => {
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1689` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L569-L572) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1689)

```diff
-         section: XV
+         customLobbies: oU,
+         favouriteLobbies: yU,
+         toggleLikeLobby: qU,
+         showReport: RU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1691-L1745` → after: `L574-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L574-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L574-L1249) · [Before (L1691-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1691-L1745)

```diff
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, LV.jsxs)("table", {
-           children: [(0, LV.jsxs)("tr", {
-             children: [(0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: "What They Do"
- ... (39 more removed lines; see GitHub link above)
+       const [DU, VU] = (0, CU.useState)(ro);
+       return (0, CU.useEffect)((() => {
+         if (DU >= oU.length) return;
+         let UU = !0;
+         return (0, so.g)().then((() => {
+           UU && VU(DU + ao)
+         })), () => {
+           UU = !1
+         }
+       }), [DU, oU.length]), (0, NU.jsx)(NU.Fragment, {
+         children: oU.slice(0, DU).map((UU => (0, NU.jsx)(eo.f, {
+           customLobby: UU,
+           favouriteLobbies: yU,
+           toggleLikeLobby: qU,
+           showReport: RU
+         }, UU.name)))
+ ... (660 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1747-L1762` → after: `L1251-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1251-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1251-L1255) · [Before (L1747-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1747-L1762)

```diff
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsxs)("p", {
-                 children: ["AI Helper questions, game code and answers, as section ", XV, " describes"]
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: "Runs the safety check, with your consent."
-               })
-             })]
-           }), (0, LV.jsxs)("tr", {
-             children: [(0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: (0, LV.jsx)("a", {
-                   href: FV.c,
-                   children: "DeepSeek"
+               }), go && null === Py && !ro && (0, NU.jsx)(CU.Suspense, {
+                 fallback: null,
+                 children: (0, NU.jsx)(go, {
+                   gameNameWithVariation: oo.gameNameWithVariation,
+                   inEventPanel: !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1764-L1771` → after: `L1257-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1257-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1257-L1328) · [Before (L1764-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1764-L1771)

```diff
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", XV, " describes"]
-               })
-             }), (0, LV.jsx)("td", {
-               children: (0, LV.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })]
+             }), sy && (0, NU.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, NU.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, NU.jsxs)("div", {
+                   className: pU()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === jo.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === jo.showWorldsInsteadOfCustomLobbies && (0, NU.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, NU.jsx)(uU.c, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, NU.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1779` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1432-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1432-L1448) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1779)

```diff
-     function WV() {
+     function KU(UU) {
+       wU.NotificationProvider.showCustomPopup({
+         body: () => (0, pU.jsx)(FU, {
+           ...UU
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function FU(UU) {
+       let {
+         schematicId: oU,
+         canOverride: yU,
+         onApprovalChanged: TU
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1782` → after: `L1451-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1451-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1451-L1471) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1782)

```diff
-       } = (0, pV.F)(), XV = !(0, IV.shouldUseUkPrivacyPolicy)(), PV = bV.b ? "2.7" : "2.5";
+       } = (0, CU.J)(), {
+         userContext: PU
+       } = (0, kU.c)(), wU = (0, VU.e)(), [KU, FU] = (0, qU.useState)(null), [eU, lU] = (0, qU.useState)(null), [sU, rU] = (0, qU.useState)(!1), aU = (0, qU.useCallback)((() => {
+         lU(null), DU.b.getGameApprovalInfo(PU, oU).then((UU => {
+           wU.current && FU(UU)
+         })).catch((UU => {
+           console.error("Failed to get game approval info", UU), wU.current && lU(hU("studio:approvalLoadFailed"))
+         }))
+       }), [PU, oU, wU, hU]);
+       (0, qU.useEffect)((() => {
+         aU()
+       }), [aU]);
+       const OU = UU => {
+         sU || (rU(!0), DU.b.setGameApproval(PU, oU, UU).then((() => {
+           null === TU || void 0 === TU || TU(), wU.current && aU()
+         })).catch((UU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1784-L1928` → after: `L1473-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1473-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1473-L1529) · [Before (L1784-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1784-L1928)

```diff
-         className: "LegalText",
-         children: [(0, LV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:privacyPolicy")
-         }), (0, LV.jsx)("p", {
-           children: (0, LV.jsxs)("em", {
-             children: ["Last updated: ", cV.j.toLocaleDateString()]
-           })
-         }), (0, LV.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, LV.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, LV.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, LV.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
- ... (129 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, pU.jsx)("h1", {
+           className: "ApprovalInfoPopupTitle",
+           children: hU("studio:approvalTitle")
+         }), !KU && !eU && (0, pU.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, pU.jsx)(MU.b, {})
+         }), eU && (0, pU.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: eU
+         }), KU && (0, pU.jsxs)(pU.Fragment, {
+           children: [(0, pU.jsx)(mU, {
+             info: KU
+           }), yU && (0, pU.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+             children: [!0 !== KU.manualOverride && (0, pU.jsx)(ZU.h, {
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1943-L1953` → after: `L1554-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1554-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1554-L1573) · [Before (L1943-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1943-L1953)

```diff
-         adMobPrivacyOptionsRequired: VV
-       } = (0, jV.k)(["adMobPrivacyOptionsRequired"]);
-       if (!VV) return null;
-       return (0, LV.jsx)(SV.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await ZV.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (VV) {
-               console.error("Failed to open AdMob privacy options:", VV)
+         t: UU,
+         selectedLanguage: oU
+       } = (0, RU.J)();
+       return {
+         statusText: oU => UU(DU[oU]),
+         rowText: yU => {
+           const DU = (UU, yU) => (0, qU.wb)((0, RU.p)(oU.code, UU), 0, yU),
+             VU = (oU, yU) => null === yU ? oU : UU("studio:approvalWithMinDays", {
+               value: oU,
+               days: yU
+             });
+           switch (yU.kind) {
+             case "ownerAccountAge": {
+               const oU = yU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: UU("studio:approvalAccountAgeLabel"),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1955-L1958` → after: `L1575-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1575-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1575-L1615) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1955-L1958)

```diff
-           })()
-         },
-         children: "Manage Privacy Choices"
-       })
+             case "sinceUnbannedOrUnmuted":
+               return {
+                 label: UU("studio:approvalSinceUnbannedLabel"), value: VU(DU("studio:approvalSinceUnbannedLabel", yU.sinceMs), yU.minDays)
+               };
+             case "reportHold": {
+               const {
+                 detail: oU
+               } = yU;
+               if (null === oU) return {
+                 label: UU("studio:approvalUnderInvestigation"),
+                 value: null
+               };
+               const qU = oU.weightedReporters.toFixed(1),
+                 RU = oU.threshold.toFixed(1),
+                 VU = UU("studio:approvalReportHoldLabel", {
+                   hours: oU.windowHours
+ ... (25 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1962-L1977` → after: `L1626-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1626-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/141.js#L1626-L1721) · [Before (L1962-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/141.js#L1962-L1977)

```diff
-       return (0, tV.useEffect)((() => {
-         const VV = window.location.hash.slice(1);
-         var XV;
-         "" !== VV && (null === (XV = document.getElementById(VV)) || void 0 === XV || XV.scrollIntoView())
-       }), []), (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, fV.isDiscordClient)() && (0, LV.jsx)(LV.Fragment, {
-           children: (0, LV.jsx)(SV.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, gV.v)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, LV.jsx)(dV, {}), (0, LV.jsx)(kV.d, {
-           className: "PrivacyPolicyLinks"
-         }), (0, LV.jsx)(WV, {})]
+       const [UU, oU] = (0, qU.useState)(!1);
+       return (0, qU.useLayoutEffect)((() => {
+         let UU = !0;
+         return (0, RU.g)().then((() => {
+           UU && oU(!0)
+         })), () => {
+           UU = !1
+         }
+       }), []), UU
+     }
+   },
+   10705: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => CU,
+       f: () => wU
+     });
+ ... (80 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L8` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L15) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L8)

```diff
-   8021: (VV, XV, PV) => {
-     PV.d(XV, {
-       WorldCodeAiChatGptNotice: () => kV,
-       WorldCodeAiDeepSeekNotice: () => bV,
-       WorldCodeAiMistralNotice: () => cV,
+   10498: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       f: () => DU
+     });
+     var qU = yU(2411);
+     const RU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       DU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && RU.test(UU.keycode),
+       VU = UU => "Space" === UU ? "_" : qU.e[UU]
+   },
+   39415: (UU, oU, yU) => {
+     yU.d(oU, {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L11` → after: `L316-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L316-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/142.js#L316-L343) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/142.js#L11)

```diff
-       h: () => jV,
+       h: () => MU
+     });
+     const qU = new Map,
+       RU = [];
+ 
+     function DU() {
+       for (const UU of RU) UU()
+     }
+ 
+     function VU(UU) {
+       var oU;
+       return qU.set(UU, (null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : 0) + 1), DU(), () => {
+         const oU = qU.get(UU) - 1;
+         0 === oU ? qU.delete(UU) : qU.set(UU, oU), DU()
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L13-L63` → after: `L345-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L345-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/142.js#L345-L391) · [Before (L13-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/142.js#L13-L63)

```diff
-       k: () => SV
-     });
-     var tV = PV(1338),
-       pV = PV(8025),
-       fV = PV(1452);
-     const IV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       SV = "https://openai.com/policies/terms-of-use/",
-       gV = "https://openai.com/policies/privacy-policy/",
-       jV = "https://openai.com/enterprise-privacy/",
-       ZV = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function cV() {
-       const {
-         t: VV
-       } = (0, tV.F)();
-       return (0, fV.jsxs)(fV.Fragment, {
- ... (35 more removed lines; see GitHub link above)
+       m: () => RU,
+       o: () => VU,
+       r: () => MU,
+       u: () => kU
+     });
+     const qU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       RU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       DU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       VU = 3;
+ 
+     function kU(UU) {
+       return void 0 === UU ? -1 : RU.indexOf(UU)
+     }
+ 
+     function MU(UU, oU) {
+       return kU(oU) > kU(UU) ? oU : UU
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [142, 143, 729];
+ export const ids = [143, 144];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   8025: (VV, XV, PV) => {
+   8036: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L6)

```diff
-       e: () => pV
+       b: () => RU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L8)

```diff
-     var tV = PV(1452);
+     var qU = yU(1548);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L27)

```diff
-   8021: (VV, XV, PV) => {
+   8034: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L32)

```diff
-       c: () => IV,
+       b: () => VU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L34-L36)

```diff
-       h: () => jV,
-       i: () => gV,
-       k: () => SV
+       j: () => ZU,
+       l: () => MU,
+       n: () => kU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L38-L40) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L38-L40)

```diff
-     var tV = PV(1338),
-       pV = PV(8025),
-       fV = PV(1452);
+     var qU = yU(1440),
+       RU = yU(8036),
+       DU = yU(1548);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L50)

```diff
-       } = (0, tV.F)();
+       } = (0, qU.J)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L52)

```diff
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, fV.jsx)(pV.e, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L55)

```diff
-         }), " ", (0, fV.jsx)(pV.e, {
+         }), " ", (0, DU.jsx)(RU.b, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L65)

```diff
-       } = (0, tV.F)();
+       } = (0, qU.J)();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L67)

```diff
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, fV.jsx)(pV.e, {
+         children: [UU("superBotXd:deepSeekNotice"), " ", (0, DU.jsx)(RU.b, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L77)

```diff
-       } = (0, tV.F)();
+       } = (0, qU.J)();
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L79)

```diff
-         children: [VV("aiHelperChatGpt:notice"), " ", (0, fV.jsx)(pV.e, {
+         children: [UU("aiHelperChatGpt:notice"), " ", (0, DU.jsx)(RU.b, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/143.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/143.js#L82)

```diff
-         }), " ", (0, fV.jsx)(pV.e, {
+         }), " ", (0, DU.jsx)(RU.b, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   8030: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => fV
+   8034: (UU, oU, yU) => {
+     yU.d(oU, {
+       WorldCodeAiChatGptNotice: () => PU,
+       WorldCodeAiDeepSeekNotice: () => hU,
+       WorldCodeAiMistralNotice: () => TU,
+       b: () => VU,
+       f: () => nU,
+       j: () => ZU,
+       l: () => MU,
+       n: () => kU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L9` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/144.js#L15-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L9)

```diff
-     var tV = PV(1338),
-       pV = PV(1452);
+     var qU = yU(1440),
+       RU = yU(8036),
+       DU = yU(1548);
+     const VU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       kU = "https://openai.com/policies/terms-of-use/",
+       MU = "https://openai.com/policies/privacy-policy/",
+       ZU = "https://openai.com/enterprise-privacy/",
+       nU = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L238` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L27-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/144.js#L27-L61) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/144.js#L14-L238)

```diff
-       } = (0, tV.F)();
-       return (0, pV.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, pV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:termsOfService")
-         }), (0, pV.jsx)("p", {
-           children: (0, pV.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, pV.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, pV.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, pV.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (209 more removed lines; see GitHub link above)
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
+           href: ZU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, DU.jsx)(RU.b, {
+           href: nU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function hU() {
+       const {
+         t: UU
+       } = (0, qU.J)();
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145];
+ export const ids = [144, 145, 743];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L5-L6` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/145.js#L5-L6) · [Before (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/145.js#L5-L6)

```diff
-     PV.r(XV), PV.d(XV, {
-       default: () => bV
+     yU.d(oU, {
+       b: () => RU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L16` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/145.js#L8-L45) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/145.js#L8-L16)

```diff
-     var tV = PV(1593),
-       pV = PV(70),
-       fV = PV(121),
-       IV = PV(1807),
-       SV = PV(1382),
-       gV = PV(396),
-       jV = PV(701);
-     const ZV = new URL(SV.q[gV.d.PRODUCTION]).origin;
-     var cV = PV(1452);
+     var qU = yU(1548);
+ 
+     function RU(UU) {
+       let {
+         href: oU,
+         children: yU
+       } = UU;
+       return (0, qU.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: oU,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [yU, " ", (0, qU.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L19-L40` → after: `L48-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L48-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/145.js#L48-L85) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/145.js#L19-L40)

```diff
-       const VV = (0, IV.x)();
-       return (0, pV.useEffect)((() => {
-         const XV = fV.currentUrl.getSearchParam("code");
-         fV.currentUrl.removeSearchParam("code"), null === XV && (console.error("No authorization code found in the URL"), window.close());
-         const PV = {
-           type: `oauth_authentication_${VV.providerName}`,
-           code: XV
-         };
-         for (const VV of (pV = window.location.origin) === ZV ? [pV, `https://${jV.d}`] : [pV]) {
-           var tV;
-           null === (tV = window.opener) || void 0 === tV || tV.postMessage(PV, VV)
-         }
-         var pV;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
+           href: ZU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, DU.jsx)(RU.b, {
+           href: nU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function hU() {
+       const {
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/146.js#L4)

```diff
-   8040: (VV, XV, PV) => {
+   8038: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L8-L32` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L9) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/146.js#L8-L32)

```diff
-     var tV = PV(70),
-       pV = PV(1807),
-       fV = PV(1250),
-       IV = PV.n(fV),
-       SV = PV(396),
-       gV = PV(8046),
-       jV = PV(1596),
-       ZV = PV(1799),
-       cV = PV(5878),
-       bV = PV(1736),
-       kV = PV(4935),
-       LV = PV(5886),
-       TV = PV(1982),
-       wV = PV(5874),
-       nV = PV(1270),
-       eV = PV(24),
- ... (9 more removed lines; see GitHub link above)
+     var qU = yU(1440),
+       RU = yU(1548);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L34-L107` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/146.js#L11) · [Before (L34-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/146.js#L34-L107)

```diff
-     function rV(VV) {
-       let {
-         pack: XV,
-         view: PV,
-         favourite: tV,
-         notice: pV
-       } = VV;
-       const {
-         width: fV,
-         height: SV
-       } = gV.u.thumb, {
-         live: cV
-       } = XV;
-       return (0, KV.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, KV.jsxs)("div", {
- ... (58 more removed lines; see GitHub link above)
+     function DU() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L110` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/146.js#L14) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/146.js#L110)

```diff
-       } = (0, CV.F)(), jV = (0, WV.m)(), ZV = Date.now(), cV = null === XV ? 0 : "owned" === XV.kind ? XV.packs.length : XV.page.results.length;
+       } = (0, qU.J)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L112-L425` → after: `L16-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L16-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/146.js#L16-L238) · [Before (L112-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/146.js#L112-L425)

```diff
-         className: IV()("ShaderPackBrowseResults", {
-           Loading: PV && null !== XV
-         }),
-         children: [PV && null === XV && (0, KV.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, KV.jsx)(lV.d, {})
-         }), tV && (0, KV.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [gV("shaderPackListing:loadFailed"), (0, KV.jsx)(bV.d, {
-             onClick: pV,
-             children: gV("general:tryAgain")
-           })]
-         }), "listing" === (null === XV || void 0 === XV ? void 0 : XV.kind) && cV > 0 && (0, KV.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: XV.page.results.map((VV => (0, KV.jsx)(rV, {
-             pack: {
- ... (298 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, RU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: UU("homePage:termsOfService")
+         }), (0, RU.jsx)("p", {
+           children: (0, RU.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, RU.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, RU.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, RU.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, RU.jsx)("h3", {
+           children: "2. Definitions"
+ ... (207 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L6)

```diff
-   8055: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => SV
+   8046: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => hU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L8-L90` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L8-L16) · [Before (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L8-L90)

```diff
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(1338),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         item: XV,
-         className: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, fV.F)();
-       return null === XV.renderId || XV.previewsOutdated ? (0, IV.jsx)("div", {
-         className: pV()("ShaderPackPreviewsNotice", PV),
-         children: (0, IV.jsx)("span", {
- ... (67 more removed lines; see GitHub link above)
+     var qU = yU(1812),
+       RU = yU(68),
+       DU = yU(116),
+       VU = yU(1877),
+       kU = yU(1479),
+       MU = yU(390),
+       ZU = yU(770);
+     const nU = new URL(kU.k[MU.e.PRODUCTION]).origin;
+     var TU = yU(1548);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L93-L119` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L19) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L93-L119)

```diff
-       var VV;
-       const [XV, PV] = (0, SV.d)(jV, pV.F[0]);
-       return [null !== (VV = pV.F.find((VV => VV === XV))) && void 0 !== VV ? VV : pV.F[0], PV]
-     }
- 
-     function bV() {
-       (0, tV.useEffect)((() => () => {
-         window.location.pathname.startsWith(IV.R) || (0, IV.h)()
-       }), [])
-     }
- 
-     function kV() {
-       return (0, SV.d)(ZV, !1)
-     }
- 
-     function LV() {
- ... (11 more removed lines; see GitHub link above)
+       const UU = (0, VU.x)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L121-L128` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L21-L29) · [Before (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L121-L128)

```diff
-         if (XV) return;
-         let PV = !1;
-         return fV.e.getFavouriteShaderPacks(VV).then((VV => {
-           PV || pV(new Set(VV))
-         })).catch((VV => {
-           console.error("Failed to get favourite shader packs", VV), PV || pV(new Set)
-         })), () => {
-           PV = !0
+         const oU = DU.currentUrl.getSearchParam("code");
+         DU.currentUrl.removeSearchParam("code"), null === oU && (console.error("No authorization code found in the URL"), window.close());
+         const yU = {
+           type: `oauth_authentication_${UU.providerName}`,
+           code: oU
+         };
+         for (const UU of (RU = window.location.origin) === nU ? [RU, `https://${ZU.c}`] : [RU]) {
+           var qU;
+           null === (qU = window.opener) || void 0 === qU || qU.postMessage(yU, UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L130-L331` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L31-L39) · [Before (L130-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L130-L331)

```diff
-       }), [VV, XV]), {
-         isFavourite: VV => null === PV ? null : PV.has(VV),
-         toggle: function(XV) {
-           if (null === PV || IV.current.has(XV)) return;
-           IV.current.add(XV);
-           const tV = !PV.has(XV);
-           SV(XV, tV), (tV ? fV.e.favouriteShaderPack(VV, XV) : fV.e.unfavouriteShaderPack(VV, XV)).catch((VV => {
-             console.error("Failed to change a favourite shader pack", VV), SV(XV, !tV)
-           })).finally((() => {
-             IV.current.delete(XV)
-           }))
-         }
-       }
-     }
-   },
-   8043: (VV, XV, PV) => {
- ... (186 more removed lines; see GitHub link above)
+         var RU;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, TU.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, TU.jsx)(qU.b, {
+           showFace: !0,
+           loading: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L333-L440` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/147.js#L41) · [Before (L333-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/147.js#L333-L440)

```diff
-       }
-       return VV.listed || fV.push({
-         tone: "info",
-         text: pV("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), fV
-     }
- 
-     function BV(VV) {
-       return Math.max(1, Math.round(VV / 1024))
-     }
- 
-     function QV(VV, XV, PV) {
-       return VV instanceof pV.e && VV.errorMessageForUser ? VV.errorMessageForUser : XV(PV)
-     }
-   },
- ... (92 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   44165: (VV, XV, PV) => {
+   8048: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L6)

```diff
-       ShaderPackCategory: () => xV
+       default: () => zU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L60` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L32) · [Before (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L60)

```diff
-     var tV = PV(70),
-       pV = PV(1736),
-       fV = PV(1338),
-       IV = PV(112),
-       SV = PV(8105),
-       gV = PV(385),
-       jV = PV(8130),
-       ZV = PV(8123),
-       cV = PV(4422),
-       bV = PV(36203),
-       kV = PV(4429),
-       LV = PV(8043),
-       TV = PV(6442),
-       wV = PV(4786),
-       nV = PV(6476),
-       eV = PV(4397);
- ... (37 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1877),
+       DU = yU(1350),
+       VU = yU.n(DU),
+       kU = yU(390),
+       MU = yU(8060),
+       ZU = yU(1721),
+       nU = yU(1870),
+       TU = yU(5931),
+       hU = yU(1799),
+       PU = yU(4961),
+       pU = yU(5937),
+       mU = yU(2028),
+       CU = yU(5922),
+       wU = yU(1369),
+       KU = yU(21),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L64-L70` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L36-L39) · [Before (L64-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L64-L70)

```diff
-         value: XV,
-         onChange: PV,
-         busy: tV,
-         presetsDisabled: pV,
-         onlyNone: fV,
-         ownPackName: IV,
-         t: SV
+         pack: oU,
+         view: yU,
+         favourite: qU,
+         notice: RU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L72-L84` → after: `L41-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L41-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L41-L79) · [Before (L72-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L72-L84)

```diff
-       const gV = sV.map((VV => {
-         const XV = EV[VV];
-         return {
-           value: VV,
-           label: (0, lV.jsxs)(lV.Fragment, {
-             children: [(0, lV.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: SV(XV.title)
-             }), (0, lV.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === VV && null !== IV ? (0, nV.i)(SV, "shaderPack:customSubtitlePack", {
-                 name: IV
-               }) : SV(XV.subtitle)
+       const {
+         width: DU,
+         height: kU
+       } = MU.u.thumb, {
+         live: TU
+       } = oU;
+       return (0, GU.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, GU.jsxs)("div", {
+           className: "ShaderPackCardTile",
+           children: [(0, GU.jsxs)(nU.LinkPreserveSearch, {
+             to: (0, OU.W)(oU.packId),
+             className: "ShaderPackCardLink",
+             children: [TU && (0, GU.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, MU.y)(eU.clientSideServerUrls.s3Url, TU, yU, "thumb"),
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L86-L95` → after: `L81-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L81-L94) · [Before (L86-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L86-L95)

```diff
-           }),
-           disabled: tV || fV && "none" !== VV || (0, bV.isShaderPackPreset)(VV) && pV
-         }
-       }));
-       return (0, lV.jsx)(wV.d, {
-         className: "ShaderPackChoices",
-         options: gV,
-         value: XV,
-         onChange: PV,
-         ariaLabel: SV("settingsMenu:shaderPack")
+           }), TU && (0, GU.jsxs)("div", {
+             className: "ShaderPackCardStats",
+             children: [(0, GU.jsxs)("div", {
+               className: "ShaderPackCardUses SmallTextBold",
+               children: [(0, GU.jsx)(ZU.c, {
+                 name: "download"
+               }), (0, aU.J)(TU.downloads)]
+             }), qU && (0, GU.jsx)(hU.v, {
+               onClick: qU.onToggle,
+               isLiked: !0 === qU.isFavourite,
+               isLoading: null === qU.isFavourite
+             })]
+           })]
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L98-L120` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L97) · [Before (L98-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L98-L120)

```diff
-     var FV = PV(8087),
-       KV = PV(1807),
-       rV = PV(1799),
-       WV = PV(24),
-       dV = PV(1949),
-       aV = PV(121);
- 
-     function iV() {
-       const {
-         gameState: VV
-       } = (0, WV.k)(["gameState"]);
-       return "landingPage" !== VV && "studio" !== VV
-     }
- 
-     function zV() {
-       const {
- ... (7 more removed lines; see GitHub link above)
+     var QU = yU(8066);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L124-L126` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L101-L106) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L124-L126)

```diff
-         to: XV,
-         className: PV,
-         children: tV
+         results: oU,
+         loading: yU,
+         failed: qU,
+         onRetry: RU,
+         view: DU,
+         previewView: kU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L128-L175` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L108) · [Before (L128-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L128-L175)

```diff
-       const pV = iV(),
-         fV = zV();
-       return (0, lV.jsx)(rV.LinkPreserveSearch, {
-         to: XV,
-         className: PV,
-         target: pV ? "_blank" : void 0,
-         onClick: () => {
-           pV || fV()
-         },
-         children: tV
-       })
-     }
-     var vV = PV(1250),
-       DV = PV.n(vV),
-       BV = PV(4400),
-       QV = PV(1596),
- ... (32 more removed lines; see GitHub link above)
+       const {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L177-L197` → after: `L110-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L110-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L110-L122) · [Before (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L177-L197)

```diff
-       } = VV;
-       const SV = function(VV, XV, PV, tV, pV) {
-           const fV = (0, jV.storedPackOutcome)(VV, pV);
-           return "none" === fV.kind ? "noCompiler" === fV.reason ? XV ? "checking" : "noCompiler" : "presetOff" === fV.reason ? (0, jV.shaderPackNeedsCheck)(VV, pV) ? UV(XV, PV) : "failedRecheck" : "otherApiVersion" === fV.reason ? "wrongApiVersion" : "failed" : (0, eV.e)() ? "ha … [truncated]
-         }(XV, PV, tV, pV, fV),
-         gV = "failed" === SV || "failedRecheck" === SV,
-         ZV = gV || "wrongApiVersion" === SV || "noCompiler" === SV,
-         cV = "ready" === SV || "readyAfterReload" === SV ? XV.validation.offInStrict : [];
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [(0, lV.jsxs)("div", {
-           className: DV()("ShaderPackStatus", {
-             Ready: "ready" === SV,
-             Failed: ZV
-           }),
-           children: ["ready" === SV && (0, lV.jsx)(QV.e, {
-             name: "circle-check"
- ... (5 more removed lines; see GitHub link above)
+       } = (0, sU.J)(), ZU = (0, QU.l)(), nU = Date.now(), TU = null === oU ? 0 : "owned" === oU.kind ? oU.packs.length : oU.page.results.length;
+       return (0, GU.jsxs)("div", {
+         className: VU()("ShaderPackBrowseResults", {
+           Loading: yU && null !== oU
+         }),
+         children: [yU && null === oU && (0, GU.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, GU.jsx)(rU.b, {})
+         }), qU && (0, GU.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [MU("shaderPackListing:loadFailed"), (0, GU.jsx)(hU.e, {
+             onClick: RU,
+             children: MU("general:tryAgain")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L199-L212` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L124-L152) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L199-L212)

```diff
-         }), gV && (0, lV.jsx)(oV.e, {
-           diagnostics: XV.validation.errors,
-           more: XV.validation.moreErrors,
-           t: IV
-         }), cV.length > 0 && (0, lV.jsxs)(lV.Fragment, {
-           children: [(0, lV.jsxs)("div", {
-             className: "ShaderPackStatus OffInStrict",
-             children: [(0, lV.jsx)(QV.e, {
-               name: "triangle-exclamation"
-             }), IV("shaderPack:offInStrict")]
-           }), (0, lV.jsx)(oV.e, {
-             diagnostics: cV,
-             t: IV
-           })]
+         }), "listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) && TU > 0 && (0, GU.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: oU.page.results.map((UU => (0, GU.jsx)(YU, {
+             pack: {
+               packId: UU.packId,
+               name: UU.name,
+               live: UU
+             },
+             view: kU,
+             favourite: {
+               isFavourite: ZU.isFavourite(UU.packId),
+               onToggle: () => {
+                 ZU.toggle(UU.packId)
+               }
+             }
+           }, UU.packId)))
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L220-L227` → after: `L158-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L158-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L158-L175) · [Before (L220-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L220-L227)

```diff
-       let {
-         pack: XV,
-         keptAside: PV,
-         removeDisabled: tV,
-         rG: fV,
-         paused: IV,
-         t: SV,
-         ...gV
+       return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, OU.w)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var bU = yU(8077);
+     const xU = 24,
+       NU = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function zU() {
+       var UU, oU, yU, DU;
+       const {
+         t: rU
+       } = (0, sU.J)(), aU = (0, nU.useNavigatePreserveSearch)(), JU = (0, RU.s)(), {
+         userContext: YU,
+         isUserContextUpdating: HU
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L229-L233` → after: `L177-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L177-L251) · [Before (L229-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L229-L233)

```diff
-       const {
-         name: jV,
-         author: ZV,
-         description: cV
-       } = XV.manifest;
+       (0, qU.useEffect)((() => {
+         dU(null !== XU && void 0 !== XU ? XU : ""), uU.current && (uU.current.value = null !== XU && void 0 !== XU ? XU : "")
+       }), [XU]);
+       const [EU, WU] = (0, qU.useState)(null), [cU, iU] = (0, qU.useState)(!1), [fU, Uo] = (0, qU.useState)(!1), [oo, yo] = (0, qU.useState)(0), qo = (0, qU.useRef)(0), Ro = JSON.stringify(jU), Do = (0, OU.l)();
+ 
+       function Vo() {
+         null !== Do ? (aU(Do), KU.e.set({
+           openEverythingMenuName: kU.p.SETTINGS,
+           openSettingsCategory: "Jp"
+         })) : aU("/")
+       }
+ 
+       function ko(UU) {
+         BU((oU => {
+           (0, OU.jb)(oU, {
+             ...jU,
+ ... (59 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L235-L239` → after: `L253-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L253-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L253-L258) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L235-L239)

```diff
-         className: DV()("SettingBox ShaderPackSummary", {
-           KeptAside: PV
-         }),
-         children: [(0, lV.jsxs)("div", {
-           className: "ShaderPackSummaryHeader",
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, GU.jsx)(hU.c, {
+           onClick: Vo,
+           children: rU(null === Do ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, GU.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L241-L257` → after: `L260-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L260-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L260-L391) · [Before (L241-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L241-L257)

```diff
-             children: [(0, lV.jsx)("div", {
-               className: "ShaderPackName",
-               children: jV
-             }), ZV && (0, lV.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, nV.i)(SV, "shaderPack:byAuthor", {
-                 author: ZV
-               })
-             }), cV && (0, lV.jsx)("div", {
-               className: "ShaderPackDescription",
-               children: cV
-             }), XV.listing && (0, lV.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, lV.jsx)(uV, {
-                 to: (0, LV.W)(XV.listing.packId),
-                 className: "ShaderPackListingLink",
- ... (1 more removed lines; see GitHub link above)
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, GU.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: rU("shaderPackListing:title")
+             }), (0, GU.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, GU.jsx)("div", {
+                 className: VU()("ShaderPackBrowseSort", {
+                   Active: "explore" === jU.section
+                 }),
+                 onMouseDownCapture: po,
+                 onTouchEndCapture: po,
+                 children: (0, GU.jsx)(PU.c, {
+                   options: MU.z.map((UU => ({
+                     value: UU,
+                     label: rU(OU.$[UU])
+ ... (116 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L265-L424` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L395-L400) · [Before (L265-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L265-L424)

```diff
-         }), !PV && !IV && (0, lV.jsx)(JV, {
-           stored: XV,
-           t: SV,
-           ...gV
-         })]
-       })
-     }
-     const AV = {
-       none: "settings.shader_pack_preset.none",
-       low: "settings.shader_pack_preset.low",
-       high: "settings.shader_pack_preset.high",
-       ultra: "settings.shader_pack_preset.ultra",
-       custom: "settings.shader_pack_preset.custom"
-     };
- 
-     function yV(VV) {
- ... (144 more removed lines; see GitHub link above)
+         }), (!ho || null !== Zo) && (0, GU.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, GU.jsx)(bU.c, {
+             selected: zU,
+             onSelect: vU,
+             imageUrl: UU => null === Zo ? null : (0, MU.o)(eU.clientSideServerUrls.s3Url, Zo, UU, "thumb")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L427-L440` → after: `L403-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L403-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L403-L417) · [Before (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L427-L440)

```diff
-           to: LV.R,
-           className: "ShaderPackBrowseLink",
-           children: (0, lV.jsx)(pV.k, {
-             className: "ShaderPackBrowseButton",
-             children: wV("shaderPackListing:browse")
-           })
-         }), IX && (0, lV.jsx)(MV, {
-           pack: IX,
-           keptAside: null === fX,
-           removeDisabled: BV || HV,
-           rG: function() {
-             return tX(null, (async () => {
-               if (null === yV(eV)) return await (0, jV.forgetOwnShaderPack)(), void EV(null);
-               await (0, jV.removeShaderPack)(), sV(null), PX(qV ? null : eV, null, KV)
+           results: EU,
+           loading: cU,
+           failed: fU,
+           onRetry: () => {
+             yo((UU => UU + 1))
+           },
+           view: jU,
+           previewView: zU
+         }), "listing" === (null === EU || void 0 === EU ? void 0 : EU.kind) && (0, GU.jsx)(pU.b, {
+           className: "ShaderPackBrowsePagination",
+           page: EU.page.pageNumber,
+           totalPages: EU.page.totalPages,
+           onSetPage: UU => {
+             BU((oU => {
+               (0, TU.f)(oU, UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L443-L448` → after: `L420-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L420-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L420-L425) · [Before (L443-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L443-L448)

```diff
-           paused: qV,
-           ...SX
-         }), (0, lV.jsx)(FV.d, {
-           busy: BV || HV || oV,
-           disabled: BV || HV || oV || !0 !== dV || qV,
-           onFiles: XX
+           getPageHref: function(UU) {
+             const oU = new URLSearchParams(IU);
+             (0, TU.f)(oU, UU);
+             const yU = oU.toString();
+             return yU ? `${JU.pathname}?${yU}` : JU.pathname
+           }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L453` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L430) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L453)

```diff
-   8043: (VV, XV, PV) => {
+   8062: (UU, oU, yU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L455-L479` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L432) · [Before (L455-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L455-L479)

```diff
-       A: () => nV,
-       D: () => KV,
-       E: () => ZV,
-       F: () => WV,
-       I: () => TV,
-       L: () => BV,
-       P: () => vV,
-       R: () => IV,
-       S: () => DV,
-       W: () => gV,
-       Y: () => SV,
-       ab: () => zV,
-       db: () => uV,
-       e: () => eV,
-       f: () => OV,
-       fb: () => sV,
- ... (9 more removed lines; see GitHub link above)
+       e: () => kU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L481-L485` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L434-L437) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L481-L485)

```diff
-     var tV = PV(8046),
-       pV = PV(185),
-       fV = PV(5878);
-     const IV = "/shader-packs",
-       SV = `${IV}/publish`;
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(1548);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L488-L617` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L440-L443) · [Before (L488-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L488-L617)

```diff
-       return `${IV}/${encodeURIComponent(VV)}`
-     }
-     let jV = null;
- 
-     function ZV(VV) {
-       jV = VV
-     }
- 
-     function cV() {
-       return jV
-     }
- 
-     function bV() {
-       jV = null
-     }
- 
- ... (114 more removed lines; see GitHub link above)
+       let {
+         item: oU,
+         className: yU
+       } = UU;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L619-L639` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L445-L450) · [Before (L619-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L619-L639)

```diff
-         pending: IV
-       } = VV;
-       if (null === VV.brokenError || IV && !IV.error || fV.push({
-           tone: "warning",
-           text: pV("shaderPackListing:ownerBroken"),
-           detail: VV.brokenError
-         }), null !== IV && void 0 !== IV && IV.error) fV.push({
-         tone: "warning",
-         text: pV(XV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, tV.m)(IV.error) ? null : IV.error
-       });
-       else if (IV) {
-         const VV = null === IV.renderNotBefore ? 0 : IV.renderNotBefore - PV,
-           tV = String(Math.ceil(VV / 6e4)),
-           SV = pV(XV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: tV
- ... (5 more removed lines; see GitHub link above)
+         t: qU
+       } = (0, DU.J)();
+       return null === oU.renderId || oU.previewsOutdated ? (0, VU.jsx)("div", {
+         className: RU()("ShaderPackPreviewsNotice", yU),
+         children: (0, VU.jsx)("span", {
+           children: qU(null === oU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L641-L654` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L452) · [Before (L641-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L641-L654)

```diff
-       }
-       return VV.listed || fV.push({
-         tone: "info",
-         text: pV("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), fV
-     }
- 
-     function BV(VV) {
-       return Math.max(1, Math.round(VV / 1024))
-     }
- 
-     function QV(VV, XV, PV) {
-       return VV instanceof pV.e && VV.errorMessageForUser ? VV.errorMessageForUser : XV(PV)
+       }) : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L657-L663` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L455-L457) · [Before (L657-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L657-L663)

```diff
-   36203: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       SHADER_PACK_PRESETS: () => fV,
-       isShaderPackPreset: () => IV,
-       loadShaderPackPreset: () => SV,
-       toStoredPreset: () => gV,
-       withCurrentPreset: () => jV
+   8077: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L665-L667` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L459-L464) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L665-L667)

```diff
-     var tV = PV(8096),
-       pV = PV(8130);
-     const fV = ["low", "high", "ultra"];
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(8060),
+       VU = yU(1440),
+       kU = yU(8055),
+       MU = yU(1548);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L670-L672` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L467-L471) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L670-L672)

```diff
-       return fV.includes(VV)
-     }
-     async function SV(VV) {
+       let {
+         selected: oU,
+         onSelect: yU,
+         imageUrl: qU
+       } = UU;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L674-L775` → after: `L473-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L473-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/148.js#L473-L499) · [Before (L674-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/148.js#L674-L775)

```diff
-         PRESET_SOURCES: XV
-       } = await PV.e(227).then((() => PV(36211)));
-       return (0, tV.f)(XV[VV])
-     }
- 
-     function gV(VV, XV, PV) {
-       return {
-         ...(0, pV.toStoredShaderPack)(VV, XV),
-         preset: PV
-       }
-     }
-     async function jV(VV, XV) {
-       if (!IV(VV.preset)) return VV;
-       let PV;
-       try {
-         PV = gV(await SV(VV.preset), null, VV.preset)
- ... (86 more removed lines; see GitHub link above)
+         t: ZU
+       } = (0, VU.J)();
+       return (0, MU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: DU.F.map((UU => {
+           const DU = qU(UU);
+           return (0, MU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === oU,
+             className: RU()("ShaderPackViewOption", {
+               Selected: UU === oU
+             }),
+             onClick: () => {
+               yU(UU)
+             },
+             children: [null !== DU && (0, MU.jsx)("img", {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149, 160];
+ export const ids = [149];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   36223: (VV, XV, PV) => {
+   8066: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L6)

```diff
-       startHarnessShaderPack: () => cV
+       e: () => hU,
+       g: () => PU,
+       h: () => TU,
+       l: () => pU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L8-L16` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L11-L36) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L8-L16)

```diff
-     var tV = PV(8046),
-       pV = PV(4408),
-       fV = PV(8121),
-       IV = PV(8105),
-       SV = PV(4400),
-       gV = PV(4394),
-       jV = PV(4436),
-       ZV = PV(8123);
-     async function cV(VV, XV) {
+     var qU = yU(68),
+       RU = yU(8060),
+       DU = yU(1860),
+       VU = yU(8055),
+       kU = yU(8068),
+       MU = yU(1369);
+     const ZU = "shaderPackListingView",
+       nU = "shaderPackListingFilterOpen";
+ 
+     function TU() {
+       var UU;
+       const [oU, yU] = (0, kU.d)(ZU, RU.F[0]);
+       return [null !== (UU = RU.F.find((UU => UU === oU))) && void 0 !== UU ? UU : RU.F[0], yU]
+     }
+ 
+     function hU() {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L18-L62` → after: `L38-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L38-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L38-L56) · [Before (L18-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L18-L62)

```diff
-         stored: PV,
-         info: cV
-       } = await async function(VV, XV) {
-         const PV = await async function(VV) {
-           const XV = await fetch(VV);
-           if (!XV.ok) throw new Error(`Couldn't fetch the shader pack at ${VV}: HTTP ${XV.status}`);
-           const PV = await XV.json();
-           if (!(0, tV.i)(PV)) throw new Error(`The shader pack at ${VV} isn't a shader pack listing source`);
-           return PV
-         }(VV);
-         if (!(0, SV.f)(PV.apiVersion)) throw new Error(`The pack is for shader pack API version ${PV.apiVersion}; this build runs version ${SV.c}`);
-         const gV = {
-             manifest: {
-               apiVersion: PV.apiVersion,
-               name: PV.name,
-               author: PV.author,
- ... (29 more removed lines; see GitHub link above)
+         userContext: UU,
+         isUserContextUpdating: oU
+       } = (0, MU.c)(), [yU, RU] = (0, qU.useState)(null), VU = (0, qU.useRef)(new Set);
+ 
+       function kU(UU, oU) {
+         RU((yU => {
+           const qU = new Set(yU);
+           return oU ? qU.add(UU) : qU.delete(UU), qU
+         }))
+       }
+       return (0, qU.useEffect)((() => {
+         if (oU) return;
+         let yU = !1;
+         return DU.b.getFavouriteShaderPacks(UU).then((UU => {
+           yU || RU(new Set(UU))
+         })).catch((UU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L64-L69` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L58-L68) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L64-L69)

```diff
-         return {
-           stored: {
-             ...gV,
-             validation: LV
-           },
-           info: cV
+       }), [UU, oU]), {
+         isFavourite: UU => null === yU ? null : yU.has(UU),
+         toggle: function(oU) {
+           if (null === yU || VU.current.has(oU)) return;
+           VU.current.add(oU);
+           const qU = !yU.has(oU);
+           kU(oU, qU), (qU ? DU.b.favouriteShaderPack(UU, oU) : DU.b.unfavouriteShaderPack(UU, oU)).catch((UU => {
+             console.error("Failed to change a favourite shader pack", UU), kU(oU, !qU)
+           })).finally((() => {
+             VU.current.delete(oU)
+           }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L89-L109` → after: `L73-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L73-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L73-L99) · [Before (L89-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L89-L109)

```diff
-   8130: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       forgetOwnShaderPack: () => YV,
-       forgetShaderPackActiveHint: () => uV,
-       isOtherApiVersion: () => dV,
-       isShaderPackActive: () => FV,
-       isShaderPackChangePending: () => WV,
-       loadOwnShaderPack: () => sV,
-       markShaderPackChangePending: () => rV,
-       pageShaderPackValidationVersion: () => aV,
-       reconcileStoredShaderPackHint: () => zV,
-       removeShaderPack: () => OV,
-       replaceShaderPack: () => CV,
-       restoreOwnShaderPack: () => eV,
-       saveShaderPack: () => wV,
-       saveShaderPackIfNone: () => UV,
- ... (5 more removed lines; see GitHub link above)
+   8055: (UU, oU, yU) => {
+     yU.d(oU, {
+       $: () => xU,
+       B: () => pU,
+       D: () => wU,
+       F: () => GU,
+       G: () => nU,
+       H: () => QU,
+       L: () => mU,
+       M: () => tU,
+       P: () => zU,
+       Q: () => VU,
+       S: () => vU,
+       W: () => MU,
+       Z: () => kU,
+       d: () => KU,
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L111-L118` → after: `L101-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L101-L109) · [Before (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L111-L118)

```diff
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(42),
-       IV = PV(820),
-       SV = PV(4422),
-       gV = PV(4436);
-     const jV = "shaderPackChangePending",
-       ZV = "shaderPackOwn";
+     var qU = yU(8060),
+       RU = yU(183),
+       DU = yU(5931);
+     const VU = "/shader-packs",
+       kU = `${VU}/publish`;
+ 
+     function MU(UU) {
+       return `${VU}/${encodeURIComponent(UU)}`
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L122-L166` → after: `L274-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L274-L284) · [Before (L122-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L122-L166)

```diff
-       return {
-         manifest: VV.manifest,
-         files: (0, tV.x)(VV.files),
-         validation: XV,
-         ...PV && {
-           listing: PV
-         }
-       }
-     }
- 
-     function kV(VV) {
-       return Object.keys(VV.files).map((XV => ({
-         path: XV,
-         source: VV.files[XV]
-       })))
-     }
- ... (29 more removed lines; see GitHub link above)
+       return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
+     }
+   },
+   8068: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU
+     });
+     var qU = yU(68),
+       RU = yU(38);
+ 
+     function DU(UU, oU) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L168-L264` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L286-L289) · [Before (L168-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L168-L264)

```diff
-       return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
-     }
- 
-     function YV() {
-       return TV((async () => {
-         await fV.i.removeItem(ZV)
-       }))
-     }
- 
-     function UV(VV, XV) {
-       return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
-     }
- 
-     function CV(VV, XV, PV) {
-       return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
-     }
- ... (81 more removed lines; see GitHub link above)
+       const [DU, VU] = (0, qU.useState)(null !== (yU = RU.k.getItem(UU)) && void 0 !== yU ? yU : oU);
+       return [DU, oU => {
+         RU.k.setItem(UU, oU), VU(oU)
+       }]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L267-L348` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L292) · [Before (L267-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L267-L348)

```diff
-   8123: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => gV,
-       h: () => SV
-     });
-     var tV = PV(8130),
-       pV = PV(4436),
-       fV = PV(127);
-     const IV = 100;
-     async function SV(VV, XV) {
-       var PV;
-       let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
-       const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
-       if (IV.errors.length > 0) return jV(VV, IV.errors, IV.offInStrict);
-       const SV = await async function(VV) {
-         if (!VV) return null;
- ... (66 more removed lines; see GitHub link above)
+   8060: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L354-L360` → after: `L297-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L297-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L297-L304) · [Before (L354-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L354-L360)

```diff
-       J: () => bV,
-       N: () => ZV,
-       R: () => YV,
-       U: () => cV,
-       Y: () => jV,
-       b: () => LV,
-       f: () => wV,
+       I: () => hU,
+       M: () => nU,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
+       c: () => mU,
+       d: () => wU,
+       g: () => CU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L362-L363` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L306-L307) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L362-L363)

```diff
-       i: () => kV,
-       m: () => sV,
+       k: () => eU,
+       l: () => pU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L367` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L312) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L367)

```diff
-       x: () => UV
+       y: () => sU,
+       z: () => DU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L405` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L360) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L405)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L416` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L371) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L416)

```diff
-       return `shaderPacks/${VV}/${XV}.json`
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L420` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L375) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L420)

```diff
-       return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L424` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/149.js#L379) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/149.js#L424)

```diff
-       return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150, 159, 160];
+ export const ids = [150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L453) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   43807: (VV, XV, PV) => {
+   44423: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ShaderPackCategory: () => cU
+     });
+     var qU = yU(68),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(99),
+       kU = yU(8114),
+       MU = yU(376),
+       ZU = yU(8150),
+       nU = yU(8146),
+       TU = yU(4477),
+       hU = yU(36215),
+       PU = yU(4479),
+       pU = yU(8055),
+ ... (434 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L7` → after: `L469-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L469-L479) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L7)

```diff
-       installListedShaderPack: () => ZV
+       db: () => NU,
+       f: () => OU,
+       hb: () => FU,
+       j: () => CU,
+       jb: () => YU,
+       k: () => hU,
+       l: () => TU,
+       o: () => AU,
+       s: () => PU,
+       w: () => HU,
+       y: () => gU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L9-L15` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L481-L671) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L9-L15)

```diff
-     var tV = PV(8046),
-       pV = PV(4408),
-       fV = PV(1351),
-       IV = PV(8105),
-       SV = PV(4400),
-       gV = PV(8130),
-       jV = PV(8123);
+     var qU = yU(8060),
+       RU = yU(183),
+       DU = yU(5931);
+     const VU = "/shader-packs",
+       kU = `${VU}/publish`;
+ 
+     function MU(UU) {
+       return `${VU}/${encodeURIComponent(UU)}`
+     }
+     let ZU = null;
+ 
+     function nU(UU) {
+       ZU = UU
+     }
+ 
+     function TU() {
+ ... (175 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L17-L210` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L673-L677) · [Before (L17-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L17-L210)

```diff
-       const XV = await (0, IV.loadPageShaderPackCompiler)();
-       if (null === XV) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const PV = await cV(VV, XV);
-       return "failed" === PV.kind ? PV : await (0, gV.saveShaderPack)(PV.stored, XV) ? ((0, gV.markShaderPackChangePending)(), PV) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function cV(VV, XV) {
-       const PV = await async function(VV) {
-         let {
-           packId: XV,
-           sourceHash: PV
- ... (178 more removed lines; see GitHub link above)
+       const {
+         PRESET_SOURCES: oU
+       } = await yU.e(230).then((() => yU(36219)));
+       return (0, qU.h)(oU[UU])
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L214-L273` → after: `L681-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L681-L683) · [Before (L214-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L214-L273)

```diff
-         manifest: VV.manifest,
-         files: (0, tV.x)(VV.files),
-         validation: XV,
-         ...PV && {
-           listing: PV
-         }
-       }
-     }
- 
-     function kV(VV) {
-       return Object.keys(VV.files).map((XV => ({
-         path: XV,
-         source: VV.files[XV]
-       })))
-     }
-     let LV = Promise.resolve();
- ... (44 more removed lines; see GitHub link above)
+         ...(0, RU.toStoredShaderPack)(UU, oU),
+         preset: yU
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L276-L355` → after: `L686-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L686-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L686-L696) · [Before (L276-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L276-L355)

```diff
-       const PV = await fV.i.setItem(SV.d, VV);
-       return PV && vV(VV, XV), PV
-     }
-     async function EV() {
-       await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
-     }
- 
-     function OV() {
-       return TV(EV)
-     }
- 
-     function FV(VV, XV) {
-       return "active" === KV(VV, XV).kind
-     }
- 
-     function KV(VV, XV) {
- ... (64 more removed lines; see GitHub link above)
+       if (!VU(UU.preset)) return UU;
+       let yU;
+       try {
+         yU = MU(await kU(UU.preset), null, UU.preset)
+       } catch (qU) {
+         return console.error(`Failed to load shader pack preset ${UU.preset}`, qU), UU
+       }
+       return function(UU, oU) {
+         const yU = Object.keys(UU.files);
+         return JSON.stringify(UU.manifest) === JSON.stringify(oU.manifest) && yU.length === Object.keys(oU.files).length && yU.every((yU => Object.hasOwn(oU.files, yU) && UU.files[yU] === oU.files[yU]))
+       }(UU, yU) ? UU : await (0, RU.replaceShaderPack)(UU, yU, oU) ? yU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L358-L439` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L699) · [Before (L358-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L358-L439)

```diff
-   8123: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => gV,
-       h: () => SV
-     });
-     var tV = PV(8130),
-       pV = PV(4436),
-       fV = PV(127);
-     const IV = 100;
-     async function SV(VV, XV) {
-       var PV;
-       let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
-       const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
-       if (IV.errors.length > 0) return jV(VV, IV.errors, IV.offInStrict);
-       const SV = await async function(VV) {
-         if (!VV) return null;
- ... (66 more removed lines; see GitHub link above)
+   8060: (UU, oU, yU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L445-L451` → after: `L704-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L704-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L704-L711) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L445-L451)

```diff
-       J: () => bV,
-       N: () => ZV,
-       R: () => YV,
-       U: () => cV,
-       Y: () => jV,
-       b: () => LV,
-       f: () => wV,
+       I: () => hU,
+       M: () => nU,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
+       c: () => mU,
+       d: () => wU,
+       g: () => CU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L453-L454` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L713-L714) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L453-L454)

```diff
-       i: () => kV,
-       m: () => sV,
+       k: () => eU,
+       l: () => pU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L458` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L718-L719) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L458)

```diff
-       x: () => UV
+       y: () => sU,
+       z: () => DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L496` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L767) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L496)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L507` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L778) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L507)

```diff
-       return `shaderPacks/${VV}/${XV}.json`
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L511` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L782) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L511)

```diff
-       return null === XV.renderId ? CV(VV, XV.baselineVersion, PV, tV) : `${VV}/${function(VV,XV,PV,tV){return`shaderPacks/${VV}/${XV}/${PV}-${tV}.webp`}(XV.packId,XV.renderId,PV,tV)}`
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L515` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/150.js#L786) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/150.js#L515)

```diff
-       return `${VV}/${function(VV,XV,PV){return`shaderPacks/baseline/${VV}/${XV}-${PV}.webp`}(XV,PV,tV)}`
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151, 232, 233];
+ export const ids = [151, 162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   36431: (VV, XV, PV) => {
+   36224: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L6)

```diff
-       e: () => fV
+       startHarnessShaderPack: () => TU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L25` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L78) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L25)

```diff
-     var tV = PV(411),
-       pV = PV(36440);
- 
-     function fV(VV, XV, PV) {
-       const fV = Object.entries(XV).sort(((VV, XV) => XV[1] - VV[1])),
-         IV = (0, tV.Cb)(VV);
-       IV.push(VV ? "\n\n" : "\n");
-       for (const [pV, LV] of fV) {
-         var SV, gV, jV;
-         const VV = null !== (SV = null === PV || void 0 === PV || null === (gV = PV[pV]) || void 0 === gV ? void 0 : gV.icon) && void 0 !== SV ? SV : `${pV} Enchantment`;
-         IV.push({
-           icon: VV,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), IV.push({
- ... (2 more removed lines; see GitHub link above)
+     var qU = yU(8060),
+       RU = yU(4466),
+       DU = yU(8139),
+       VU = yU(8114),
+       kU = yU(4459),
+       MU = yU(4447),
+       ZU = yU(4486),
+       nU = yU(8146);
+     async function TU(UU, oU) {
+       const {
+         stored: yU,
+         info: TU
+       } = await async function(UU, oU) {
+         const yU = await async function(UU) {
+           const oU = await fetch(UU);
+           if (!oU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${oU.status}`);
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L27-L49` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L80-L85) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L27-L49)

```diff
-       IV.push({
-         str: "\n"
-       });
-       for (const [tV, LV] of fV) {
-         var ZV, cV, bV, kV;
-         const VV = null !== (ZV = null === PV || void 0 === PV || null === (cV = PV[tV]) || void 0 === cV ? void 0 : cV.icon) && void 0 !== ZV ? ZV : `${tV} Enchantment`,
-           XV = null !== (bV = null === PV || void 0 === PV || null === (kV = PV[tV]) || void 0 === kV ? void 0 : kV.description) && void 0 !== bV ? bV : (0, pV.i)(tV);
-         IV.push({
-           icon: VV,
-           style: {
-             fontSize: "1.25rem",
-             opacity: .75
-           }
-         }), IV.push({
-           str: XV,
-           style: {
- ... (7 more removed lines; see GitHub link above)
+       return TU.runsInMode ? ((0, MU.setHarnessUrlShaderPack)(yU, oU), {
+         info: TU,
+         problem: null
+       }) : {
+         info: TU,
+         problem: `The shader pack runs nothing in ${oU} mode`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L54-L64` → after: `L89-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L89-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L89-L109) · [Before (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L54-L64)

```diff
-   36445: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => jV,
-       f: () => eV,
-       g: () => wV,
-       i: () => gV,
-       m: () => nV,
-       o: () => ZV,
-       p: () => bV,
-       t: () => TV,
-       x: () => cV
+   8150: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       forgetOwnShaderPack: () => eU,
+       forgetShaderPackActiveHint: () => NU,
+       isOtherApiVersion: () => AU,
+       isShaderPackActive: () => JU,
+       isShaderPackChangePending: () => QU,
+       loadOwnShaderPack: () => FU,
+       markShaderPackChangePending: () => YU,
+       pageShaderPackValidationVersion: () => HU,
+       reconcileStoredShaderPackHint: () => xU,
+       removeShaderPack: () => OU,
+       replaceShaderPack: () => sU,
+       restoreOwnShaderPack: () => KU,
+       saveShaderPack: () => CU,
+       saveShaderPackIfNone: () => lU,
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L66-L80` → after: `L111-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L111-L119) · [Before (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L66-L80)

```diff
-     var tV = PV(396),
-       pV = PV(674),
-       fV = PV(411),
-       IV = PV(3325),
-       SV = PV(36431);
- 
-     function gV(VV, XV) {
-       var PV;
-       let {
-         player: tV,
-         chestOrCreative: pV
-       } = VV;
-       var fV;
-       return XV < tV.length ? null !== (fV = tV[XV]) && void 0 !== fV ? fV : null : null !== (PV = pV[XV - tV.length]) && void 0 !== PV ? PV : null
-     }
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
+     const ZU = "shaderPackChangePending",
+       nU = "shaderPackOwn";
+     let TU = null;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L82-L84` → after: `L121-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L121-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L121-L129) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L82-L84)

```diff
-     function jV(VV) {
-       var XV;
-       return null !== (XV = VV.amount) && void 0 !== XV ? XV : 0
+     function hU(UU, oU, yU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, qU.A)(UU.files),
+         validation: oU,
+         ...yU && {
+           listing: yU
+         }
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L88` → after: `L133-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L133-L136) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L88)

```diff
-       return 0 === VV.button || void 0 === VV.button
+       return Object.keys(UU.files).map((oU => ({
+         path: oU,
+         source: UU.files[oU]
+       })))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L92` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L141-L142) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L92)

```diff
-       return !!VV.shiftKey
+       const oU = pU.then(UU);
+       return pU = oU.catch((() => {})), oU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L95-L96` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L145-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L145-L149) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L95-L96)

```diff
-     function bV(VV) {
-       return "touches" in VV || "touch" === VV.pointerType || "pen" === VV.pointerType
+     function CU(UU, oU) {
+       return mU((async () => {
+         const yU = await rU(UU, oU);
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L102-L104` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L153-L156) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L102-L104)

```diff
-       var PV;
-       const tV = null === (PV = VV[XV]) || void 0 === PV ? void 0 : PV.displayName;
-       return (0, pV.K)(tV) ? "string" !== typeof XV ? "" : (!kV.has(XV) && kV.size < LV && (kV.add(XV), console.warn(`No item called "${XV}", so its hover shows the name as given`)), XV) : tV
+       return mU((async () => {
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L107-L117` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L159-L160) · [Before (L107-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L107-L117)

```diff
-     function wV(VV, XV, PV) {
-       var gV, jV, ZV, cV, bV, kV, LV, wV, nV, eV, sV, YV, UV, CV;
-       const lV = VV.attributes,
-         EV = null !== (gV = null === (jV = XV[VV.name]) || void 0 === jV ? void 0 : jV.rootName) && void 0 !== gV ? gV : VV.name,
-         OV = null !== (ZV = null !== (cV = lV.customDisplayName) && void 0 !== cV ? cV : null === (bV = XV[VV.name]) || void 0 === bV ? void 0 : bV.displayName) && void 0 !== ZV ? ZV : TV(XV, EV);
-       let FV = OV;
-       const KV = null === (kV = lV.customAttributes) || void 0 === kV ? void 0 : kV.enchantmentTier;
-       KV && (FV = (0, fV.Cb)(OV, {
-         colour: fV.vb[KV]
-       }));
-       const rV = null !== (LV = null !== (wV = null !== (nV = function(VV, XV) {
+     function KU(UU) {
+       return mU((async () => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L119-L339` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L162-L164) · [Before (L119-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L119-L339)

```diff
-         if (void 0 === VV || null !== (PV = XV.customAttributes) && void 0 !== PV && PV.author) return VV;
-         const pV = (0, tV.cc)(VV);
-         return pV.every((VV => "string" === typeof VV)) ? VV : pV.map((VV => "string" === typeof VV ? VV : {
-           icon: VV.icon,
-           style: {
-             fontSize: "1.5em"
-           }
-         }))
-       }(lV.customDescription, lV)) && void 0 !== nV ? nV : null === (eV = XV[VV.name]) || void 0 === eV ? void 0 : eV.description) && void 0 !== wV ? wV : null === (sV = XV[EV]) || void 0 === sV ? void 0 : sV.description) && void 0 !== LV ? LV : "";
-       let WV = rV;
-       if (null !== (YV = lV.customAttributes) && void 0 !== YV && YV.enchantments) WV = (0, SV.e)(rV, lV.customAttributes.enchantments, lV.customAttributes.enchantmentData);
-       else if (PV[EV]) WV = (0, fV.Cb)(rV), WV.push({
-         str: "\n"
-       }), WV.push({
-         str: "Enchantable",
-         style: {
- ... (205 more removed lines; see GitHub link above)
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L341-L352` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L166-L168) · [Before (L341-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L341-L352)

```diff
- 
-     function eV(VV) {
-       let XV;
-       if ("number" === typeof VV) {
-         const PV = document.querySelector(`[data-inven-idx="${VV}"]`);
-         if (!PV) return null;
-         XV = PV.getBoundingClientRect()
-       } else XV = VV.getBoundingClientRect();
-       return {
-         x: XV.left + XV.width / 2,
-         y: XV.top + XV.height / 2
-       }
+     async function FU() {
+       var UU;
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L368-L390` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L171-L174) · [Before (L368-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L368-L390)

```diff
-     function jV(VV) {
-       let {
-         text: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, fV.F)(), [tV, jV] = (0, IV.h)();
-       return (0, gV.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, gV.jsx)("div", {
-           className: "CopyTextRowText",
-           children: XV
-         }), (0, gV.jsx)(SV.d, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             (0, pV.e)(XV).catch((VV => {
- ... (7 more removed lines; see GitHub link above)
+     function eU() {
+       return mU((async () => {
+         await DU.h.removeItem(nU)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L399-L433` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L177-L178) · [Before (L399-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L399-L433)

```diff
-     function wV(VV) {
-       let {
-         show: XV,
-         onClose: PV
-       } = VV;
-       const {
-         requestedGameNameWithVariation: tV,
-         lobbyName: pV,
-         shownLobbyName: fV
-       } = (0, LV.h)("connectedGame"), IV = (0, bV.d)(tV, pV, !1);
-       return kV.featureFlags.canUseInviteLinks && (0, gV.jsx)(cV.c, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: XV,
-         close: PV,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (19 more removed lines; see GitHub link above)
+     function lU(UU, oU) {
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L436-L441` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L181-L182) · [Before (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L436-L441)

```diff
-     function nV() {
-       var VV;
-       const XV = null !== (VV = eV(kV.featureFlags.canUseInviteLinks)) && void 0 !== VV ? VV : "Loading Link...";
-       return kV.featureFlags.canUseInviteLinks && (0, gV.jsx)(jV, {
-         text: XV
-       })
+     function sU(UU, oU, yU) {
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L443-L456` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L184-L186) · [Before (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L443-L456)

```diff
- 
-     function eV(VV) {
-       const [XV, PV] = (0, tV.useState)(null);
-       return (0, tV.useEffect)((() => {
-         if (!VV) return;
-         let XV = !0;
-         return (0, ZV.A)().then((VV => {
-           XV && PV(VV)
-         })).catch((VV => {
-           console.error("Failed to get invite link:", VV)
-         })), () => {
-           XV = !1
-         }
-       }), [VV]), XV
+     async function rU(UU, oU) {
+       const yU = await DU.h.setItem(kU.b, UU);
+       return yU && zU(UU, oU), yU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L458-L474` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L188-L189) · [Before (L458-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L458-L474)

```diff
-   },
-   36410: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => jV
-     });
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(2337),
-       SV = PV(1452);
- 
-     function gV(VV) {
-       const XV = Math.floor(VV / 3600),
-         PV = Math.floor(VV % 3600 / 60),
-         tV = Math.floor(VV % 60),
-         pV = `${PV.toString().padStart(2,"0")}:${tV.toString().padStart(2,"0")}`;
- ... (1 more removed lines; see GitHub link above)
+     async function aU() {
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L512-L570` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L192-L193) · [Before (L512-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L512-L570)

```diff
-     function gV(VV) {
-       let {
-         tier: XV,
-         state: PV,
-         progress: tV,
-         size: gV = "large"
-       } = VV;
-       const jV = pV()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === gV,
-         SeasonPassTierNodeLarge: "large" === gV,
-         SeasonPassTierNodeReached: "reached" === PV,
-         SeasonPassTierNodeEarning: "earning" === PV
-       });
-       if ("earning" !== PV || "large" === gV) return (0, fV.jsx)("span", {
-         className: jV,
-         children: (0, fV.jsx)("span", {
- ... (43 more removed lines; see GitHub link above)
+     function OU() {
+       return mU(aU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L581-L585` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L197) · [Before (L581-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L581-L585)

```diff
-       var PV;
-       const [fV, IV] = (0, tV.useState)(null !== (PV = pV.l.getItem(VV)) && void 0 !== PV ? PV : XV);
-       return [fV, XV => {
-         pV.l.setItem(VV, XV), IV(XV)
-       }]
+       return "active" === GU(UU, oU).kind
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L602-L603` → after: `L201-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L201-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L201-L227) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L602-L603)

```diff
-       const PV = (0, SV.r)(VV, (VV => (0, IV.h)(XV, VV, (0, tV.b)(VV, null))));
-       JSON.stringify(PV) !== JSON.stringify(jV) && (jV = PV, pV.j.mZ(gV, PV, !0))
+       var yU;
+       if (null === UU) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (AU(UU)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === oU) return {
+         kind: "none",
+         reason: "noCompiler"
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L607` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L231) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L607)

```diff
-       return (0, fV.j)(gV, jV)
+       DU.n.setItem(ZU, performance.timeOrigin)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L636-L637` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L234-L235) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L636-L637)

```diff
-     function SV(VV) {
-       return Object.keys(VV).some((XV => !!VV[XV].bedwars))
+     function QU() {
+       return DU.n.getItem(ZU) === performance.timeOrigin
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L641-L653` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L239) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L641-L653)

```diff
-       const XV = [],
-         PV = [];
-       for (const tV of (0, pV.q)(VV)) {
-         const pV = VV[tV].bedwars;
-         pV ? XV.push({
-           categoryKey: tV,
-           tab: pV.tab
-         }) : PV.push({
-           categoryKey: tV,
-           tab: null
-         })
-       }
-       return [...XV, ...PV]
+       return !(0, RU.k)(UU.manifest.apiVersion)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L657-L667` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L243) · [Before (L657-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L657-L667)

```diff
-       return gV(VV).map((VV => {
-         let {
-           categoryKey: XV
-         } = VV;
-         return XV
-       }))
-     }
- 
-     function ZV(VV, XV) {
-       var PV, tV;
-       return null !== (PV = null === (tV = gV(VV).find((VV => VV.tab === XV))) || void 0 === tV ? void 0 : tV.categoryKey) && void 0 !== PV ? PV : null
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L671-L672` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L247-L248) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L671-L672)

```diff
-       const PV = VV.bedwars;
-       return null !== PV && void 0 !== PV && PV.lost ? "lost" : !1 === VV.canBuy || null !== PV && void 0 !== PV && PV.tiers && PV.tiers.owned >= PV.tiers.total ? "done" : XV ? "buy" : "short"
+       var yU;
+       return (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.headerVersion) !== HU(oU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L676-L678` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L252-L253) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L676-L678)

```diff
-       return (0, pV.q)(VV).filter((XV => {
-         var PV;
-         return !(null !== (PV = VV[XV].bedwars) && void 0 !== PV && PV.board)
+       return mU((async () => {
+         zU(await (0, kU.c)(!0), UU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L682-L718` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L257-L260) · [Before (L682-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L682-L718)

```diff
-     function kV(VV) {
-       const XV = [];
-       for (const pV of tV)
-         for (const tV in VV) {
-           var PV;
-           const fV = VV[tV].bedwars;
-           (null === fV || void 0 === fV || null === (PV = fV.board) || void 0 === PV ? void 0 : PV.stat) === pV && fV.tiers && XV.push({
-             stat: pV,
-             itemKey: tV,
-             prices: fV.board.prices,
-             owned: fV.tiers.owned
-           })
-         }
-       return XV
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     function NU() {
+       return mU((async () => {
+         DU.k.removeItem(VU.e)
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L722-L729` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L264) · [Before (L722-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L722-L729)

```diff
-       if (!SV(VV)) return null;
-       const PV = function(VV) {
-         return null !== ZV(VV, "quickBuy") ? "quickBuy" : null !== ZV(VV, "upgrades") ? "upgrades" : null
-       }(VV);
-       return {
-         opens: PV && ZV(VV, PV),
-         goldDot: TV(VV, XV)
-       }
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L732` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L267) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L732)

```diff
-   36336: (VV, XV, PV) => {
+   8146: (UU, oU, yU) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L737-L801` → after: `L272-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L272-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L272-L282) · [Before (L737-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L737-L801)

```diff
-     const tV = "image/jpeg",
-       pV = "jpg"
-   },
-   36341: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => gV,
-       f: () => jV,
-       g: () => ZV
-     });
-     var tV = PV(1999),
-       pV = PV(5034),
-       fV = PV(112),
-       IV = PV(2082),
-       SV = PV(36336);
- 
-     function gV() {
- ... (49 more removed lines; see GitHub link above)
+     var qU = yU(8150),
+       RU = yU(4486),
+       DU = yU(128);
+     const VU = 100;
+     async function kU(UU, oU) {
+       var yU;
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
+       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
+       if (VU.errors.length > 0) return ZU(UU, VU.errors, VU.offInStrict);
+       const kU = await async function(UU) {
+         if (!UU) return null;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L803-L815` → after: `L284-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L284-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L284-L287) · [Before (L803-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L803-L815)

```diff
-           const VV = document.createElement("canvas");
-           VV.width = SV, VV.height = SV;
-           const PV = VV.getContext("2d", {
-             willReadFrequently: !0
-           });
-           return PV.drawImage(XV, 0, 0, SV, SV),
-             function(VV) {
-               for (let XV = 0; XV < VV.length; XV += 4)
-                 if (VV[XV] > gV || VV[XV + 1] > gV || VV[XV + 2] > gV) return !1;
-               return !0
-             }(PV.getImageData(0, 0, SV, SV).data)
-         } finally {
-           XV.close()
+           const oU = await (0, DU.K)(UU);
+           return oU ? await oU.requestDevice() : null
+         } catch (oU) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", oU), null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L818-L827` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L317-L319) · [Before (L818-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L818-L827)

```diff
-         return console.warn("Screenshot mode: couldn't check whether a photo is blank", XV), !1
-       }
-     }
-     var ZV = PV(36336);
-     const cV = 8294400,
-       bV = .92,
-       kV = 3;
-     class LV extends Error {
-       constructor(VV) {
-         super(`The photo came out blank ${VV} times`), this.name = "BlankPhotoError"
+         return console.error("Couldn't validate the shader pack on WebGPU.", nU), null
+       } finally {
+         kU.destroy()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L830-L834` → after: `L322-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L322-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L322-L335) · [Before (L830-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L830-L834)

```diff
- 
-     function TV() {
-       (0, fV.d)(), tV.b.set({
-         screenshotMode: !0
-       })
+     async function MU(UU, oU) {
+       var yU;
+       if (!(0, qU.shaderPackNeedsCheck)(UU, oU) || (0, qU.isOtherApiVersion)(UU)) return UU;
+       const RU = await kU(oU, (0, qU.storedShaderPackFiles)(UU));
+       if (!RU) return UU;
+       const DU = !1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck,
+         VU = {
+           ...UU,
+           validation: DU ? RU : {
+             ...RU,
+             fromRecheck: !0
+           }
+         };
+       return await (0, qU.replaceShaderPack)(UU, VU, oU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), VU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L837-L914` → after: `L338-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L338-L344) · [Before (L837-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L837-L914)

```diff
-     function wV() {
-       tV.b.set({
-         screenshotMode: !1
-       })
-     }
-     async function nV() {
-       const VV = performance.now(),
-         XV = await async function(VV, XV) {
-           let PV = 0;
-           for (; PV < kV;) {
-             let pV;
-             try {
-               pV = await VV()
-             } catch (tV) {
-               if (0 === PV) throw tV;
-               return {
- ... (62 more removed lines; see GitHub link above)
+     function ZU(UU, oU, yU) {
+       return {
+         headerVersion: (0, qU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === oU.length,
+         errors: oU.slice(0, VU),
+         moreErrors: Math.max(0, oU.length - VU),
+         offInStrict: yU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L918` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L348) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L918)

```diff
-   36448: (VV, XV, PV) => {
+   8060: (UU, oU, yU) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L920` → after: `L350-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L350-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L350-L360) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L920)

```diff
-       e: () => SV,
+       B: () => kU,
+       E: () => VU,
+       F: () => qU,
+       I: () => hU,
+       M: () => nU,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
+       c: () => mU,
+       d: () => wU,
+       g: () => CU,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L924-L957` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L365-L368) · [Before (L924-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L924-L957)

```diff
-       q: () => IV
-     });
-     var tV = PV(674);
- 
-     function pV(VV, XV) {
-       return !(0, tV.K)(XV) && !(0, tV.K)(VV) && XV in VV
-     }
- 
-     function fV(VV, XV, PV) {
-       var pV, fV;
-       return (isNaN(PV) || (0, tV.K)(XV.currency) || !(0, tV.K)(VV) && XV.currency in VV && PV <= VV[XV.currency].amount) && (null === (pV = XV.canBuy) || void 0 === pV || pV) && !(null !== (fV = XV.hidden) && void 0 !== fV && fV)
-     }
- 
-     function IV(VV) {
-       return VV ? Object.keys(VV).sort(((XV, PV) => {
-         var tV, pV, fV, IV;
- ... (18 more removed lines; see GitHub link above)
+       q: () => MU,
+       u: () => RU,
+       y: () => sU,
+       z: () => DU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L959-L1000` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L370-L374) · [Before (L959-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L959-L1000)

```diff
-     var tV = PV(701),
-       pV = PV(1470),
-       fV = PV(36290);
-     const IV = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function SV() {
-       const {
-         noaDevTools: VV
-       } = await PV.e(284).then((() => PV(44155)));
-       return VV
-     }
-     const gV = new class {
-         constructor() {
-           this.loadHost = SV, this.tools = IV
-         }
-         setHost(VV) {
-           this.tools = null === VV ? IV : VV.tools, this.loadHost = null === VV ? SV : async () => VV
- ... (26 more removed lines; see GitHub link above)
+     const qU = ["forest", "desert", "water", "night", "cave"];
+     const RU = {
+         full: {
+           width: 3840,
+           height: 2160
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1002-L1003` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L376-L378) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1002-L1003)

```diff
-         capturePhoto: async () => {
-           throw new Error("No game is drawing yet")
+         large: {
+           width: 1920,
+           height: 1080
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1005-L1006` → after: `L380-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L380-L382) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1005-L1006)

```diff
-         snapshotNextFrame: async () => {
-           throw new Error("No game is drawing yet")
+         thumb: {
+           width: 640,
+           height: 360
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1039-L1046` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L385-L388) · [Before (L1039-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1039-L1046)

```diff
-       SV = {
-         player: fV,
-         store: IV,
-         showcase: {
-           ...IV,
-           target: [0, 1.9, 0]
-         }
-       };
+       DU = ["popular", "updated", "newest"],
+       VU = 3,
+       kU = 32,
+       MU = 300;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1049-L1199` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L391) · [Before (L1049-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1049-L1199)

```diff
-       VV instanceof Promise ? VV.then(XV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : XV(VV)
-     }
-     class jV {
-       constructor(VV) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
-       }
-       show(VV) {
-         var XV;
-         this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
-       }
-       resize(VV, XV) {
-         var PV;
- ... (135 more removed lines; see GitHub link above)
+       return UU.slice(0, oU).replace(/[\uD800-\uDBFF]$/, "")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1202-L1203` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L397-L400) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1202-L1203)

```diff
-     function fV() {
-       return tV
+     function PU(UU) {
+       const oU = UU,
+         yU = null === oU || void 0 === oU ? void 0 : oU.files;
+       return "number" === typeof(null === oU || void 0 === oU ? void 0 : oU.apiVersion) && "string" === typeof oU.name && (null === oU.author || "string" === typeof oU.author) && (void 0 === oU.keepCircleShadows || "boolean" === typeof oU.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1220` → after: `L404-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L404-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L404-L410) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1220)

```diff
-       return IV.includes(VV) && "string" === typeof XV && (0, pV.f)(VV, XV)
+       return {
+         apiVersion: oU.apiVersion,
+         name: UU.name,
+         author: UU.ownerName,
+         description: UU.description || null,
+         keepCircleShadows: !0 === oU.keepCircleShadows
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1224-L1229` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L416) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1224-L1229)

```diff
-       const XV = {};
-       for (const PV of IV) {
-         const tV = VV[PV];
-         void 0 !== tV && SV(PV, tV) && (XV[PV] = tV)
-       }
-       return XV
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1233` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L422-L423) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1233)

```diff
-       return 0 === Object.keys(VV).length
+       var oU;
+       return UU === KU || null !== (oU = null === UU || void 0 === UU ? void 0 : UU.startsWith(FU)) && void 0 !== oU && oU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1237-L1240` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L427) · [Before (L1237-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1237-L1240)

```diff
-       return Object.entries(VV).every((VV => {
-         let [PV, tV] = VV;
-         return XV[PV] === tV
-       }))
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1243-L1244` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L430-L431) · [Before (L1243-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1243-L1244)

```diff
-     function cV(VV, XV) {
-       return ZV(VV, XV) && ZV(XV, VV)
+     function sU(UU, oU, yU, qU) {
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1247-L1248` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/151.js#L434-L435) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/151.js#L1247-L1248)

```diff
-     function bV(VV, XV, PV) {
-       return VV.some(((VV, tV) => tV !== PV && !jV(VV) && cV(VV, XV)))
+     function rU(UU, oU, yU, qU) {
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 160];
+ export const ids = [152, 161, 162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L4)

```diff
-   8082: (VV, XV, PV) => {
+   43874: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L6)

```diff
-       e: () => IV
+       b: () => TU,
+       installListedShaderPack: () => nU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L23` → after: `L9-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L53) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L23)

```diff
-     var tV = PV(6476),
-       pV = PV(1452);
-     const fV = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function IV(VV) {
-       let {
-         diagnostics: XV,
-         more: PV = 0,
-         t: IV
+     var qU = yU(8060),
+       RU = yU(4466),
+       DU = yU(1449),
+       VU = yU(8114),
+       kU = yU(4459),
+       MU = yU(8150),
+       ZU = yU(8146);
+     async function nU(UU) {
+       const oU = await (0, VU.loadPageShaderPackCompiler)();
+       if (null === oU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const yU = await TU(UU, oU);
+       return "failed" === yU.kind ? yU : await (0, MU.saveShaderPack)(yU.stored, oU) ? ((0, MU.markShaderPackChangePending)(), yU) : {
+         kind: "failed",
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L25-L50` → after: `L55-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L55-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L55-L82) · [Before (L25-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L25-L50)

```diff
-       return (0, pV.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [XV.map(((VV, XV) => {
-           const PV = (0, tV.f)(VV),
-             SV = function(VV, XV) {
-               const PV = (0, tV.e)(null !== VV && void 0 !== VV ? VV : []);
-               if (0 === PV.length) return null;
-               return PV.map((VV => VV.map((VV => XV(fV[VV]))).join(", "))).join("; ")
-             }(VV.variants, IV);
-           return (0, pV.jsxs)("li", {
-             children: [PV && (0, pV.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: PV
-             }), VV.message, SV && (0, pV.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: IV("shaderPack:onlyIn", {
- ... (10 more removed lines; see GitHub link above)
+       if (!(0, kU.k)(VU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const TU = (0, RU.w)(yU.files);
+       if ("string" === typeof TU) return console.error(`A listed shader pack breaks the pack rules: ${TU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const hU = await (0, ZU.e)(oU, TU);
+       if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const PU = {
+         manifest: (0, qU.l)(UU, {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L53` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L85) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L53)

```diff
-   8087: (VV, XV, PV) => {
+   55743: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L55-L56` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L87) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L55-L56)

```diff
-       d: () => TV,
-       g: () => wV
+       followListingUpdates: () => hU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L58-L137` → after: `L89-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L89-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L89-L174) · [Before (L58-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L58-L137)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(6401),
-       SV = PV(1593),
-       gV = PV(1596),
-       jV = PV(1338),
-       ZV = PV(8096),
-       cV = PV(4996),
-       bV = PV(6476),
-       kV = PV(6482),
-       LV = PV(1452);
- 
-     function TV(VV) {
-       let {
-         busy: XV,
- ... (64 more removed lines; see GitHub link above)
+     var qU = yU(236),
+       RU = yU(21),
+       DU = yU(1860),
+       VU = yU(1377),
+       kU = yU(8114),
+       MU = yU(4459),
+       ZU = yU(43874),
+       nU = yU(8150);
+     const TU = ["apiVersion", "invalid", "errors"];
+     async function hU(UU, oU) {
+       const yU = await VU.userContextManager.getCurrentUserContext(),
+         hU = await DU.b.getShaderPackVersions(yU, [oU.packId]),
+         PU = function(UU, oU, yU) {
+           var qU;
+           if (void 0 === yU || "unlisted" === yU.status) return {
+             kind: "none"
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L140` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L177-L178) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L140)

```diff
-       }
+       }(UU, oU, PU, mU);
+       return void 0 === CU || (await (0, nU.replaceShaderPack)(UU, CU, mU) ? (null !== CU && CU.files === UU.files || (0, nU.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L143-L281` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L181) · [Before (L143-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L143-L281)

```diff
-   8096: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => jV,
-       f: () => ZV
-     });
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(4996);
-     const IV = 33554432,
-       SV = 1024,
-       gV = 65536;
-     async function jV(VV) {
-       const XV = (0, fV.m)(VV);
-       if (XV) {
-         if (XV.size > IV) throw new fV.c("shaderPack:loadZipTooBig", {
-           megabytes: String(IV / 1048576)
- ... (123 more removed lines; see GitHub link above)
+   8150: (UU, oU, yU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L303-L308` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L203-L208) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L303-L308)

```diff
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(42),
-       IV = PV(820),
-       SV = PV(4422),
-       gV = PV(4436);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L316` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L216) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L316)

```diff
-         files: (0, tV.x)(VV.files),
+         files: (0, qU.A)(UU.files),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L340` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L240) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L340)

```diff
-         return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L346-L347` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L246-L247) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L346-L347)

```diff
-         const PV = await (0, SV.f)(!0);
-         return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L354-L355` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L254-L255) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L354-L355)

```diff
-         const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
-         return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L360` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L260) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L360)

```diff
-       return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L365` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L265) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L365)

```diff
-         await fV.i.removeItem(ZV)
+         await DU.h.removeItem(nU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L370` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L270) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L370)

```diff
-       return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L374` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L274) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L374)

```diff
-       return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L377` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L277) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L377)

```diff
-       const PV = await fV.i.setItem(SV.d, VV);
+       const yU = await DU.h.setItem(kU.b, UU);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L381` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L281) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L381)

```diff
-       await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L423` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L323) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L423)

```diff
-       fV.p.setItem(jV, performance.timeOrigin)
+       DU.n.setItem(ZU, performance.timeOrigin)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L427-L435` → after: `L327-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L327-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L327-L335) · [Before (L427-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L427-L435)

```diff
-       return fV.p.getItem(jV) === performance.timeOrigin
-     }
- 
-     function dV(VV) {
-       return !(0, pV.f)(VV.manifest.apiVersion)
-     }
- 
-     function aV(VV) {
-       return cV ??= VV.ZJ((0, gV.shaderPackTextures)()), cV
+       return DU.n.getItem(ZU) === performance.timeOrigin
+     }
+ 
+     function AU(UU) {
+       return !(0, RU.k)(UU.manifest.apiVersion)
+     }
+ 
+     function HU(UU) {
+       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L445` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L345) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L445)

```diff
-         vV(await (0, SV.f)(!0), VV)
+         zU(await (0, kU.c)(!0), UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L451` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L351) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L451)

```diff
-         fV.l.removeItem(IV.d)
+         DU.k.removeItem(VU.e)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L456` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L356) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L456)

```diff
-       FV(VV, XV) ? fV.l.setItem(IV.d, !0) : fV.l.removeItem(IV.d)
+       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L459` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L359) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L459)

```diff
-   8123: (VV, XV, PV) => {
+   8146: (UU, oU, yU) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L462` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L362) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L462)

```diff
-       h: () => SV
+       e: () => kU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L464-L466` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L364-L366) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L464-L466)

```diff
-     var tV = PV(8130),
-       pV = PV(4436),
-       fV = PV(127);
+     var qU = yU(8150),
+       RU = yU(4486),
+       DU = yU(128);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L470-L471` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L370-L371) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L470-L471)

```diff
-       let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
-       const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
+       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L476` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L376) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L476)

```diff
-           const XV = await (0, fV.D)(VV);
+           const oU = await (0, DU.K)(UU);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L507` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L407) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L507)

```diff
-         return gV ? null : jV(VV, VV.LJ(XV.flat()), IV.offInStrict)
+         return MU ? null : ZU(UU, UU.sE(oU.flat()), VU.offInStrict)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L522` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/152.js#L422) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/152.js#L522)

```diff
-           validation: fV ? pV : {
+           validation: DU ? RU : {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 154, 160];
+ export const ids = [153, 235, 236];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L8)

```diff
-   36199: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       compilePagePack: () => ZV,
-       prefetchCompiler: () => gV,
-       reconcileHint: () => jV
+   36426: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L10-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L9) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L10-L14)

```diff
-     var tV = PV(8105),
-       pV = PV(8130),
-       fV = PV(4436),
-       IV = PV(8123),
-       SV = PV(36203);
+     var qU = yU(411),
+       RU = yU(36434);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L16-L53` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L11-L21) · [Before (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L16-L53)

```diff
-     function gV() {
-       (0, tV.loadPageShaderPackCompiler)()
-     }
-     async function jV() {
-       const VV = await (0, tV.loadPageShaderPackCompiler)();
-       await (VV ? (0, pV.reconcileStoredShaderPackHint)(VV) : (0, pV.forgetShaderPackActiveHint)())
-     }
-     async function ZV(VV) {
-       const XV = await (0, tV.loadPageShaderPackCompiler)();
-       if (!XV) return {
-         status: "none"
-       };
-       const PV = await (0, IV.d)(await (0, SV.withCurrentPreset)(VV, XV), XV),
-         gV = (0, pV.storedPackOutcome)(PV, XV);
-       if ("none" === gV.kind) return {
-         status: "none"
- ... (22 more removed lines; see GitHub link above)
+     function DU(UU, oU, yU) {
+       const DU = Object.entries(oU).sort(((UU, oU) => oU[1] - UU[1])),
+         VU = (0, qU.Pb)(UU);
+       VU.push(UU ? "\n\n" : "\n");
+       for (const [RU, pU] of DU) {
+         var kU, MU, ZU;
+         const UU = null !== (kU = null === yU || void 0 === yU || null === (MU = yU[RU]) || void 0 === MU ? void 0 : MU.icon) && void 0 !== kU ? kU : `${RU} Enchantment`;
+         VU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.5rem"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L55` → after: `L23-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L23-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L23-L49) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L55)

```diff
-         }
+         }), VU.push({
+           str: `${RU} ${null!==(ZU=(0,qU.ab)(pU))&&void 0!==ZU?ZU:pU}\n`
+         })
+       }
+       VU.push({
+         str: "\n"
+       });
+       for (const [qU, pU] of DU) {
+         var nU, TU, hU, PU;
+         const UU = null !== (nU = null === yU || void 0 === yU || null === (TU = yU[qU]) || void 0 === TU ? void 0 : TU.icon) && void 0 !== nU ? nU : `${qU} Enchantment`,
+           oU = null !== (hU = null === yU || void 0 === yU || null === (PU = yU[qU]) || void 0 === PU ? void 0 : PU.description) && void 0 !== hU ? hU : (0, RU.m)(qU);
+         VU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.25rem",
+             opacity: .75
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L59-L65` → after: `L54-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L54-L64) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L59-L65)

```diff
-   36203: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       SHADER_PACK_PRESETS: () => fV,
-       isShaderPackPreset: () => IV,
-       loadShaderPackPreset: () => SV,
-       toStoredPreset: () => gV,
-       withCurrentPreset: () => jV
+   36442: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU,
+       c: () => KU,
+       e: () => CU,
+       g: () => MU,
+       j: () => wU,
+       m: () => nU,
+       q: () => hU,
+       u: () => mU,
+       x: () => TU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L67-L69` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L66-L80) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L67-L69)

```diff
-     var tV = PV(8096),
-       pV = PV(8130);
-     const fV = ["low", "high", "ultra"];
+     var qU = yU(390),
+       RU = yU(734),
+       DU = yU(411),
+       VU = yU(3350),
+       kU = yU(36426);
+ 
+     function MU(UU, oU) {
+       var yU;
+       let {
+         player: qU,
+         chestOrCreative: RU
+       } = UU;
+       var DU;
+       return oU < qU.length ? null !== (DU = qU[oU]) && void 0 !== DU ? DU : null : null !== (yU = RU[oU - qU.length]) && void 0 !== yU ? yU : null
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L72` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L83-L84) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L72)

```diff
-       return fV.includes(VV)
+       var oU;
+       return null !== (oU = UU.amount) && void 0 !== oU ? oU : 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L74-L78` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L86-L88) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L74-L78)

```diff
-     async function SV(VV) {
-       const {
-         PRESET_SOURCES: XV
-       } = await PV.e(227).then((() => PV(36211)));
-       return (0, tV.f)(XV[VV])
+ 
+     function nU(UU) {
+       return 0 === UU.button || void 0 === UU.button
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L81-L85` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L91-L92) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L81-L85)

```diff
-     function gV(VV, XV, PV) {
-       return {
-         ...(0, pV.toStoredShaderPack)(VV, XV),
-         preset: PV
-       }
+     function TU(UU) {
+       return !!UU.shiftKey
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L87-L98` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L94-L96) · [Before (L87-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L87-L98)

```diff
-     async function jV(VV, XV) {
-       if (!IV(VV.preset)) return VV;
-       let PV;
-       try {
-         PV = gV(await SV(VV.preset), null, VV.preset)
-       } catch (tV) {
-         return console.error(`Failed to load shader pack preset ${VV.preset}`, tV), VV
-       }
-       return function(VV, XV) {
-         const PV = Object.keys(VV.files);
-         return JSON.stringify(VV.manifest) === JSON.stringify(XV.manifest) && PV.length === Object.keys(XV.files).length && PV.every((PV => Object.hasOwn(XV.files, PV) && VV.files[PV] === XV.files[PV]))
-       }(VV, PV) ? VV : await (0, pV.replaceShaderPack)(VV, PV, XV) ? PV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
+ 
+     function hU(UU) {
+       return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L100-L130` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L98-L104) · [Before (L100-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L100-L130)

```diff
-   },
-   8096: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => jV,
-       f: () => ZV
-     });
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(4996);
-     const IV = 33554432,
-       SV = 1024,
-       gV = 65536;
-     async function jV(VV) {
-       const XV = (0, fV.m)(VV);
-       if (XV) {
-         if (XV.size > IV) throw new fV.c("shaderPack:loadZipTooBig", {
- ... (15 more removed lines; see GitHub link above)
+     const PU = new Set,
+       pU = 50;
+ 
+     function mU(UU, oU) {
+       var yU;
+       const qU = null === (yU = UU[oU]) || void 0 === yU ? void 0 : yU.displayName;
+       return (0, RU.P)(qU) ? "string" !== typeof oU ? "" : (!PU.has(oU) && PU.size < pU && (PU.add(oU), console.warn(`No item called "${oU}", so its hover shows the name as given`)), oU) : qU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L132-L137` → after: `L106-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L106-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L106-L137) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L132-L137)

```diff
-     async function ZV(VV) {
-       return cV(Object.keys(VV).map((XV => {
-         const PV = (new TextEncoder).encode(VV[XV]);
-         return {
-           path: XV,
-           read: async VV => PV.byteLength > VV ? null : PV
+ 
+     function CU(UU, oU, yU) {
+       var MU, ZU, nU, TU, hU, PU, pU, CU, wU, KU, FU, eU, lU, sU;
+       const rU = UU.attributes,
+         aU = null !== (MU = null === (ZU = oU[UU.name]) || void 0 === ZU ? void 0 : ZU.rootName) && void 0 !== MU ? MU : UU.name,
+         OU = null !== (nU = null !== (TU = rU.customDisplayName) && void 0 !== TU ? TU : null === (hU = oU[UU.name]) || void 0 === hU ? void 0 : hU.displayName) && void 0 !== nU ? nU : mU(oU, aU);
+       let JU = OU;
+       const GU = null === (PU = rU.customAttributes) || void 0 === PU ? void 0 : PU.enchantmentTier;
+       GU && (JU = (0, DU.Pb)(OU, {
+         colour: DU.Gb[GU]
+       }));
+       const YU = null !== (pU = null !== (CU = null !== (wU = function(UU, oU) {
+         var yU;
+         if (void 0 === UU || null !== (yU = oU.customAttributes) && void 0 !== yU && yU.author) return UU;
+         const RU = (0, qU.hc)(UU);
+         return RU.every((UU => "string" === typeof UU)) ? UU : RU.map((UU => "string" === typeof UU ? UU : {
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L160-L169` → after: `L140-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L140-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L140-L196) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L160-L169)

```diff
-       const jV = function(VV) {
-           let XV;
-           try {
-             XV = JSON.parse(VV)
-           } catch (jV) {
-             throw new fV.c("shaderPack:loadManifestNotJson", {
-               error: jV.message
-             }, {
-               cause: jV
-             })
+       else if (null !== (lU = rU.customAttributes) && void 0 !== lU && lU.mobSettings) {
+         var AU, HU;
+         const UU = rU.customAttributes.mobSettings;
+         var bU, xU;
+         if (QU = [], (0, RU.P)(rU.customAttributes.health) || (QU.push({
+             str: "\n"
+           }), QU.push({
+             icon: "Health",
+             style: {
+               fontSize: "1.5em"
+             }
+           }), QU.push({
+             str: " "
+           }), QU.push({
+             str: rU.customAttributes.health.toString()
+           }), (0, RU.P)(UU.maxHealth) || (QU.push({
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L171-L180` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L198-L216) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L171-L180)

```diff
-           if ("object" !== typeof XV || null === XV || Array.isArray(XV)) throw new fV.c("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: PV,
-             name: tV,
-             author: IV,
-             description: SV,
-             keepCircleShadows: gV
-           } = XV;
-           if (void 0 === PV) throw new fV.c("shaderPack:loadNoApiVersion", {
-             version: String(pV.c)
+         }), QU.push({
+           str: " "
+         }), QU.push({
+           icon: null !== (bU = null === (xU = UU.tameInfo) || void 0 === xU ? void 0 : xU.saddleItemName) && void 0 !== bU ? bU : "Saddle",
+           style: {
+             fontSize: "1.5em"
+           }
+         });
+         if (QU.push({
+             str: "\n"
+           }), QU.push({
+             str: "\n"
+           }), UU.petInfo && null !== (AU = UU.tameInfo) && void 0 !== AU && AU.supportsFriendship) {
+           const oU = VU.b.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
+           for (const UU of oU) QU.push({
+             icon: UU,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L182-L184` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L218-L219) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L182-L184)

```diff
-           if (!(0, pV.f)(PV)) throw new fV.c("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(PV),
-             version: String(pV.c)
+           QU.push({
+             str: "\n"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L186-L195` → after: `L221-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L221-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L221-L295) · [Before (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L186-L195)

```diff
-           if ("string" !== typeof tV || "" === tV.trim()) throw new fV.c("shaderPack:loadNoName");
-           if (void 0 !== IV && null !== IV && "string" !== typeof IV) throw new fV.c("shaderPack:loadAuthorNotString");
-           if (void 0 !== SV && null !== SV && "string" !== typeof SV) throw new fV.c("shaderPack:loadDescriptionNotString");
-           if (void 0 !== gV && "boolean" !== typeof gV) throw new fV.c("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: PV,
-             name: tV,
-             author: "string" === typeof IV ? IV : null,
-             description: "string" === typeof SV && "" !== SV.trim() ? SV : null,
-             keepCircleShadows: !0 === gV
+           const yU = VU.b.getMobHungerLevel(UU.petInfo.lastFedAt);
+           for (const UU of VU.b.hungerLevelIcons[yU]) QU.push({
+             icon: UU,
+             style: {
+               fontSize: "1.5em"
+             }
+           });
+           QU.push({
+             str: " "
+           }), QU.push({
+             str: VU.b.hungerLevelTranslations[yU],
+             style: {
+               fontWeight: "bolder"
+             }
+           })
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L197-L217` → after: `L297-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L297-L318) · [Before (L197-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L197-L217)

```diff
-         }(bV(SV, IV.path)),
-         ZV = XV.filter((VV => VV.path.toLowerCase().endsWith(".wgsl"))).sort(((VV, XV) => (0, tV.o)(VV.path, XV.path)));
-       if (0 === ZV.length) throw new fV.c("shaderPack:loadNoWgsl");
-       if (ZV.length > tV.d) throw new fV.c("shaderPack:loadTooManyWgsl", {
-         count: String(tV.d)
-       });
-       const cV = ZV.find(((VV, XV) => XV > 0 && VV.path === ZV[XV - 1].path));
-       if (cV) throw new fV.c("shaderPack:loadDuplicatePath", {
-         path: cV.path
-       });
-       const kV = [];
-       let LV = tV.f;
-       for (const pV of ZV) {
-         const VV = await pV.read(LV);
-         if (null === VV) throw new fV.c("shaderPack:loadSourceTooBig", {
-           kilobytes: String(tV.f / 1024)
- ... (5 more removed lines; see GitHub link above)
+           QU.push({
+             str: "\n"
+           }), QU.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: VU.b.feedTextColours[VU.b.MobFoodType.Disliked]
+             }
+           }), QU.push({
+             str: " "
+           });
+           for (const yU of null !== (tU = UU.tameInfo.dislikedFoods) && void 0 !== tU ? tU : []) {
+             var tU;
+             QU.push({
+               icon: yU,
+               style: {
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L220-L221` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L321-L323) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L220-L221)

```diff
-         manifest: jV,
-         files: kV
+         name: JU,
+         desc: QU,
+         fontStyle: null !== (sU = rU.customAttributes) && void 0 !== sU && sU.author ? "italic" : "normal"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L225-L235` → after: `L327-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L327-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L327-L351) · [Before (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L225-L235)

```diff
-     function bV(VV, XV) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(VV)
-       } catch (PV) {
-         throw new fV.c("shaderPack:loadNotUtf8", {
-           path: XV
-         }, {
-           cause: PV
-         })
+     function wU(UU, oU, yU, qU) {
+       const RU = MU(UU, yU),
+         DU = MU(UU, qU);
+       if (!RU) return !1;
+       const VU = oU[RU.name].armourReduction,
+         kU = oU[DU.name].armourReduction;
+       if (kU === VU) {
+         var ZU, nU, TU, hU;
+         const UU = null !== (ZU = null === (nU = RU.attributes.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier) && void 0 !== ZU ? ZU : "Tier 0",
+           oU = null !== (TU = null === (hU = DU.attributes.customAttributes) || void 0 === hU ? void 0 : hU.enchantmentTier) && void 0 !== TU ? TU : "Tier 0";
+         return parseInt(UU.replace("Tier ", "")) >= parseInt(oU.replace("Tier ", ""))
+       }
+       return VU > kU
+     }
+ 
+     function KU(UU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L239-L259` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L355-L359) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L239-L259)

```diff
-   8130: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       forgetOwnShaderPack: () => YV,
-       forgetShaderPackActiveHint: () => uV,
-       isOtherApiVersion: () => dV,
-       isShaderPackActive: () => FV,
-       isShaderPackChangePending: () => WV,
-       loadOwnShaderPack: () => sV,
-       markShaderPackChangePending: () => rV,
-       pageShaderPackValidationVersion: () => aV,
-       reconcileStoredShaderPackHint: () => zV,
-       removeShaderPack: () => OV,
-       replaceShaderPack: () => CV,
-       restoreOwnShaderPack: () => eV,
-       saveShaderPack: () => wV,
-       saveShaderPackIfNone: () => UV,
- ... (5 more removed lines; see GitHub link above)
+   36325: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => CU,
+       h: () => wU,
+       i: () => KU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L261-L269` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L361-L366) · [Before (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L261-L269)

```diff
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(42),
-       IV = PV(820),
-       SV = PV(4422),
-       gV = PV(4436);
-     const jV = "shaderPackChangePending",
-       ZV = "shaderPackOwn";
-     let cV = null;
+     var qU = yU(68),
+       RU = yU(5667),
+       DU = yU(1440),
+       VU = yU(4183),
+       kU = yU(1799),
+       MU = yU(1548);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L271-L277` → after: `L368-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L368-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L368-L454) · [Before (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L271-L277)

```diff
-     function bV(VV, XV, PV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, tV.x)(VV.files),
-         validation: XV,
-         ...PV && {
-           listing: PV
+     function ZU(UU) {
+       let {
+         text: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, DU.J)(), [qU, ZU] = (0, VU.j)();
+       return (0, MU.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, MU.jsx)("div", {
+           className: "CopyTextRowText",
+           children: oU
+         }), (0, MU.jsx)(kU.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             (0, RU.b)(oU).catch((UU => {
+ ... (71 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L279` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L456) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L279)

```diff
-       }
+       }), [UU]), oU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L283-L286` → after: `L470-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L470-L474) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L283-L286)

```diff
-       return Object.keys(VV.files).map((XV => ({
-         path: XV,
-         source: VV.files[XV]
-       })))
+       const oU = Math.floor(UU / 3600),
+         yU = Math.floor(UU % 3600 / 60),
+         qU = Math.floor(UU % 60),
+         RU = `${yU.toString().padStart(2,"0")}:${qU.toString().padStart(2,"0")}`;
+       return oU > 0 ? `${oU}:${RU}` : RU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L288` → after: `L476-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L476-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L476-L510) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L288)

```diff
-     let LV = Promise.resolve();
+     const ZU = (0, qU.memo)((function(UU) {
+       let {
+         className: oU
+       } = UU;
+       const {
+         recording: yU,
+         clipping: qU,
+         seconds: RU
+       } = (0, VU.i)("replayRecorder");
+       return yU || qU ? (0, kU.jsxs)("div", {
+         className: DU()("RecordingIndicator", {
+           RecordingIndicatorClipping: !yU
+         }, oU),
+         "data-camera-keeper": "",
+         children: [(0, kU.jsx)("span", {
+           className: "RecordingIndicatorDot"
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L291-L292` → after: `L513-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L513-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L513-L570) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L291-L292)

```diff
-       const XV = LV.then(VV);
-       return LV = XV.catch((() => {})), XV
+       let {
+         tier: oU,
+         state: yU,
+         progress: qU,
+         size: MU = "large"
+       } = UU;
+       const ZU = RU()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === MU,
+         SeasonPassTierNodeLarge: "large" === MU,
+         SeasonPassTierNodeReached: "reached" === yU,
+         SeasonPassTierNodeEarning: "earning" === yU
+       });
+       if ("earning" !== yU || "large" === MU) return (0, DU.jsx)("span", {
+         className: ZU,
+         children: (0, DU.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L296-L299` → after: `L581-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L581-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L581-L585) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L296-L299)

```diff
-       return TV((async () => {
-         const PV = await lV(VV, XV);
-         return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
-       }))
+       var yU;
+       const [DU, VU] = (0, qU.useState)(null !== (yU = RU.k.getItem(UU)) && void 0 !== yU ? yU : oU);
+       return [DU, oU => {
+         RU.k.setItem(UU, oU), VU(oU)
+       }]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L303-L306` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L602-L603) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L303-L306)

```diff
-       return TV((async () => {
-         const PV = await (0, SV.f)(!0);
-         return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
-       }))
+       const yU = (0, kU.t)(UU, (UU => (0, VU.e)(oU, UU, (0, qU.e)(UU, null))));
+       JSON.stringify(yU) !== JSON.stringify(ZU) && (ZU = yU, RU.m.MT(MU, yU, !0))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L310-L314` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L637) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L310-L314)

```diff
-       return TV((async () => {
-         var XV;
-         const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
-         return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
-       }))
+       return Object.keys(UU).some((oU => !!UU[oU].bedwars))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L316-L318` → after: `L639-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L639-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L639-L653) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L316-L318)

```diff
-     async function sV() {
-       var VV;
-       return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
+ 
+     function MU(UU) {
+       const oU = [],
+         yU = [];
+       for (const qU of (0, RU.p)(UU)) {
+         const RU = UU[qU].bedwars;
+         RU ? oU.push({
+           categoryKey: qU,
+           tab: RU.tab
+         }) : yU.push({
+           categoryKey: qU,
+           tab: null
+         })
+       }
+       return [...oU, ...yU]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L321-L323` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L656-L661) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L321-L323)

```diff
-     function YV() {
-       return TV((async () => {
-         await fV.i.removeItem(ZV)
+     function ZU(UU) {
+       return MU(UU).map((UU => {
+         let {
+           categoryKey: oU
+         } = UU;
+         return oU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L328` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L666-L667) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L328)

```diff
-       return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
+       var yU, qU;
+       return null !== (yU = null === (qU = MU(UU).find((UU => UU.tab === oU))) || void 0 === qU ? void 0 : qU.categoryKey) && void 0 !== yU ? yU : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L331-L332` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L670-L672) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L331-L332)

```diff
-     function CV(VV, XV, PV) {
-       return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
+     function TU(UU, oU) {
+       const yU = UU.bedwars;
+       return null !== yU && void 0 !== yU && yU.lost ? "lost" : !1 === UU.canBuy || null !== yU && void 0 !== yU && yU.tiers && yU.tiers.owned >= yU.tiers.total ? "done" : oU ? "buy" : "short"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L334-L336` → after: `L674-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L674-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L674-L679) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L334-L336)

```diff
-     async function lV(VV, XV) {
-       const PV = await fV.i.setItem(SV.d, VV);
-       return PV && vV(VV, XV), PV
+ 
+     function hU(UU) {
+       return (0, RU.p)(UU).filter((oU => {
+         var yU;
+         return !(null !== (yU = UU[oU].bedwars) && void 0 !== yU && yU.board)
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L338-L339` → after: `L681-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L681-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L681-L695) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L338-L339)

```diff
-     async function EV() {
-       await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
+ 
+     function PU(UU) {
+       const oU = [];
+       for (const RU of qU)
+         for (const qU in UU) {
+           var yU;
+           const DU = UU[qU].bedwars;
+           (null === DU || void 0 === DU || null === (yU = DU.board) || void 0 === yU ? void 0 : yU.stat) === RU && DU.tiers && oU.push({
+             stat: RU,
+             itemKey: qU,
+             prices: DU.board.prices,
+             owned: DU.tiers.owned
+           })
+         }
+       return oU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L342-L343` → after: `L698-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L698-L713) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L342-L343)

```diff
-     function OV() {
-       return TV(EV)
+     function pU(UU, oU) {
+       let {
+         columns: yU,
+         boardRows: qU
+       } = oU, RU = 1;
+       for (const {
+           categoryKey: DU,
+           tab: VU
+         }
+         of MU(UU)) {
+         if (null === VU) continue;
+         const oU = UU[DU].items,
+           kU = Math.ceil(hU(oU).length / yU);
+         RU = Math.max(RU, PU(oU).length > 0 ? kU + qU : kU)
+       }
+       return RU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L347` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L717-L718) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L347)

```diff
-       return "active" === KV(VV, XV).kind
+       const yU = nU(UU, "quickBuy");
+       return null !== yU && Object.values(UU[yU].items).some(oU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L351-L376` → after: `L722-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L722-L728) · [Before (L351-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L351-L376)

```diff
-       var PV;
-       if (null === VV) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (dV(VV)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === XV) return {
-         kind: "none",
-         reason: "noCompiler"
- ... (10 more removed lines; see GitHub link above)
+       if (!kU(UU)) return null;
+       const yU = function(UU) {
+         return null !== nU(UU, "quickBuy") ? "quickBuy" : null !== nU(UU, "upgrades") ? "upgrades" : null
+       }(UU);
+       return {
+         opens: yU && nU(UU, yU),
+         goldDot: mU(UU, oU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L381` → after: `L753-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L753-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L753-L828) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L381)

```diff
-       fV.p.setItem(jV, performance.timeOrigin)
+       return !(0, DU.isMobileApp)() || qU.appBridge.supports("photos")
+     }
+     async function ZU(UU) {
+       var oU, yU;
+       if ((0, DU.isMobileApp)()) {
+         const {
+           saved: oU
+         } = await qU.appBridge.request("photos.save", {
+           data: await (0, RU.f)(UU),
+           mimeType: kU.e
+         });
+         return oU ? "saved" : "denied"
+       }
+       return (0, DU.isIOS)() && null !== (oU = (yU = navigator).canShare) && void 0 !== oU && oU.call(yU, {
+         files: [UU]
+       }) ? nU(UU) : ((0, VU.d)(UU, UU.name), "saved")
+ ... (60 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L385` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L832-L834) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L385)

```diff
-       return fV.p.getItem(jV) === performance.timeOrigin
+       (0, DU.d)(), qU.e.set({
+         screenshotMode: !0
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L388-L389` → after: `L837-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L837-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L837-L934) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L388-L389)

```diff
-     function dV(VV) {
-       return !(0, pV.f)(VV.manifest.apiVersion)
+     function CU() {
+       qU.e.set({
+         screenshotMode: !1
+       })
+     }
+     async function wU() {
+       const UU = performance.now(),
+         oU = await async function(UU, oU) {
+           let yU = 0;
+           for (; yU < PU;) {
+             let RU;
+             try {
+               RU = await UU()
+             } catch (qU) {
+               if (0 === yU) throw qU;
+               return {
+ ... (82 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L393` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L938-L942) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L393)

```diff
-       return cV ??= VV.ZJ((0, gV.shaderPackTextures)()), cV
+       return UU ? Object.keys(UU).sort(((oU, yU) => {
+         var qU, RU, DU, VU;
+         const kU = (null !== (qU = null === (RU = UU[yU]) || void 0 === RU ? void 0 : RU.sortPriority) && void 0 !== qU ? qU : 0) - (null !== (DU = null === (VU = UU[oU]) || void 0 === VU ? void 0 : VU.sortPriority) && void 0 !== DU ? DU : 0);
+         return 0 !== kU ? kU : oU.localeCompare(yU)
+       })) : []
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L396` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1021) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L396)

```diff
-     function iV(VV, XV) {
+     function RU(UU) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L398` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1023-L1026) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L398)

```diff
-       return (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.headerVersion) !== aV(XV)
+       return {
+         ...kU.store,
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+       }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L401-L404` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1048-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1048-L1051) · [Before (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L401-L404)

```diff
-     function zV(VV) {
-       return TV((async () => {
-         vV(await (0, SV.f)(!0), VV)
-       }))
+     function MU(UU, oU) {
+       UU instanceof Promise ? UU.then(oU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : oU(UU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L408-L410` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1199) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L408-L410)

```diff
-       return TV((async () => {
-         fV.l.removeItem(IV.d)
-       }))
+       qU = performance.now()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L413-L414` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1202-L1203) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L413-L414)

```diff
-     function vV(VV, XV) {
-       FV(VV, XV) ? fV.l.setItem(IV.d, !0) : fV.l.removeItem(IV.d)
+     function DU() {
+       return qU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L417` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1206) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L417)

```diff
-   8123: (VV, XV, PV) => {
+   36544: (UU, oU, yU) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L419-L420` → after: `L1208-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1208-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1208-L1212) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L419-L420)

```diff
-       d: () => gV,
-       h: () => SV
+       b: () => hU,
+       e: () => nU,
+       h: () => TU,
+       j: () => ZU,
+       l: () => MU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L422-L469` → after: `L1214-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1214-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1214-L1227) · [Before (L422-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L422-L469)

```diff
-     var tV = PV(8130),
-       pV = PV(4436),
-       fV = PV(127);
-     const IV = 100;
-     async function SV(VV, XV) {
-       var PV;
-       let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = navigator.gpu) && void 0 !== PV ? PV : null;
-       const IV = VV.gJ(XV, (0, pV.shaderPackTextures)());
-       if (IV.errors.length > 0) return jV(VV, IV.errors, IV.offInStrict);
-       const SV = await async function(VV) {
-         if (!VV) return null;
-         try {
-           const XV = await (0, fV.D)(VV);
-           return XV ? await XV.requestDevice() : null
-         } catch (XV) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", XV), null
- ... (32 more removed lines; see GitHub link above)
+     var qU = yU(1493),
+       RU = yU(3990),
+       DU = yU(1913);
+     const VU = qU.u.filter((UU => !DU.i.includes(UU)));
+ 
+     function kU(UU, oU) {
+       return VU.includes(UU) && "string" === typeof oU && (0, RU.h)(UU, oU)
+     }
+ 
+     function MU(UU) {
+       const oU = {};
+       for (const yU of VU) {
+         const qU = UU[yU];
+         void 0 !== qU && kU(yU, qU) && (oU[yU] = qU)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L472-L485` → after: `L1231-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1231-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1231-L1244) · [Before (L472-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L472-L485)

```diff
-     async function gV(VV, XV) {
-       var PV;
-       if (!(0, tV.shaderPackNeedsCheck)(VV, XV) || (0, tV.isOtherApiVersion)(VV)) return VV;
-       const pV = await SV(XV, (0, tV.storedShaderPackFiles)(VV));
-       if (!pV) return VV;
-       const fV = !1 === (null === (PV = VV.validation) || void 0 === PV ? void 0 : PV.ok) && !VV.validation.fromRecheck,
-         IV = {
-           ...VV,
-           validation: fV ? pV : {
-             ...pV,
-             fromRecheck: !0
-           }
-         };
-       return await (0, tV.replaceShaderPack)(VV, IV, XV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IV
+ 
+     function ZU(UU) {
+       return 0 === Object.keys(UU).length
+     }
+ 
+     function nU(UU, oU) {
+       return Object.entries(UU).every((UU => {
+         let [yU, qU] = UU;
+         return oU[yU] === qU
+       }))
+     }
+ 
+     function TU(UU, oU) {
+       return nU(UU, oU) && nU(oU, UU)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L489-L495` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/153.js#L1248) · [Before (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/153.js#L489-L495)

```diff
-       return {
-         headerVersion: (0, tV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === XV.length,
-         errors: XV.slice(0, IV),
-         moreErrors: Math.max(0, XV.length - IV),
-         offInStrict: PV
-       }
+       return UU.some(((UU, qU) => qU !== yU && !ZU(UU) && TU(UU, oU)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 160];
+ export const ids = [154, 162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L10)

```diff
-   36203: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       SHADER_PACK_PRESETS: () => fV,
-       isShaderPackPreset: () => IV,
-       loadShaderPackPreset: () => SV,
-       toStoredPreset: () => gV,
-       withCurrentPreset: () => jV
+   8095: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L12-L19` → after: `L8-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L76) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L12-L19)

```diff
-     var tV = PV(8096),
-       pV = PV(8130);
-     const fV = ["low", "high", "ultra"];
- 
-     function IV(VV) {
-       return fV.includes(VV)
-     }
-     async function SV(VV) {
+     var qU = yU(6519),
+       RU = yU(1548);
+     const DU = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function VU(UU) {
+       let {
+         diagnostics: oU,
+         more: yU = 0,
+         t: VU
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L21-L26` → after: `L78-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L78-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L78-L123) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L21-L26)

```diff
-         PRESET_SOURCES: XV
-       } = await PV.e(227).then((() => PV(36211)));
-       return (0, tV.f)(XV[VV])
-     }
- 
-     function gV(VV, XV, PV) {
+         t: RU
+       } = (0, ZU.J)(), {
+         getRootProps: nU,
+         getInputProps: TU,
+         isDragActive: hU,
+         open: mU
+       } = (0, VU.e)({
+         onDrop: qU,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: yU
+       });
+       return (0, pU.jsxs)("div", {
+         ...nU({
+           className: DU()("ShaderPackDropZone", {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L28-L43` → after: `L125-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L125-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L125-L140) · [Before (L28-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L28-L43)

```diff
-         ...(0, pV.toStoredShaderPack)(VV, XV),
-         preset: PV
-       }
-     }
-     async function jV(VV, XV) {
-       if (!IV(VV.preset)) return VV;
-       let PV;
-       try {
-         PV = gV(await SV(VV.preset), null, VV.preset)
-       } catch (tV) {
-         return console.error(`Failed to load shader pack preset ${VV.preset}`, tV), VV
-       }
-       return function(VV, XV) {
-         const PV = Object.keys(VV.files);
-         return JSON.stringify(VV.manifest) === JSON.stringify(XV.manifest) && PV.length === Object.keys(XV.files).length && PV.every((PV => Object.hasOwn(XV.files, PV) && VV.files[PV] === XV.files[PV]))
-       }(VV, PV) ? VV : await (0, pV.replaceShaderPack)(VV, PV, XV) ? PV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
+         loading: yU,
+         error: DU,
+         setError: VU,
+         onFiles: async function(yU) {
+           if (!kU.current) {
+             kU.current = !0, RU(!0), VU(null);
+             try {
+               await UU(await (0, nU.e)(yU))
+             } catch (qU) {
+               qU instanceof TU.d ? VU((0, hU.j)(oU, qU.translationKey, qU.params)) : (console.error("Failed to load the shader pack", qU), VU(oU("shaderPack:unexpectedError")))
+             } finally {
+               kU.current = !1, RU(!1)
+             }
+           }
+         }
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L46` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L143) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L46)

```diff
-   8096: (VV, XV, PV) => {
+   8111: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L48-L49` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L145-L146) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L48-L49)

```diff
-       d: () => jV,
-       f: () => ZV
+       e: () => ZU,
+       h: () => nU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L51-L53` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L148-L150) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L51-L53)

```diff
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(4996);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(5013);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L58` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L155) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L58)

```diff
-       const XV = (0, fV.m)(VV);
+       const oU = (0, DU.o)(UU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L60` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L157) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L60)

```diff
-         if (XV.size > IV) throw new fV.c("shaderPack:loadZipTooBig", {
+         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L64` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L161) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L64)

```diff
-           return cV((0, fV.f)(VV, SV).map((XV => ({
+           return TU((0, DU.i)(UU, kU).map((oU => ({
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L66` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L163) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L66)

```diff
-             read: PV => (0, fV.l)(VV, XV, PV)
+             read: yU => (0, DU.n)(UU, oU, yU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L96` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L193) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L96)

```diff
-         }(VV.filter((VV => !(0, fV.e)(VV.path)))),
+         }(UU.filter((UU => !(0, DU.f)(UU.path)))),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L98-L99` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L195-L196) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L98-L99)

```diff
-       if (0 === PV.length) throw new fV.c("shaderPack:loadNoManifest");
-       if (PV.length > 1) throw new fV.c("shaderPack:loadDuplicateManifest");
+       if (0 === yU.length) throw new DU.d("shaderPack:loadNoManifest");
+       if (yU.length > 1) throw new DU.d("shaderPack:loadDuplicateManifest");
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L102` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L199) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L102)

```diff
-       if (null === SV) throw new fV.c("shaderPack:loadManifestTooBig", {
+       if (null === kU) throw new DU.d("shaderPack:loadManifestTooBig", {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L110` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L207) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L110)

```diff
-             throw new fV.c("shaderPack:loadManifestNotJson", {
+             throw new DU.d("shaderPack:loadManifestNotJson", {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L116` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L213) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L116)

```diff
-           if ("object" !== typeof XV || null === XV || Array.isArray(XV)) throw new fV.c("shaderPack:loadManifestNotObject");
+           if ("object" !== typeof oU || null === oU || Array.isArray(oU)) throw new DU.d("shaderPack:loadManifestNotObject");
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L124` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L221) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L124)

```diff
-           if (void 0 === PV) throw new fV.c("shaderPack:loadNoApiVersion", {
+           if (void 0 === yU) throw new DU.d("shaderPack:loadNoApiVersion", {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L127` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L224) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L127)

```diff
-           if (!(0, pV.f)(PV)) throw new fV.c("shaderPack:loadWrongApiVersion", {
+           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L131-L134` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L228-L231) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L131-L134)

```diff
-           if ("string" !== typeof tV || "" === tV.trim()) throw new fV.c("shaderPack:loadNoName");
-           if (void 0 !== IV && null !== IV && "string" !== typeof IV) throw new fV.c("shaderPack:loadAuthorNotString");
-           if (void 0 !== SV && null !== SV && "string" !== typeof SV) throw new fV.c("shaderPack:loadDescriptionNotString");
-           if (void 0 !== gV && "boolean" !== typeof gV) throw new fV.c("shaderPack:loadKeepCircleShadowsNotBoolean");
+           if ("string" !== typeof qU || "" === qU.trim()) throw new DU.d("shaderPack:loadNoName");
+           if (void 0 !== VU && null !== VU && "string" !== typeof VU) throw new DU.d("shaderPack:loadAuthorNotString");
+           if (void 0 !== kU && null !== kU && "string" !== typeof kU) throw new DU.d("shaderPack:loadDescriptionNotString");
+           if (void 0 !== MU && "boolean" !== typeof MU) throw new DU.d("shaderPack:loadKeepCircleShadowsNotBoolean");
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L138-L139` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L235-L236) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L138-L139)

```diff
-             author: "string" === typeof IV ? IV : null,
-             description: "string" === typeof SV && "" !== SV.trim() ? SV : null,
+             author: "string" === typeof VU ? VU : null,
+             description: "string" === typeof kU && "" !== kU.trim() ? kU : null,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L143-L146` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L240-L243) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L143-L146)

```diff
-         ZV = XV.filter((VV => VV.path.toLowerCase().endsWith(".wgsl"))).sort(((VV, XV) => (0, tV.o)(VV.path, XV.path)));
-       if (0 === ZV.length) throw new fV.c("shaderPack:loadNoWgsl");
-       if (ZV.length > tV.d) throw new fV.c("shaderPack:loadTooManyWgsl", {
-         count: String(tV.d)
+         nU = oU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, oU) => (0, qU.p)(UU.path, oU.path)));
+       if (0 === nU.length) throw new DU.d("shaderPack:loadNoWgsl");
+       if (nU.length > qU.c) throw new DU.d("shaderPack:loadTooManyWgsl", {
+         count: String(qU.c)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L149` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L246) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L149)

```diff
-       if (cV) throw new fV.c("shaderPack:loadDuplicatePath", {
+       if (TU) throw new DU.d("shaderPack:loadDuplicatePath", {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L156` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L253) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L156)

```diff
-         if (null === VV) throw new fV.c("shaderPack:loadSourceTooBig", {
+         if (null === UU) throw new DU.d("shaderPack:loadSourceTooBig", {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L176` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L273) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L176)

```diff
-         throw new fV.c("shaderPack:loadNotUtf8", {
+         throw new DU.d("shaderPack:loadNotUtf8", {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L184` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L281) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L184)

```diff
-   8130: (VV, XV, PV) => {
+   8150: (UU, oU, yU) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L206-L211` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L303-L308) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L206-L211)

```diff
-     var tV = PV(4408),
-       pV = PV(4400),
-       fV = PV(42),
-       IV = PV(820),
-       SV = PV(4422),
-       gV = PV(4436);
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L219` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L316) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L219)

```diff
-         files: (0, tV.x)(VV.files),
+         files: (0, qU.A)(UU.files),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L243` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L340) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L243)

```diff
-         return PV && void 0 === VV.preset && await fV.i.removeItem(ZV), PV
+         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L249-L250` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L346-L347) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L249-L250)

```diff
-         const PV = await (0, SV.f)(!0);
-         return !(null !== PV && void 0 === PV.preset && !await fV.i.setItem(ZV, PV)) && (null === VV ? (await EV(), !0) : lV(VV, XV))
+         const yU = await (0, kU.c)(!0);
+         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L257-L258` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L354-L355) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L257-L258)

```diff
-         const PV = null !== (XV = await fV.i.getItem(ZV)) && void 0 !== XV ? XV : null;
-         return null !== PV && await lV(PV, VV) ? (await fV.i.removeItem(ZV), PV) : null
+         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
+         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L263` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L360) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L263)

```diff
-       return null !== (VV = await fV.i.getItem(ZV)) && void 0 !== VV ? VV : null
+       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L268` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L365) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L268)

```diff
-         await fV.i.removeItem(ZV)
+         await DU.h.removeItem(nU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L273` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L370) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L273)

```diff
-       return TV((async () => null === await (0, SV.f)(!0) && lV(VV, XV)))
+       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L277` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L374) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L277)

```diff
-       return TV((async () => JSON.stringify(await (0, SV.f)()) === JSON.stringify(VV) && (null === XV ? (await EV(), !0) : lV(XV, PV))))
+       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L280` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L377) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L280)

```diff
-       const PV = await fV.i.setItem(SV.d, VV);
+       const yU = await DU.h.setItem(kU.b, UU);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L284` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/154.js#L381) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/154.js#L284)

```diff
-       await fV.i.removeItem(SV.d), fV.l.removeItem(IV.d)
+       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
```
