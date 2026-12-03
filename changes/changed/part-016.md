# Changed — Bundle Modifications Report (Part 016 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `16 / 87` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L8-L41` → after: `L9-L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L9-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/230.js#L9-L2839) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/230.js#L8-L41)

```diff
-     const qU = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and water of even depth with plain glints. No\n// shore foam, rings, sparkles, ice glints or clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop, spreading rings (RINGS) and glitter (SPARKLES).\n\n// A random value in 0-1 per point (Dave  … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
- ... (18 more removed lines; see GitHub link above)
+     var tU = FU(1057),
+       aU = FU(371);
+     const gU = "\xa0\xa0\xa0\xa0",
+       pU = [{
+         author: "Slushie",
+         date: new Date("2026-12-02T15:00:00Z"),
+         title: "Achievements are here!\ud83c\udfc6",
+         description: "Earn achievements as you play games on Bloxd. Claim Block Pass XP for them depending on difficulty and display the cool icons on your profile! More achievements are coming soon, and there are secret achievements to unlock too. Can you get them all?",
+         image: "achievements.jpg"
+       }, {
+         author: ["pegasys", "AnxietreeDev", "Oliver"],
+         date: new Date("2026-12-02T14:00:00Z"),
+         title: "Win a Christmas Jumper \ud83c\udf84",
+         description: "Win 10 games of Secret Santa before 4pm (UK time) on 26 December to earn the Christmas Jumper!\n\n\ud83c\udf81 Find your giftee in the busy Christmas market and give them a present before your own Secret Santa finds you\n\ud83c\udfc6 Climb the event leaderbo … [truncated]
+         image: "christmas_jumper_event.jpg",
+         onClickImage: {
+ ... (2815 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L27` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/231.js#L4-L11892) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/231.js#L4-L27)

```diff
-   36221: (UU, oU, yU) => {
-     yU.d(oU, {
-       parseShaderPack: () => qU
-     });
- 
-     function qU(UU) {
-       var oU, yU;
-       const qU = UU.get("shaderPackUrl"),
-         RU = null !== (oU = UU.get("shaderPackMode")) && void 0 !== oU ? oU : "strict";
-       if (null === qU) {
-         if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(UU) {
-           return "strict" === UU || "allow" === UU
- ... (8 more removed lines; see GitHub link above)
+   36488: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(UU, uU, FU) {
+               UU.exports = FU(7588)
+             },
+             5036: function(UU, uU, FU) {
+               FU(1719), FU(5677), FU(6394), FU(5334), FU(6969), FU(2021), FU(8328), FU(2129);
+               var tU = FU(1287);
+               UU.exports = tU.Promise
+             },
+             2582: function(UU, uU, FU) {
+               FU(1646), FU(6394), FU(2004), FU(462), FU(8407), FU(2429), FU(1172), FU(8288), FU(1274), FU(8201), FU(6626), FU(3211), FU(9952), FU(15), FU(9831), FU(7521), FU(2972), FU(6956), FU(5222), FU(2257);
+               var tU = FU(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L2)

```diff
- export const ids = [232, 233];
+ export const ids = [232];
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L4)

```diff
-   36243: (UU, oU, yU) => {
+   36504: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L6-L7)

```diff
-       reportJsMainStall: () => kU,
-       resetJsMainStallReport: () => MU
+       compilePagePack: () => AU,
+       prefetchCompiler: () => NU,
+       reconcileHint: () => dU
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L10-L14) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L9-L16)

```diff
-     var qU = yU(36248),
-       RU = yU(2150),
-       DU = yU(36256);
-     let VU = !1;
- 
-     function kU(UU, oU, yU, kU) {
-       VU || (VU = !0, (0, RU.reportClientError)("wasm_load", (0, DU.e)(UU, oU, yU, kU, (0, DU.g)()), "JS-mainStall", !0, qU.CAPPED_COUNTS_VISIT_CAP))
-     }
+     var tU = FU(8287),
+       aU = FU(8323),
+       gU = FU(4628),
+       pU = FU(8314),
+       nU = FU(8318);
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L19` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L17) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L19)

```diff
-       VU = !1
+       (0, tU.loadPageShaderPackCompiler)()
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L21-L33` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L19-L21) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L21-L33)

```diff
-   },
-   36256: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU,
-       g: () => VU
-     });
-     var qU = yU(295),
-       RU = yU(138),
-       DU = yU(36258);
- 
-     function VU() {
-       var UU, oU, yU;
-       return null !== (UU = (0, qU.m)(null !== (oU = null === (yU = (0, RU.k)()) || void 0 === yU ? void 0 : yU.renderer) && void 0 !== oU ? oU : null, (0, RU.h)())) && void 0 !== UU ? UU : "unknown"
+     async function dU() {
+       const UU = await (0, tU.loadPageShaderPackCompiler)();
+       await (UU ? (0, aU.reconcileStoredShaderPackHint)(UU) : (0, aU.forgetShaderPackActiveHint)())
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L35-L38` → after: `L23-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L23-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/232.js#L23-L61) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/232.js#L35-L38)

```diff
- 
-     function kU(UU, oU, yU, qU, RU) {
-       const VU = null === oU ? "untimed" : `${Math.round(oU)} ms`;
-       return `frames stalled, ${yU}, gpu ${(0,DU.d)(RU)}, blocking ${VU}, drawn ${Math.round(UU)} ms apart, timers ${qU.timers}, timer gap ${Math.round(qU.longestGapMs)} ms`
+     async function AU(UU) {
+       var uU;
+       const FU = await (0, tU.loadPageShaderPackCompiler)();
+       if (!FU) return {
+         status: "none"
+       };
+       const NU = await (0, nU.withCurrentPreset)(UU, FU);
+       let dU = null;
+       const AU = () => dU ??= FU.Jm((0, aU.storedShaderPackFiles)(NU), (0, gU.shaderPackTextures)()),
+         oU = await (0, pU.e)(NU, FU, AU),
+         WU = (0, aU.storedPackOutcome)(oU, FU);
+       if ("none" === WU.kind || void 0 !== (null === (uU = UU.validation) || void 0 === uU ? void 0 : uU.failedInGame)) return {
+         status: "none"
+       };
+       const KU = AU();
+       if ("blocked" === WU.kind) return {
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   36248: (UU, oU, yU) => {
+   36509: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/233.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/233.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => DU,
-       reportCappedWasmFailure: () => MU,
-       reportUncappedWasmFailure: () => kU,
-       reportWasmCrash: () => RU,
-       reportWasmFailure: () => VU
+       PRESET_SOURCES: () => tU
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L12-L34` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/233.js#L8-L41) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/233.js#L12-L34)

```diff
-     var qU = yU(2150);
- 
-     function RU(UU) {
-       (0, qU.reportClientError)("wasm_load", UU.message, UU.code)
-     }
-     const DU = qU.MAX_ERRORS_PER_VISIT - 4;
- 
-     function VU(UU, oU, yU, RU) {
-       (0, qU.reportClientError)(UU, oU, yU, !1, qU.MAX_ERRORS_PER_VISIT, {
-         context: RU
-       })
-     }
- 
-     function kU(UU, oU, yU, RU) {
-       (0, qU.reportClientError)(UU, oU, yU, !1, 1 / 0, {
-         context: RU
- ... (7 more removed lines; see GitHub link above)
+     const tU = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and water of even depth with plain glints. No\n// shore foam, rings, sparkles, ice glints or clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop, spreading rings (RINGS) and glitter (SPARKLES).\n\n// A random value in 0-1 per point (Dave  … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/234.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/234.js#L2)

```diff
- export const ids = [233, 234];
+ export const ids = [234];
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/234.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/234.js#L4-L10)

```diff
-   36248: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       CAPPED_COUNTS_VISIT_CAP: () => DU,
-       reportCappedWasmFailure: () => MU,
-       reportUncappedWasmFailure: () => kU,
-       reportWasmCrash: () => RU,
-       reportWasmFailure: () => VU
+   36515: (UU, uU, FU) => {
+     FU.d(uU, {
+       parseShaderPack: () => tU
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L15-L118` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/234.js#L10-L15) · [Before (L15-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/234.js#L15-L118)

```diff
-       (0, qU.reportClientError)("wasm_load", UU.message, UU.code)
-     }
-     const DU = qU.MAX_ERRORS_PER_VISIT - 4;
- 
-     function VU(UU, oU, yU, RU) {
-       (0, qU.reportClientError)(UU, oU, yU, !1, qU.MAX_ERRORS_PER_VISIT, {
-         context: RU
-       })
-     }
- 
-     function kU(UU, oU, yU, RU) {
-       (0, qU.reportClientError)(UU, oU, yU, !1, 1 / 0, {
-         context: RU
-       })
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+       var uU, FU;
+       const tU = UU.get("shaderPackUrl"),
+         aU = null !== (uU = UU.get("shaderPackMode")) && void 0 !== uU ? uU : "strict";
+       if (null === tU) {
+         if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L120-L160` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/234.js#L17-L22) · [Before (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/234.js#L120-L160)

```diff
-     }
- 
-     function YU(UU, oU) {
-       (0, TU.i)(lU, `Bloxd wasm ${UU}, so the game can't start: ${oU}`, oU, UU)
-     }
-   },
-   38603: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => kU,
-       c: () => ZU,
-       f: () => VU,
-       j: () => TU
-     });
-     var qU = yU(38591),
-       RU = yU(15);
-     const DU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- ... (25 more removed lines; see GitHub link above)
+       if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(UU) {
+           return "strict" === UU || "allow" === UU
+         }(aU)) throw new Error(`Unknown shaderPackMode "${aU}" - use strict or allow`);
+       const gU = (null !== (FU = UU.get("variants")) && void 0 !== FU ? FU : "").split(",").find((UU => UU.trim().startsWith("liteShaderPack")));
+       if (void 0 !== gU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${gU.trim()}`);
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L162` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/234.js#L24-L25) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/234.js#L162)

```diff
-         arrayBufferDetached: (0, RU.W)(null === (oU = (0, RU.N)(yU, "detached")) || void 0 === oU ? void 0 : oU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         url: tU,
+         mode: aU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/235.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/235.js#L2)

```diff
- export const ids = [235];
+ export const ids = [235, 236];
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/235.js#L4)

```diff
-   36302: (UU, oU, yU) => {
+   36535: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/235.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/235.js#L6-L8)

```diff
-       ALL_DEV_TOOLS: () => VU,
-       coreDevTools: () => ZU,
-       devTools: () => MU
+       reportJsMainStall: () => nU,
+       resetJsMainStallReport: () => NU
```

#### 4. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L10-L18` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/235.js#L9-L15) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/235.js#L10-L18)

```diff
-     var qU = yU(770),
-       RU = yU(1569),
-       DU = yU(36307);
-     const VU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function kU() {
-       const {
-         noaDevTools: UU
-       } = await yU.e(295).then((() => yU(44415)));
-       return UU
+     var tU = FU(36544),
+       aU = FU(2204),
+       gU = FU(36549);
+     let pU = !1;
+ 
+     function nU(UU, uU, FU, nU) {
+       pU || (pU = !0, (0, aU.reportClientError)("wasm_load", (0, gU.b)(UU, uU, FU, nU, (0, gU.f)()), "JS-mainStall", !0, tU.CAPPED_COUNTS_VISIT_CAP))
```

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L20-L62` → after: `L17-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L17-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/235.js#L17-L80) · [Before (L20-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/235.js#L20-L62)

```diff
-     const MU = new class {
-         constructor() {
-           this.loadHost = kU, this.tools = VU
-         }
-         setHost(UU) {
-           this.tools = null === UU ? VU : UU.tools, this.loadHost = null === UU ? kU : async () => UU
-         }
-         supports(UU) {
-           return this.tools.has(UU)
-         }
-         async downloadScene(UU, oU) {
-           const yU = await this.loadHost();
-           await yU.downloadScene(UU, oU)
-         }
-         async setAmbientLightIntensity(UU) {
-           const oU = await this.loadHost();
- ... (27 more removed lines; see GitHub link above)
+ 
+     function NU() {
+       pU = !1
+     }
+   },
+   36549: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       f: () => pU
+     });
+     var tU = FU(292),
+       aU = FU(139),
+       gU = FU(36554);
+ 
+     function pU() {
+       var UU, uU, FU;
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/236.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/236.js#L2)

```diff
- export const ids = [235, 236];
+ export const ids = [236];
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/236.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/236.js#L4-L6)

```diff
-   36307: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => qU
+   36544: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       CAPPED_COUNTS_VISIT_CAP: () => gU,
+       reportCappedWasmFailure: () => NU,
+       reportUncappedWasmFailure: () => nU,
+       reportWasmCrash: () => aU,
+       reportWasmFailure: () => pU
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L8-L24` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/236.js#L12-L15) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/236.js#L8-L24)

```diff
-     const qU = new Set(["chunkBorders"])
-   },
-   36302: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       ALL_DEV_TOOLS: () => VU,
-       coreDevTools: () => ZU,
-       devTools: () => MU
-     });
-     var qU = yU(770),
-       RU = yU(1569),
-       DU = yU(36307);
-     const VU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function kU() {
-       const {
-         noaDevTools: UU
-       } = await yU.e(295).then((() => yU(44415)));
- ... (1 more removed lines; see GitHub link above)
+     var tU = FU(2204);
+ 
+     function aU(UU) {
+       (0, tU.reportClientError)("wasm_load", UU.message, UU.code)
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L26-L68` → after: `L17-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L17-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/236.js#L17-L35) · [Before (L26-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/236.js#L26-L68)

```diff
-     const MU = new class {
-         constructor() {
-           this.loadHost = kU, this.tools = VU
-         }
-         setHost(UU) {
-           this.tools = null === UU ? VU : UU.tools, this.loadHost = null === UU ? kU : async () => UU
-         }
-         supports(UU) {
-           return this.tools.has(UU)
-         }
-         async downloadScene(UU, oU) {
-           const yU = await this.loadHost();
-           await yU.downloadScene(UU, oU)
-         }
-         async setAmbientLightIntensity(UU) {
-           const oU = await this.loadHost();
- ... (27 more removed lines; see GitHub link above)
+     const gU = tU.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function pU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, tU.MAX_ERRORS_PER_VISIT, {
+         context: aU
+       })
+     }
+ 
+     function nU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, 1 / 0, {
+         context: aU
+       })
+     }
+ 
+     function NU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, gU, {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L2)

```diff
- export const ids = [237];
+ export const ids = [236, 237];
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L4)

```diff
-   39211: (UU, oU, yU) => {
+   36544: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L6-L7)

```diff
-       isMoreOptionsInFooter: () => dU,
-       showOnboardingPopup: () => uU
+       CAPPED_COUNTS_VISIT_CAP: () => gU,
+       reportCappedWasmFailure: () => NU,
+       reportUncappedWasmFailure: () => nU,
+       reportWasmCrash: () => aU,
+       reportWasmFailure: () => pU
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L29` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L12) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L9-L29)

```diff
-     var qU = yU(68),
-       RU = yU(1440),
-       DU = yU(1687),
-       VU = yU(2630),
-       kU = yU(1799),
-       MU = yU(926),
-       ZU = yU(5608),
-       nU = yU(1913),
-       TU = yU(411),
-       hU = yU(1909),
-       PU = yU(3444),
-       pU = yU(1350),
-       mU = yU.n(pU),
-       CU = yU(1377),
-       wU = yU(36534),
-       KU = yU(3673),
- ... (5 more removed lines; see GitHub link above)
+     var tU = FU(2204);
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L32-L49` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L15-L21) · [Before (L32-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L32-L49)

```diff
-       let {
-         open: oU,
-         onToggle: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, RU.J)();
-       return (0, sU.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": oU,
-         "aria-controls": oU ? rU : void 0,
-         onClick: () => {
-           oU || (0, ZU.h)("more"), yU()
-         },
-         children: [qU("homePage:onboardingMoreOptions"), (0, sU.jsx)(lU.c, {
- ... (2 more removed lines; see GitHub link above)
+       (0, tU.reportClientError)("wasm_load", UU.message, UU.code)
+     }
+     const gU = tU.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function pU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, tU.MAX_ERRORS_PER_VISIT, {
+         context: aU
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L52-L55` → after: `L24-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L24-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L24-L152) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L52-L55)

```diff
-     const OU = Object.entries(nU.c).filter((UU => {
-       let [, oU] = UU;
-       return "default" === oU.cosmeticPack
-     }));
+ 
+     function nU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, 1 / 0, {
+         context: aU
+       })
+     }
+ 
+     function NU(UU, uU, FU, aU) {
+       (0, tU.reportClientError)(UU, uU, FU, !1, gU, {
+         context: aU
+       })
+     }
+   },
+   39007: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => GU,
+ ... (113 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L58-L66` → after: `L155-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L155-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L155-L351) · [Before (L58-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L58-L66)

```diff
-       return hU.b.default.colourGroups[UU].colours.map(((UU, oU) => {
-         let {
-           rbg: yU,
-           order: qU
-         } = UU;
-         return {
-           rbg: yU,
-           order: qU,
-           index: oU
+       var uU;
+       let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !NU.test(UU.message)) return {};
+       if (!("detached" in FU)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, aU.P)(null === (uU = (0, aU.L)(FU, "detached")) || void 0 === uU ? void 0 : uU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const AU = 500;
+ 
+     function oU(UU) {
+       let uU = "[object Object]";
+       try {
+         uU = String(UU)
+ ... (181 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L68` → after: `L353-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L353-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L353-L907) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L68)

```diff
-       })).sort(((UU, oU) => UU.order - oU.order))
+       }
+     }
+     Symbol.dispose && (gU.prototype[Symbol.dispose] = gU.prototype.free);
+     class pU {
+       __destroy_into_raw() {
+         const UU = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, rU.unregister(this), UU
+       }
+       free() {
+         const UU = this.__destroy_into_raw();
+         Cu.lUOK(UU, 0)
+       }
+       JW(UU, uU) {
+         fU(uU, tU);
+         const FU = Cu.kA76(this.__wbg_ptr, UU, uU.__wbg_ptr);
+         if (FU[2]) throw Wu(FU[1]);
+ ... (539 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L74-L77` → after: `L911-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L911-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L911-L921) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L74-L77)

```diff
-       var yU;
-       if (void 0 === oU || "default" !== (null === (yU = (0, PU.o)(UU, oU)) || void 0 === yU ? void 0 : yU.cosmeticPack)) return null;
-       const qU = (0, PU.k)(oU);
-       return qU && [qU[0], Number(qU[1])]
+       let FU, tU;
+       try {
+         const aU = nu(UU, Cu.E2fa),
+           gU = vu,
+           pU = ou(uU, Cu.E2fa, Cu.wJNa),
+           nU = vu,
+           NU = Cu.lGjZ(aU, gU, pU, nU);
+         return FU = NU[0], tU = NU[1], YU(NU[0], NU[1])
+       } finally {
+         Cu.TOsu(FU, tU, 1)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L80-L81` → after: `L924-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L924-L927) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L80-L81)

```diff
-     function AU(UU, oU, yU) {
-       return `${UU}_${oU}_${yU}`
+     function xU() {
+       const UU = Cu.EJ9t();
+       var uU = OU(UU[0], UU[1]).slice();
+       return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
```

#### 11. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L85-L127` → after: `L931-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L931-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L931-L946) · [Before (L85-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L85-L127)

```diff
-       let {
-         label: oU,
-         colours: yU,
-         picked: qU,
-         onPick: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, RU.J)();
-       return (0, sU.jsxs)("div", {
-         className: "OnboardingColours",
-         children: [(0, sU.jsx)("div", {
-           className: "OnboardingColoursLabel",
-           children: oU
-         }), (0, sU.jsx)("div", {
-           className: "OnboardingSwatches",
- ... (27 more removed lines; see GitHub link above)
+       return 0 !== Cu.g3b8(UU)
+     }
+ 
+     function eU(UU, uU) {
+       const FU = ou(UU, Cu.E2fa, Cu.wJNa),
+         tU = vu,
+         aU = Cu.qzGd(FU, tU, uU);
+       if (aU[1]) throw Wu(aU[0])
+     }
+ 
+     function bU() {
+       Cu.yJ4f()
+     }
+ 
+     function qU() {
+       return Cu.v2eb() >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L131-L270` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L950) · [Before (L131-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L131-L270)

```diff
-       let {
-         moreOptions: oU,
-         onToggleMoreOptions: yU,
-         moreOptionsBelowPresets: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, RU.J)(), {
-         userContext: kU,
-         isUserContextUpdating: MU
-       } = (0, eU.c)(), [, nU] = (0, qU.useReducer)((UU => UU + 1), 0), hU = (0, qU.useRef)({}), PU = (0, qU.useRef)(null), pU = (0, qU.useRef)({}), lU = (0, FU.e)(), JU = {
-         ...kU.getPlayerCosmetics(),
-         ...PU.current
-       }, bU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => {
-         var UU;
- ... (124 more removed lines; see GitHub link above)
+       return 0 !== Cu.d6Nj(UU)
```

#### 13. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L277-L294` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L954) · [Before (L277-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L277-L294)

```diff
-       let {
-         disabled: oU,
-         loading: yU,
-         onPress: qU,
-         withIcon: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, RU.J)();
-       return (0, sU.jsxs)(kU.e, {
-         className: "OnboardingSignInButton",
-         disabled: oU,
-         loading: yU,
-         onClick: qU,
-         children: [DU && (0, sU.jsx)(lU.c, {
-           name: "user"
- ... (2 more removed lines; see GitHub link above)
+       return 0 !== Cu.StPT(UU)
```

#### 14. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L298-L318` → after: `L958-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L958-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L958-L1006) · [Before (L298-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L298-L318)

```diff
-       const {
-         t: oU
-       } = (0, RU.J)();
-       return (0, sU.jsxs)("div", {
-         className: "OnboardingSignIn",
-         children: [(0, sU.jsx)(lU.c, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, sU.jsxs)("div", {
-           className: "OnboardingSignInText",
-           children: [(0, sU.jsx)("span", {
-             children: oU("appPrompts:signInTitle")
-           }), (0, sU.jsx)("span", {
-             className: "OnboardingSignInOptional",
-             children: oU("appPrompts:optional")
-           })]
- ... (5 more removed lines; see GitHub link above)
+       Cu.FpXy(UU)
+     }
+ 
+     function sU() {
+       return Cu.xAGJ() >>> 0
+     }
+ 
+     function GU() {
+       return Cu.uHxC() >>> 0
+     }
+ 
+     function PU() {
+       return 0 !== Cu.lE58()
+     }
+ 
+     function hU() {
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L327-L405` → after: `L1010-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1010-L1013) · [Before (L327-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L327-L405)

```diff
-       const {
-         t: oU
-       } = (0, RU.J)(), {
-         userContext: yU,
-         isUserContextUpdating: DU
-       } = (0, eU.c)(), VU = DU ? null : yU.getPlayerName(), MU = (0, qU.useRef)(null), [nU, TU] = (0, qU.useState)((() => null === VU ? (0, gU.i)() : null)), [hU, PU] = (0, qU.useState)(null), [pU, mU] = (0, qU.useState)(!1), CU = (0, qU.useRef)("TT"), wU = (0, FU.e)(), KU = (0,  … [truncated]
-         MU.current && (MU.current.value = UU), TU(UU)
-       }, YU = (0, qU.useRef)(!1);
-       (0, qU.useEffect)((() => {
-         var UU, oU;
-         !pU && YU.current && (YU.current = !1, null === (UU = MU.current) || void 0 === UU || UU.focus(), null === (oU = MU.current) || void 0 === oU || oU.select())
-       }), [pU]);
-       const QU = (0, qU.useRef)(null);
-       (0, qU.useEffect)((() => {
-         var UU;
-         null !== hU && (null === (UU = QU.current) || void 0 === UU || UU.scrollIntoView({
- ... (63 more removed lines; see GitHub link above)
+       Cu.nLbO(RU(UU))
+     }
+ 
+     function ZU() {
```

#### 16. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L407-L473` → after: `L1015-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1015-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1015-L1033) · [Before (L407-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L407-L473)

```diff
-         field: (0, sU.jsxs)("div", {
-           className: "OnboardingNameField",
-           ref: QU,
-           children: [(0, sU.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: oU("general:name")
-           }), null === OU && (0, sU.jsx)(BU.b, {}), null !== OU && (0, sU.jsxs)("div", {
-             className: "OnboardingNameRow",
-             children: [(0, sU.jsx)(jU.d, {
-               className: "OnboardingNameInput",
-               ariaLabel: oU("general:name"),
-               maxLength: gU.k,
-               defaultValue: OU,
-               domRef: MU,
-               forcedText: pU ? OU : null,
-               onEnter: () => {
- ... (51 more removed lines; see GitHub link above)
+         __proto__: null,
+         LMb6: {
+           __proto__: null,
+           Rh7n: function(UU, uU) {
+             return RU(Error(YU(UU, uU)))
+           },
+           dwLj: function(UU, uU) {
+             throw new Error(YU(UU, uU))
+           },
+           tt1K: function(UU) {
+             tu(UU).call()
+           },
+           RXkf: function(UU, uU) {
+             console.error(YU(UU, uU))
+           },
+           sMn6: function() {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L476-L478` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1036) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L476-L478)

```diff
-         },
-         busy: pU,
-         ready: null !== OU
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L483` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1074-L1076) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L483)

```diff
-       return UU < 500
+       gu === au.length && au.push(au.length + 1);
+       const uU = gu;
+       return gu = au[uU], au[uU] = UU, uU
```

#### 19. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L487-L511` → after: `L1097-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1097-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1097-L1119) · [Before (L487-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L487-L511)

```diff
-       const UU = {
-           finished: !1,
-           signIn: !1
-         },
-         oU = {
-           press: null
-         };
-       return DU.NotificationProvider.showCustomPopup({
-         body: yU => (0, sU.jsx)(XU, {
-           onFinish: oU => {
-             UU.finished || ((0, ZU.g)(), oU && (0, ZU.t)(), UU.finished = !0, UU.signIn = oU, yU())
-           },
-           doneRef: oU
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
-         disableExitButton: !0,
- ... (9 more removed lines; see GitHub link above)
+       return null !== HU && 0 !== HU.byteLength || (HU = new Float64Array(Cu.memory.buffer)), HU
+     }
+     let wU = null;
+ 
+     function YU(UU, uU) {
+       return function(UU, uU) {
+         Lu += uU, Lu >= xu && (Ku = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), Ku.decode(), Lu = uU);
+         return Ku.decode(Fu().subarray(UU, UU + uU))
+       }(UU >>> 0, uU)
+     }
+     let VU = null;
+     let DU = null;
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L515-L604` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1123) · [Before (L515-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L515-L604)

```diff
-       let {
-         onFinish: oU,
-         doneRef: yU
-       } = UU;
-       const {
-         t: DU
-       } = (0, RU.J)(), [VU, nU] = (0, qU.useState)(!1), TU = (0, qU.useRef)(!1), hU = SU((() => {
-         oU(TU.current)
-       })), PU = UU => {
-         TU.current = UU, nU(UU), hU.submit()
-       };
-       (0, qU.useEffect)((() => {
-         !hU.busy && VU && nU(!1)
-       }), [hU.busy, VU]);
-       const pU = hU.busy ? VU ? "signIn" : "done" : null,
-         mU = UU => ({
- ... (74 more removed lines; see GitHub link above)
+       return au[UU]
```

#### 21. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L606-L609` → after: `L1125-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1125-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1125-L1184) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L606-L609)

```diff
-   },
-   36534: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
+     let au = new Array(1024).fill(void 0);
+     au.push(void 0, null, !0, !1);
+     let gu = au.length;
+ 
+     function pu(UU) {
+       return void 0 === UU || null === UU
+     }
+ 
+     function nu(UU, uU) {
+       const FU = uU(2 * UU.length, 2) >>> 0;
+       return (null !== VU && 0 !== VU.byteLength || (VU = new Uint16Array(Cu.memory.buffer)), VU).set(UU, FU / 2), vu = UU.length, FU
+     }
+ 
+     function Nu(UU, uU) {
+       const FU = uU(4 * UU.length, 4) >>> 0;
+       return Uu().set(UU, FU / 4), vu = UU.length, FU
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L611-L641` → after: `L1186-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1186-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1186-L1194) · [Before (L611-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L611-L641)

```diff
-     var qU = yU(2335),
-       RU = yU(1860);
-     const DU = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(UU, oU) {
-         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
-         for (const [qU, RU] of oU) this.pending.set(qU, RU);
-         if (null !== this.timer) return;
-         const yU = this.lastSentAt + 1100 - Date.now();
-         yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (15 more removed lines; see GitHub link above)
+     Ku.decode();
+     const xu = 2146435072;
+     let Lu = 0;
+     const eu = new TextEncoder;
+     "encodeInto" in eu || (eu.encodeInto = function(UU, uU) {
+       const FU = eu.encode(UU);
+       return uU.set(FU), {
+         read: UU.length,
+         written: FU.length
```

#### 23. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L643` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1196-L1197) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L643)

```diff
-     };
+     });
+     let bu, qu, Cu, vu = 0;
```

#### 24. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L646-L652` → after: `L1200-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1200-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1200-L1249) · [Before (L646-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L646-L652)

```diff
-       for (const [yU, qU] of oU) UU.setPlayerCosmetics(yU, qU);
-       if (null === qU.gameBridge.latest("connectedGame").websocketUrl) DU.save(UU, oU);
-       else
-         for (const [yU, RU] of oU) qU.gameBridge.send("updateMyCosmetic", {
-           hR: yU,
-           PR: RU
-         })
+       return qu = UU, Cu = UU.exports, bu = uU, HU = null, wU = null, VU = null, DU = null, uu = null, Cu.dW1B(), Cu
+     }
+ 
+     function su(UU) {
+       if (void 0 !== Cu) return Cu;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module: UU
+       } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const uU = ZU();
+       UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
+       return iu(new WebAssembly.Instance(UU, uU), UU)
+     }
+     async function Gu(UU) {
+       if (void 0 !== Cu) return Cu;
+       void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
+         module_or_path: UU
+ ... (34 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L655` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1252) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L655)

```diff
-   36316: (UU, oU, yU) => {
+   39051: (UU, uU, FU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L657` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1254) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L657)

```diff
-       b: () => KU,
+       c: () => pU,
```

#### 27. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L659-L660` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1256) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L659-L660)

```diff
-       g: () => mU,
-       k: () => pU
+       h: () => NU
```

#### 28. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L662-L666` → after: `L1258-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1258-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1258-L1260) · [Before (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L662-L666)

```diff
-     var qU = yU(183),
-       RU = yU(1521),
-       DU = yU(1449),
-       VU = yU(1377),
-       kU = yU(2098);
+     var tU = FU(39057),
+       aU = FU(2863),
+       gU = FU(39061);
```

#### 29. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L668-L671` → after: `L1262-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1262-L1265) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L668-L671)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       name: aU.e,
+       url: () => new FU.U(FU(39083)),
+       init: tU.default,
+       bindings: tU
```

#### 30. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L674-L675` → after: `L1268-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1268-L1272) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L674-L675)

```diff
-     function ZU(UU) {
-       return MU[UU]
+     function nU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
+         uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU,
+         FU = arguments.length > 2 ? arguments[2] : void 0;
+       return (0, gU.n)(UU, uU, FU)
```

#### 31. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L679` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1276) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L679)

```diff
-       return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
+       return (0, aU.H)((() => UU), tU, pU)
```

#### 32. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L681-L688` → after: `L1278-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1278-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1278-L1283) · [Before (L681-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L681-L688)

```diff
- 
-     function TU(UU, oU, yU) {
-       return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
-         retries: 3
-       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
-         outcome: "failed",
-         failure: nU(UU)
-       })))
+   },
+   39035: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       return new Error(`${UU}: ${uU instanceof Error?`${uU.name}: ${uU.message}`:String(uU)}`, {
+         cause: uU
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L691-L692` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1298-L1299) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L691-L692)

```diff
-     function hU(UU) {
-       return "outcome" in UU && "failed" === UU.outcome
+     function pU() {
+       return new URL(new FU.U(FU(39042)).href, globalThis.location?.href).href
```

#### 34. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L695-L706` → after: `L1303-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1303-L1306) · [Before (L695-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L695-L706)

```diff
-     function PU(UU) {
-       return console.error("Error when trying to get with new name from DB", UU), {
-         outcome: "refused",
-         message: UU
-       }
-     }
-     async function pU(UU) {
-       const oU = await TU(UU, "/index/name/random", {});
-       return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
-         outcome: "changed",
-         name: oU.name
-       })
+     function NU() {
+       return nU ??= (async () => (0, tU.H)(new URL(pU()), (0, aU.d)("bloxd_wasm_textures")))().catch((UU => {
+         throw (0, gU.e)((0, tU.L)(UU), UU)
+       })), nU
```

#### 35. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L708-L717` → after: `L1308-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1308-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1308-L1320) · [Before (L708-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L708-L717)

```diff
-     async function mU(UU, oU) {
-       const yU = await TU(UU, "/index/name/update", {
-         name: oU
-       });
-       return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
-         outcome: "taken"
-       } : (UU.setPlayerName(oU), {
-         outcome: "changed",
-         name: oU
-       })
+   },
+   39012: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU,
+       e: () => gU,
+       g: () => NU,
+       h: () => pU,
+       k: () => aU
+     });
+     const tU = /^alloc_failed (\d+) bytes$/;
+ 
+     function aU(UU, uU) {
+       return gU(UU, uU) ? `trap=alloc_failed ${uU} bytes` : `trap=${UU}`
```

#### 36. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L721-L734` → after: `L1324-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1324-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1324-L1337) · [Before (L721-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L721-L734)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const qU = 1 === oU ? 1 : 10 ** (oU - 1),
-         DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
-       return `${UU.slice(0,RU.k-oU)}${DU}`
-     }
-     const wU = [1, 2, 3, 4];
-     async function KU(UU, oU) {
-       const yU = await mU(UU, oU);
-       if ("taken" !== yU.outcome) return yU;
-       for (const qU of wU) {
-         const yU = CU(oU, qU),
-           RU = await mU(UU, yU);
-         if ("taken" !== RU.outcome) return RU
-       }
+       return "unreachable" === UU && uU > 0
+     }
+ 
+     function pU(UU, uU, FU) {
+       const tU = function(UU) {
+         return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recurs … [truncated]
+       }(UU);
+       if ("unreachable" !== tU) return {
+         kind: tU,
+         panic: null,
+         refusedBytes: 0
+       };
+       const aU = uU(),
+         gU = FU();
```

#### 37. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L736` → after: `L1339-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L1339-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/237.js#L1339-L1341) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/237.js#L736)

```diff
-         outcome: "taken"
+         kind: tU,
+         panic: gU > 0 ? null : aU,
+         refusedBytes: gU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4-L16` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L4-L8) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L4-L16)

```diff
-   36358: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => iU,
-       g: () => Fo,
-       h: () => bo,
-       i: () => Ho,
-       k: () => No,
-       m: () => mo,
-       q: () => wo,
-       u: () => Ko,
-       w: () => so,
-       A: () => xo,
-       B: () => eo
+   36597: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ALL_DEV_TOOLS: () => pU,
+       coreDevTools: () => dU,
+       devTools: () => NU
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L54` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L10-L14) · [Before (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L18-L54)

```diff
-     var qU = yU(295),
-       RU = yU(21),
-       DU = yU(99),
-       VU = yU(1980),
-       kU = yU(5793),
-       MU = yU(4594),
-       ZU = yU(4601),
-       nU = yU(38);
-     const {
-       windows: TU,
-       target: hU,
-       stepDown: PU,
-       stepUp: pU,
-       noGain: mU,
-       probe: CU
-     } = ZU.b, wU = 1e3 / 60 * 1.08, KU = 1e3 / 55, FU = 1e3 / 45, eU = 1e3 / 30 * .92, lU = 1e3 / 30 * 1.08;
- ... (21 more removed lines; see GitHub link above)
+     var tU = FU(755),
+       aU = FU(1576),
+       gU = FU(36599);
+     const pU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function nU() {
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L56-L354` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L16-L17) · [Before (L56-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L56-L354)

```diff
-         fast: qU,
-         masked: RU,
-         longFrame: DU,
-         paced: VU
-       } = UU;
-       return !DU && (qU && !VU || oU) ? RU && !yU ? "hold" : "rise" : RU ? UU.dropping ? "break" : "hold" : (DU ? qU || oU : qU && !yU) ? "hold" : "break"
-     }
-     const aU = TU.windowMs,
-       OU = TU.settleMs,
-       JU = TU.graceMs,
-       GU = TU.minIntervals,
-       YU = 1e3 * GU / aU,
-       QU = Math.floor(1e4 / aU),
-       AU = mU.backoffMs,
-       HU = mU.maxMs;
-     class bU {
- ... (283 more removed lines; see GitHub link above)
+         noaDevTools: UU
+       } = await FU.e(297).then((() => FU(44826)));
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L357-L420` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L20-L22) · [Before (L357-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L357-L420)

```diff
- 
-     function uU() {
-       return dU() > 0 ? gU : tU
-     }
- 
-     function XU() {
-       const UU = nU.k.getItem(uU());
-       return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
-     }
- 
-     function EU(UU) {
-       return {
-         untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
-         backoffMs: UU.backoffMs,
-         fps: UU.fps
-       }
- ... (48 more removed lines; see GitHub link above)
+     const NU = new class {
+         constructor() {
+           this.loadHost = nU, this.tools = pU
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L422-L499` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L24-L25) · [Before (L422-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L422-L499)

```diff
-       }
-       return qo
-     }
- 
-     function Vo(UU, oU) {
-       return (0, MU.u)(UU, (0, MU.w)(oU))
-     }
- 
-     function ko(UU, oU, yU) {
-       const qU = UU.length - 1;
-       return !(0, DU.isMobile)() || dU() > 0 && (0, NU.f)() ? qU : Math.min(qU, Math.max(yU, Vo(UU, oU) + ZU.b.pixels.mobileRungsBelowStart))
-     }
- 
-     function Mo(UU, oU) {
-       var yU;
-       const qU = oU.indexOf(null !== (yU = UU.failedUpN) && void 0 !== yU ? yU : -1);
- ... (62 more removed lines; see GitHub link above)
+         setHost(UU) {
+           this.tools = null === UU ? pU : UU.tools, this.loadHost = null === UU ? nU : async () => UU
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L501-L508` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L27-L48) · [Before (L501-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L501-L508)

```diff
-       }))
-     }
-     let ro = 0;
- 
-     function ao() {
-       var UU;
-       const oU = null !== (UU = XU()) && void 0 !== UU ? UU : {
-           gpu: To
+         supports(UU) {
+           return this.tools.has(UU)
+         }
+         async downloadScene(UU, uU) {
+           const FU = await this.loadHost();
+           await FU.downloadScene(UU, uU)
+         }
+         async setAmbientLightIntensity(UU) {
+           const uU = await this.loadHost();
+           await uU.setAmbientLightIntensity(UU)
+         }
+         async capturePhoto(UU, uU, FU) {
+           return (await this.loadHost()).capturePhoto(UU, uU, FU)
+         }
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L510-L610` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L50-L57) · [Before (L510-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L510-L610)

```diff
-         yU = jU();
-       ro = BU();
-       const qU = Do();
-       Zo = new bU({
-           changed: Po,
-           TT: () => {
-             Jo({
-               heldN: void 0
-             })
-           },
-           AZ: UU => {
-             var oU;
-             const yU = jU()[UU],
-               qU = {
-                 heldN: yU,
-                 heldAt: Date.now(),
- ... (85 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L612-L650` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/238.js#L59-L62) · [Before (L612-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/238.js#L612-L650)

```diff
-       }
-     }
- 
-     function No() {
-       var UU;
-       null === (UU = Zo) || void 0 === UU || UU.resized(performance.now())
-     }
-   },
-   36360: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU
-     });
-     var qU = yU(99),
-       RU = yU(138);
- 
-     function DU(UU, oU, yU) {
- ... (23 more removed lines; see GitHub link above)
+       };
+     tU.H && NU.setHost(dU), (0, aU.J)((() => {
+       NU.setHost(dU)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [239];
+ export const ids = [238, 239];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   36456: (UU, oU, yU) => {
+   36599: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = new Set(["chunkBorders"])
+   },
+   36597: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L6-L29` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L12-L14) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => qU,
-       armourReductionOf: () => IU,
-       clipSizeOf: () => LU,
-       creativeAltNames: () => Vo,
-       creativeCategoryOf: () => iU,
-       creativeItemCategories: () => kU,
-       creativeItemCategoryIcons: () => MU,
-       creativeItemIds: () => cU,
-       descriptionOf: () => vU,
-       displayNameOf: () => zU,
-       dropsNothing: () => SU,
-       enchantmentPerksOf: () => EU,
-       gunTypeOf: () => jU,
-       harvestsNullLevelOf: () => dU,
-       isDevOnlyItem: () => yo,
-       itemIsDisabled: () => Ro,
- ... (8 more removed lines; see GitHub link above)
+       ALL_DEV_TOOLS: () => pU,
+       coreDevTools: () => dU,
+       devTools: () => NU
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L31-L71` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L16-L23) · [Before (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L31-L71)

```diff
-     const qU = 8629,
-       RU = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       DU = "S-$SW$$R&$bK2$)$'$)$4$)$X*$I6$-$%$%$PH1$EI1$%%%$]5$b7$aL4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$^C1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$cZ3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       VU = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       kU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       MU = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (25 more removed lines; see GitHub link above)
+     var tU = FU(755),
+       aU = FU(1576),
+       gU = FU(36599);
+     const pU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function nU() {
+       const {
+         noaDevTools: UU
+       } = await FU.e(297).then((() => FU(44826)));
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L74-L221` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L26-L28) · [Before (L74-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L74-L221)

```diff
- 
-     function mU(UU) {
-       return UU === nU.g ? null : (0, nU.y)(UU)
-     }
-     const CU = PU("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       wU = PU("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,S%#%$+##$#4+#+##$ … [truncated]
-       KU = new Map,
-       FU = new Map;
-     let eU = -1;
- 
-     function lU(UU, oU, yU) {
-       eU !== (0, ZU.i)() && (eU = (0, ZU.i)(), KU.clear(), FU.clear());
-       let qU = UU.get(oU);
-       return void 0 === qU && (qU = yU(), void 0 !== qU && UU.set(oU, qU)), qU
-     }
-     const sU = PU("_$XP+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const NU = new class {
+         constructor() {
+           this.loadHost = nU, this.tools = pU
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L223-L226` → after: `L30-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L30-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/239.js#L30-L68) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/239.js#L223-L226)

```diff
-         Do = oU
-       }
-       return Do
-     }
+         setHost(UU) {
+           this.tools = null === UU ? pU : UU.tools, this.loadHost = null === UU ? nU : async () => UU
+         }
+         supports(UU) {
+           return this.tools.has(UU)
+         }
+         async downloadScene(UU, uU) {
+           const FU = await this.loadHost();
+           await FU.downloadScene(UU, uU)
+         }
+         async setAmbientLightIntensity(UU) {
+           const uU = await this.loadHost();
+           await uU.setAmbientLightIntensity(UU)
+         }
+         async capturePhoto(UU, uU, FU) {
+           return (await this.loadHost()).capturePhoto(UU, uU, FU)
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4-L48` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L4-L7) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L4-L48)

```diff
-   42385: (UU, oU, yU) => {
-     var qU = {
-       "./breach-zero-uncaught.webp": 42388,
-       "./breach-zero.webp": 42395,
-       "./brood-father-uncaught.webp": 42403,
-       "./brood-father.webp": 42411,
-       "./carousel-uncaught.webp": 42419,
-       "./carousel.webp": 42426,
-       "./deadlock-uncaught.webp": 42433,
-       "./deadlock.webp": 42437,
-       "./doom-warlord-uncaught.webp": 42444,
-       "./doom-warlord.webp": 42449,
-       "./frost-revenant-uncaught.webp": 42451,
-       "./frost-revenant.webp": 42454,
-       "./hollow-choir-uncaught.webp": 42459,
-       "./hollow-choir.webp": 42467,
- ... (29 more removed lines; see GitHub link above)
+   39627: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       isMoreOptionsInFooter: () => OU,
+       showOnboardingPopup: () => TU
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L50` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L9-L20) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L50)

```diff
-     var qU = yU(1350),
+     var tU = FU(55),
+       aU = FU(1424),
+       gU = FU(1667),
+       pU = FU(2673),
+       nU = FU(1796),
+       NU = FU(904),
+       dU = FU(5778),
+       AU = FU(1906),
+       oU = FU(384),
+       WU = FU(1900),
+       KU = FU(3516),
+       xU = FU(1331),
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L56-L57` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L33-L34) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L56-L57)

```diff
-         owned: oU,
-         total: yU
+         open: uU,
+         onToggle: FU
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L59-L67` → after: `L36-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L36-L49) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L59-L67)

```diff
-       return yU <= 1 ? null : (0, DU.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: yU
-         }, ((UU, yU) => (0, DU.jsx)("span", {
-           className: RU()("TierPip", {
-             Filled: yU < oU
-           })
-         }, yU)))
+       const {
+         t: tU
+       } = (0, aU.C)();
+       return (0, sU.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": uU,
+         "aria-controls": uU ? GU : void 0,
+         onClick: () => {
+           uU || (0, dU.n)("more"), FU()
+         },
+         children: [tU("homePage:onboardingMoreOptions"), (0, sU.jsx)(iU.c, {
+           name: uU ? "caret-up" : "caret-down"
+         })]
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L70-L94` → after: `L52-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L52-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L52-L71) · [Before (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L70-L94)

```diff
-   },
-   42378: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => hy
-     });
-     var qU = yU(68);
-     var RU = yU(21),
-       DU = yU(2318),
-       VU = yU(28),
-       kU = yU(3796),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(1793),
-       TU = yU(1440),
-       hU = yU(5897),
-       PU = yU(1817),
- ... (9 more removed lines; see GitHub link above)
+     const hU = Object.entries(AU.e).filter((UU => {
+       let [, uU] = UU;
+       return "default" === uU.cosmeticPack
+     }));
+ 
+     function EU(UU) {
+       return WU.e.default.colourGroups[UU].colours.map(((UU, uU) => {
+         let {
+           rbg: FU,
+           order: tU
+         } = UU;
+         return {
+           rbg: FU,
+           order: tU,
+           index: uU
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L97-L99` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L74-L81) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L97-L99)

```diff
-       const yU = oU ? UU : `${UU}-uncaught`,
-         qU = (0, FU.e)(lU, yU);
-       return void 0 !== qU || sU.has(yU) || (sU.add(yU), console.warn(`Containment Breach has no mugshot ${yU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), qU
+       var FU;
+       if (void 0 === uU || "default" !== (null === (FU = (0, KU.i)(UU, uU)) || void 0 === FU ? void 0 : FU.cosmeticPack)) return null;
+       const tU = (0, KU.h)(uU);
+       return tU && [tU[0], Number(tU[1])]
+     }
+ 
+     function JU(UU, uU, FU) {
+       return `${UU}_${uU}_${FU}`
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L107-L115` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L86-L89) · [Before (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L107-L115)

```diff
-         open: oU,
-         onDismiss: yU,
-         title: qU,
-         className: RU,
-         decor: DU,
-         headerExtra: VU,
-         status: kU,
-         statusRefused: MU = !1,
-         children: nU
+         label: uU,
+         colours: FU,
+         picked: tU,
+         onPick: gU
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L117-L150` → after: `L91-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L91-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L91-L126) · [Before (L117-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L117-L150)

```diff
-       const TU = `${RU}Title`;
-       return (0, aU.jsx)(hU.e, {
-         show: oU,
-         close: yU,
-         togglePointerLock: !1,
-         className: "ContainmentBoardOverlay",
-         children: (0, aU.jsxs)("section", {
-           className: ZU()("ContainmentBoardPanel", RU),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": TU,
-           children: [DU && (0, aU.jsx)("div", {
-             className: "BoardDecor",
-             "aria-hidden": "true",
-             children: DU
-           }), (0, aU.jsxs)("header", {
- ... (18 more removed lines; see GitHub link above)
+       const {
+         t: pU
+       } = (0, aU.C)();
+       return (0, sU.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, sU.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: uU
+         }), (0, sU.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": uU,
+           children: FU.map(((UU, uU) => {
+             let {
+               rbg: FU,
+               index: aU
+ ... (20 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L156` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L132-L134) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L156)

```diff
-         itemName: oU
+         moreOptions: uU,
+         onToggleMoreOptions: FU,
+         moreOptionsBelowPresets: gU
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L158-L160` → after: `L136-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L136-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L136-L269) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L158-L160)

```diff
-       return (0, aU.jsx)(mU.d, {
-         itemName: oU,
-         amount: 0
+       const {
+         t: pU
+       } = (0, aU.C)(), {
+         userContext: nU,
+         isUserContextUpdating: NU
+       } = (0, vU.b)(), [, AU] = (0, tU.useReducer)((UU => UU + 1), 0), WU = (0, tU.useRef)({}), KU = (0, tU.useRef)(null), xU = (0, tU.useRef)({}), iU = (0, CU.c)(), EU = {
+         ...nU.getPlayerCosmetics(),
+         ...KU.current
+       }, ZU = (0, tU.useRef)(null);
+       (0, tU.useEffect)((() => {
+         var UU;
+         uU && (null === (UU = ZU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [uU]);
+       const jU = (UU, uU) => {
+ ... (118 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L166-L167` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L278-L281) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L166-L167)

```diff
-         anomalyId: oU,
-         caught: yU
+         disabled: uU,
+         loading: FU,
+         onPress: tU,
+         withIcon: gU
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L169-L179` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L283-L293) · [Before (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L169-L179)

```diff
-       const RU = (0, qU.useRef)(null);
-       return (0, PU.b)(RU, !yU), (0, aU.jsx)("span", {
-         ref: RU,
-         className: ZU()("BoardMugshot", {
-           Uncaught: !yU
-         }),
-         children: (0, aU.jsx)("img", {
-           src: rU(oU, yU),
-           alt: "",
-           draggable: !1
-         })
+       const {
+         t: pU
+       } = (0, aU.C)();
+       return (0, sU.jsxs)(nU.f, {
+         className: "OnboardingSignInButton",
+         disabled: uU,
+         loading: FU,
+         onClick: tU,
+         children: [gU && (0, sU.jsx)(iU.c, {
+           name: "user"
+         }), pU("appPrompts:signInAction")]
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L184-L203` → after: `L298-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L298-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L298-L307) · [Before (L184-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L184-L203)

```diff
-       let {
-         itemName: oU,
-         amount: yU,
-         AZ: qU,
-         inTile: RU = !1
-       } = UU;
-       return (0, aU.jsx)(CU.h, {
-         delayShow: 200,
-         hoverOnly: RU,
-         placement: "top",
-         tooltipClassName: "BoardChipTooltipBox",
-         tooltipInner: (0, aU.jsx)(bU, {
-           itemName: oU,
-           amount: yU,
-           AZ: qU
-         }),
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: uU
+       } = (0, aU.C)();
+       return (0, sU.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, sU.jsx)(iU.c, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, sU.jsxs)("div", {
+           className: "OnboardingSignInText",
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L205-L210` → after: `L309-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L309-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L309-L317) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L205-L210)

```diff
-             className: "BoardChipIcon",
-             children: (0, aU.jsx)(YU, {
-               itemName: oU
-             })
-           }), yU.toLocaleString()]
-         })
+             children: uU("appPrompts:signInTitle")
+           }), (0, sU.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: uU("appPrompts:optional")
+           })]
+         }), (0, sU.jsx)(IU, {
+           ...UU,
+           withIcon: !1
+         })]
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L213` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L320-L324) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L213)

```diff
-     const HU = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;
+     var BU = FU(1518),
+       MU = FU(22),
+       XU = FU(36608),
+       RU = FU(1811),
+       fU = FU(2075);
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L224-L230` → after: `L329-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L329-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L329-L388) · [Before (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L224-L230)

```diff
-       } = (0, TU.J)(), VU = (0, KU.g)("itemInfo", (UU => UU[yU])), {
-         lore: kU,
-         droppedBy: MU
-       } = function(UU) {
-         if ("string" !== typeof UU) return {
-           lore: UU,
-           droppedBy: null
+       } = (0, aU.C)(), {
+         userContext: FU,
+         isUserContextUpdating: gU
+       } = (0, vU.b)(), pU = gU ? null : FU.getPlayerName(), NU = (0, tU.useRef)(null), [AU, oU] = (0, tU.useState)((() => null === pU ? (0, BU.c)() : null)), [WU, KU] = (0, tU.useState)(null), [xU, LU] = (0, tU.useState)(!1), eU = (0, tU.useRef)("oo"), bU = (0, CU.c)(), qU = (0,  … [truncated]
+         NU.current && (NU.current.value = UU), oU(UU)
+       }, cU = (0, tU.useRef)(!1);
+       (0, tU.useEffect)((() => {
+         var UU, uU;
+         !xU && cU.current && (cU.current = !1, null === (UU = NU.current) || void 0 === UU || UU.focus(), null === (uU = NU.current) || void 0 === uU || uU.select())
+       }), [xU]);
+       const zU = (0, tU.useRef)(null);
+       (0, tU.useEffect)((() => {
+         var UU;
+         null !== WU && (null === (UU = zU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (44 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L232-L238` → after: `L390-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L390-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L390-L398) · [Before (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L232-L238)

```diff
-         const oU = HU.exec(UU);
-         return null === oU ? {
-           lore: UU,
-           droppedBy: null
-         } : {
-           lore: "" === oU[1] ? void 0 : oU[1],
-           droppedBy: oU[2]
+       (0, tU.useEffect)((() => {
+         if (!xU || null !== pU || !GU.current) return;
+         const UU = setTimeout((() => {
+           GU.current = !1, LU(!1), ZU(hU, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L240-L283` → after: `L400-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L400-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L400-L431) · [Before (L240-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L240-L283)

```diff
-       }(null === VU || void 0 === VU ? void 0 : VU.description);
-       return (0, aU.jsxs)("div", {
-         className: "BoardChipTooltip",
-         children: [(0, aU.jsxs)("div", {
-           className: "BoardChipTooltipHeader",
-           children: [(0, aU.jsx)("span", {
-             className: "BoardChipTooltipIcon",
-             children: (0, aU.jsx)(YU, {
-               itemName: yU
-             })
-           }), (0, aU.jsx)(wU.c, {
-             text: null !== (oU = null === VU || void 0 === VU ? void 0 : VU.displayName) && void 0 !== oU ? oU : yU,
-             className: "BoardChipTooltipName"
-           })]
-         }), (void 0 !== kU || null !== MU) && (0, aU.jsxs)("div", {
-           className: "BoardChipTooltipBody",
- ... (28 more removed lines; see GitHub link above)
+       }), [xU, pU]), (0, tU.useEffect)((() => {
+         if (null === pU) return;
+         const UU = qU.current && "oo" === eU.current && FU.isLoggedIn();
+         qU.current = !1, PU.current = null, "noAccount" === (null === WU || void 0 === WU ? void 0 : WU.kind) && KU(null), UU && yU(pU), GU.current && (GU.current = !1, LU(!1), rU(UU ? pU : hU))
+       }), [pU]);
+       const IU = "error" === (null === WU || void 0 === WU ? void 0 : WU.kind) ? WU.message : "noAccount" === (null === WU || void 0 === WU ? void 0 : WU.kind) ? uU("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, sU.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: zU,
+           children: [(0, sU.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: uU("general:name")
+           }), null === hU && (0, sU.jsx)(RU.d, {}), null !== hU && (0, sU.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, sU.jsx)(fU.c, {
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L287-L288` → after: `L467-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L467-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L467-L479) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L287-L288)

```diff
-         })]
-       })
+         }),
+         submit: () => {
+           if (!xU && null !== hU) {
+             if (null === pU) {
+               if (QU(hU)) return;
+               return cU.current = document.activeElement === NU.current, GU.current = !0, LU(!0), void KU(null)
+             }
+             rU(hU)
+           }
+         },
+         busy: xU,
+         ready: null !== hU
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L292-L307` → after: `L483-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L483-L499) · [Before (L292-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L292-L307)

```diff
-       let {
-         icon: oU,
-         name: yU,
-         selected: qU,
-         locked: RU,
-         className: DU,
-         buttonRef: VU,
-         onSelect: kU,
-         children: MU
-       } = UU;
-       return (0, aU.jsxs)("button", {
-         ref: VU,
-         type: "button",
-         className: ZU()("BoardTile", DU, {
-           Selected: qU,
-           Locked: RU
+       return UU < 500
+     }
+ 
+     function TU() {
+       const UU = {
+           finished: !1,
+           signIn: !1
+         },
+         uU = {
+           press: null
+         };
+       return gU.NotificationProvider.showCustomPopup({
+         body: FU => (0, sU.jsx)(HU, {
+           onFinish: uU => {
+             UU.finished || ((0, dU.j)(), uU && (0, dU.y)(), UU.finished = !0, UU.signIn = uU, FU())
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L309-L316` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L501-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L501-L510) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L309-L316)

```diff
-         onClick: kU,
-         children: [(0, aU.jsx)("span", {
-           className: "BoardTileIcon",
-           children: oU
-         }), (0, aU.jsx)("span", {
-           className: "BoardTileName",
-           children: yU
-         }), MU]
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         dismiss: () => {
+           var UU;
+           null === (UU = uU.press) || void 0 === UU || UU.call(uU)
+         },
+         onClose: () => {
+           UU.finished || (0, dU.g)(), UU.signIn && (0, pU.b)()
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L322-L324` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L516-L517) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L322-L324)

```diff
-         icon: oU,
-         name: yU,
-         children: qU
+         onFinish: uU,
+         doneRef: FU
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L326-L330` → after: `L519-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L519-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L519-L574) · [Before (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L326-L330)

```diff
-       return (0, aU.jsxs)("header", {
-         className: "BoardDetailHeader",
-         children: [(0, aU.jsx)("span", {
-           className: "BoardDetailIcon",
-           children: oU
+       const {
+         t: gU
+       } = (0, aU.C)(), [pU, AU] = (0, tU.useState)(!1), oU = (0, tU.useRef)(!1), WU = lU((() => {
+         uU(oU.current)
+       })), KU = UU => {
+         oU.current = UU, AU(UU), WU.submit()
+       };
+       (0, tU.useEffect)((() => {
+         !WU.busy && pU && AU(!1)
+       }), [WU.busy, pU]);
+       const xU = WU.busy ? pU ? "signIn" : "done" : null,
+         LU = UU => ({
+           loading: xU === UU,
+           disabled: !WU.ready || null !== xU && xU !== UU
+         }),
+         eU = WU.ready && !WU.busy ? () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L332-L337` → after: `L576-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L576-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L576-L601) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L332-L337)

```diff
-           className: "BoardDetailHeading",
-           children: [(0, aU.jsx)("h3", {
-             children: yU
-           }), (0, aU.jsx)("span", {
-             className: "BoardDetailStatus",
-             children: qU
+           className: "OnboardingBody",
+           children: [WU.field, (0, sU.jsx)(ZU, {
+             moreOptions: iU,
+             onToggleMoreOptions: EU,
+             moreOptionsBelowPresets: !hU
+           })]
+         }), bU && !hU && (0, sU.jsx)(kU, {
+           ...LU("signIn"),
+           onPress: qU
+         }), (0, sU.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [hU && (0, sU.jsx)(PU, {
+             open: iU,
+             onToggle: EU
+           }), bU && hU && (0, sU.jsx)(IU, {
+             ...LU("signIn"),
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L342-L358` → after: `L606-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L606-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L606-L613) · [Before (L342-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L342-L358)

```diff
- 
-     function zU(UU) {
-       let {
-         coins: oU,
-         children: yU
-       } = UU;
-       return (0, aU.jsxs)("div", {
-         className: "BoardWallet",
-         children: [(0, aU.jsx)(AU, {
-           itemName: JU,
-           amount: oU
-         }), yU]
-       })
-     }
-     var vU = yU(41478);
-     const tU = "containmentCodexView";
- ... (1 more removed lines; see GitHub link above)
+   },
+   36846: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(2400),
+       aU = FU(1849);
+     const gU = new class {
```

#### 26. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L360-L372` → after: `L615-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L615-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L615-L641) · [Before (L360-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L360-L372)

```diff
-         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
-           this.selectedId = UU, this.emit()
-         }
-       }
-       HT(UU) {
-         this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
-         }
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(UU, uU) {
+         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
+         for (const [tU, aU] of uU) this.pending.set(tU, aU);
+         if (null !== this.timer) return;
+         const FU = this.lastSentAt + 1100 - Date.now();
+         FU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L376-L390` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L668-L672) · [Before (L376-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L376-L390)

```diff
-         codexAnyDifficulty: `${OU}:codexNeedsAny`,
-         codexNormalOnly: `${OU}:codexNeedsNormal`,
-         codexHardOnly: `${OU}:codexNeedsHard`
-       },
-       IU = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       BU = {
-         codexContained: `${OU}:codexContainedBadge`,
-         codexEncountered: `${OU}:codexEncounteredBadge`,
-         codexUnidentified: `${OU}:codexUnidentifiedBadge`
-       },
-       jU = ["94%", "81%", "88%", "46%", "72%"];
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 28. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L393-L402` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L675) · [Before (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L393-L402)

```diff
-       let {
-         entry: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, TU.J)();
-       return (0, aU.jsx)("span", {
-         className: ZU()("BoardBadge", IU[oU.codexEntryState]),
-         children: yU(BU[oU.codexEntryState])
-       })
+       return NU[UU]
```

#### 29. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L406-L409` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L679) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L406-L409)

```diff
-       const {
-         t: oU
-       } = (0, TU.J)();
-       return "codexUnidentified" === UU.codexEntryState ? oU(`${OU}:codexUnidentifiedName`) : UU.codexEntryName
+       return (0, nU.e)(UU) ? "outdated" : UU instanceof tU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
```

#### 30. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L412-L429` → after: `L682-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L682-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L682-L688) · [Before (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L412-L429)

```diff
-     function uU(UU) {
-       let {
-         entry: oU
-       } = UU;
-       return "codexUnidentified" === oU.codexEntryState ? (0, aU.jsx)(YU, {
-         itemName: "Book"
-       }) : (0, aU.jsxs)("span", {
-         className: "CodexPhoto",
-         children: [(0, aU.jsx)(QU, {
-           anomalyId: oU.codexEntryId,
-           caught: "codexContained" === oU.codexEntryState
-         }), (0, aU.jsx)("img", {
-           className: "CodexPaperclip",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
-           alt: "",
-           draggable: !1
- ... (2 more removed lines; see GitHub link above)
+     function oU(UU, uU, FU) {
+       return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${gU.clientSideServerUrls.indexUrl}${uU}`, FU, {
+         retries: 3
+       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", uU, UU), {
+         outcome: "failed",
+         failure: AU(UU)
+       })))
```

#### 31. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L433-L458` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L692) · [Before (L433-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L433-L458)

```diff
-       let {
-         entry: oU,
-         selected: yU,
-         onSelect: qU
-       } = UU;
-       const RU = "codexUnidentified" === oU.codexEntryState;
-       return (0, aU.jsxs)(xU, {
-         icon: (0, aU.jsx)(uU, {
-           entry: oU
-         }),
-         name: dU(oU),
-         selected: yU,
-         locked: RU,
-         className: ZU()("CodexFolder", IU[oU.codexEntryState]),
-         onSelect: () => {
-           qU(oU.codexEntryId)
- ... (10 more removed lines; see GitHub link above)
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 32. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L462-L480` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L696-L699) · [Before (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L462-L480)

```diff
-       let {
-         count: oU
-       } = UU;
-       const yU = [];
-       for (let qU = Math.min(oU, 25); qU > 0; qU -= 5) yU.push(Math.min(qU, 5));
-       return (0, aU.jsx)("span", {
-         className: "CodexTallyMarks",
-         "aria-hidden": "true",
-         children: yU.map(((UU, oU) => (0, aU.jsx)("span", {
-           className: ZU()("CodexTallyGroup", {
-             Gate: 5 === UU
-           }),
-           children: Array.from({
-             length: Math.min(UU, 4)
-           }, ((UU, oU) => (0, aU.jsx)("span", {
-             className: "CodexTallyMark"
- ... (3 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L482-L503` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L701-L705) · [Before (L482-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L482-L503)

```diff
- 
-     function WU(UU) {
-       let {
-         contained: oU,
-         total: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, TU.J)();
-       return (0, aU.jsxs)("div", {
-         className: "CodexProgress",
-         children: [qU(`${OU}:codexProgress`, {
-           contained: String(oU),
-           total: String(yU)
-         }), (0, aU.jsx)("span", {
-           className: "CodexProgressMeter",
- ... (6 more removed lines; see GitHub link above)
+     async function xU(UU) {
+       const uU = await oU(UU, "/index/name/random", {});
+       return WU(uU) ? uU : "err" in uU ? KU(uU.err) : (UU.setPlayerName(uU.name), {
+         outcome: "changed",
+         name: uU.name
```

#### 34. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L506-L572` → after: `L708-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L708-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L708-L716) · [Before (L506-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L506-L572)

```diff
- 
-     function cU(UU) {
-       let {
-         entry: oU,
-         fileNumber: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, TU.J)(), RU = "codexContained" === oU.codexEntryState;
-       return (0, aU.jsx)("section", {
-         className: "BoardDetail",
-         children: (0, aU.jsxs)("article", {
-           className: ZU()("CodexDossier", IU[oU.codexEntryState]),
-           children: [(0, aU.jsx)("span", {
-             className: "CodexFileNumber",
-             children: qU(`${OU}:codexFileNumber`, {
- ... (51 more removed lines; see GitHub link above)
+     async function LU(UU, uU) {
+       const FU = await oU(UU, "/index/name/update", {
+         name: uU
+       });
+       return WU(FU) ? FU : "err" in FU ? KU(FU.err) : FU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(uU), {
+         outcome: "changed",
+         name: uU
```

#### 35. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1517-L1525` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L721-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L721-L733) · [Before (L1517-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L1517-L1525)

```diff
-       return {
-         ...UU,
-         locatorEntries: UU.locatorEntries.map((UU => {
-           const yU = UU.locatorEntryId === oU;
-           return UU.locatorEntryArmed === yU ? UU : {
-             ...UU,
-             locatorEntryArmed: yU
-           }
-         }))
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const tU = 1 === uU ? 1 : 10 ** (uU - 1),
+         gU = String(tU + Math.floor(FU() * (10 ** uU - tU)));
+       return `${UU.slice(0,aU.g-uU)}${gU}`
+     }
+     const bU = [1, 2, 3, 4];
+     async function qU(UU, uU) {
+       const FU = await LU(UU, uU);
+       if ("taken" !== FU.outcome) return FU;
+       for (const tU of bU) {
+         const FU = eU(uU, tU),
+           aU = await LU(UU, FU);
+         if ("taken" !== aU.outcome) return aU
```

#### 36. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1531-L1565` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/240.js#L736) · [Before (L1531-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/240.js#L1531-L1565)

```diff
-         locatorNoticeKey: UU,
-         locatorNoticeRefused: !1,
-         locatorNoticeName: oU
-       }
-     }
-     const Eo = "containmentLocatorView";
-     class Wo extends oo {
-       constructor(UU, oU, yU, qU) {
-         super(UU, oU, yU, qU, ((UU, oU) => ({
-           messageType: "containmentLocatorAction",
-           data: {
-             locatorAction: UU,
-             locatorAnomalyId: oU
-           }
-         })), So), this.snapshot = this.buildSnapshot()
-       }
- ... (19 more removed lines; see GitHub link above)
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4)

```diff
-   36478: (UU, oU, yU) => {
+   36652: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6-L8` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L6-L16) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6-L8)

```diff
-       e: () => RU,
-       h: () => VU,
-       i: () => DU
+       c: () => Uu,
+       g: () => iu,
+       k: () => ju,
+       o: () => Zu,
+       r: () => ru,
+       v: () => bu,
+       y: () => Cu,
+       A: () => vu,
+       E: () => Gu,
+       F: () => Qu,
+       H: () => su
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L10-L4600` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L18-L34) · [Before (L10-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L10-L4600)

```diff
-     var qU = yU(68);
-     const RU = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(UU) {
-         var oU;
-         return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
-       }
-       setInFlight(UU, oU) {
-         this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
-       }
-       subscribe(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }
- ... (4575 more removed lines; see GitHub link above)
+     var tU = FU(292),
+       aU = FU(22),
+       gU = FU(101),
+       pU = FU(1999),
+       nU = FU(5949),
+       NU = FU(4742),
+       dU = FU(4745),
+       AU = FU(4836),
+       oU = FU(34);
+     const {
+       windows: WU,
+       target: KU,
+       stepDown: xU,
+       stepUp: LU,
+       noGain: eU,
+       probe: bU
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4602-L4603` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L36-L37) · [Before (L4602-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4602-L4603)

```diff
-       constructor(UU) {
-         this.market = UU, this.waypoints = new ZU.b(yR, "greenvilleGame:marketDistance")
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4606-L4626` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L40-L48) · [Before (L4606-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4606-L4626)

```diff
-         this.waypoints.setRender(UU);
-         const yU = this.market.getView();
-         if (yU && this.waypoints.hasMarkers())
-           for (const {
-               key: qU,
-               target: RU
-             }
-             of yU.waypoints) this.waypoints.update(qU, RU[0], RU[1] + 1, RU[2], oU)
-       }
-     }
-     const RR = "greenvilleMapView",
-       DR = {
-         open: !1
-       };
-     class VR extends no {
-       constructor(UU, oU, yU) {
- ... (5 more removed lines; see GitHub link above)
+         const FU = UU - this.lastMs;
+         this.lastMs = UU;
+         const tU = function(UU) {
+           if (UU <= 0 || UU > 100) return -1;
+           if (UU <= qU) return 0;
+           if (UU >= CU && UU <= vU) return 1;
+           return UU >= iU && UU <= sU ? 2 : -1
+         }(FU);
+         0 === tU && 2 === this.runBand && uU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), tU !== this.runBand && (this.runBand = tU, this.runLength = 0), tU < 0 || ++this.runLength < 3 || (0 === … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4628-L4630` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L50-L51) · [Before (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4628-L4630)

```diff
-       dropPresses() {}
-       set(UU) {
-         super.set(UU), this.nav.setFullMapOpen(UU.open)
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4665-L4681` → after: `L56-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L56-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L56-L79) · [Before (L4665-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4665-L4681)

```diff
-       return 100 * (UU + 1) + oU + (yU ? 1 : 0)
-     }
- 
-     function pR(UU, oU, yU, qU) {
-       return {
-         x0: Pq + UU,
-         z0: Pq + oU,
-         x1: Pq + UU + yU - 1,
-         z1: Pq + oU + qU - 1
-       }
-     }
-     let mR = null;
- 
-     function CR(UU, oU, yU, qU) {
-       if (qU && "outside" !== qU.kind) {
-         const {
- ... (1 more removed lines; see GitHub link above)
+       const {
+         fast: tU,
+         masked: aU,
+         longFrame: gU,
+         paced: pU
+       } = UU;
+       return !gU && (tU && !pU || uU) ? aU && !FU ? "hold" : "rise" : aU ? UU.dropping ? "break" : "hold" : (gU ? tU || uU : tU && !FU) ? "hold" : "break"
+     }
+     const hU = WU.windowMs,
+       EU = WU.settleMs,
+       yU = WU.graceMs,
+       cU = WU.minIntervals,
+       zU = 1e3 * cU / hU,
+       JU = Math.floor(1e4 / hU),
+       SU = eU.backoffMs,
+       ZU = eU.maxMs;
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4683-L4688` → after: `L81-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L81-L88) · [Before (L4683-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4683-L4688)

```diff
-         if (!wq(yU, UU, oU) && wq({
-             x0: yU.x0 - 2,
-             z0: yU.z0 - 2,
-             x1: yU.x1 + 2,
-             z1: yU.z1 + 2
-           }, UU, oU)) return qU
+         this.hooks = UU, this.step = void 0, this.lowest = void 0, this.phase = {
+           kind: "watch"
+         }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.p … [truncated]
+         const nU = FU + 1;
+         this.downUntilMs = new Array(nU).fill(0), this.downBackoffMs = new Array(nU).fill(0), this.noGainFps = new Array(nU).fill(0), this.noGainFps[0] = null === aU ? 0 : aU.fps, this.keptFps = new Array(nU).fill(0), this.lenientUpFps = new Array(nU).fill(0), this.lenientUpAtMs  … [truncated]
+       }
+       currentStep() {
+         return this.step
```

#### 9. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4690` → after: `L90-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L90-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L90-L166) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4690)

```diff
-       return function(UU, oU, yU) {
+       frame(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(UU, FU && !tU), !FU) return void this.leave(UU);
+         const aU = UU - this.lastFrameMs,
+           gU = this.resizeStall(UU);
+         if (aU > 2e3 && !gU && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = UU, this.quietUntilMs = Math.max(this.quietUntilMs, UU + yU), this.graceUntilMs = UU + yU, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         aU > 500 && (this.hitch(UU), gU && (this.slowStartMs = -1)), this.lastFrameMs = UU, UU >= this.quietUntilMs && this.countWindow(UU, uU, tU) || uU && UU >= this.graceUntilMs && this.countSlow(UU, tU)
+       }
+       countWindow(UU, uU, FU) {
+         if (this.windowStartMs < 0) return !!uU && (this.windowStartMs = UU, this.lastDrawnMs = UU, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FU, !1);
+         if (this.windowMasked ||= FU, !uU) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, UU - this.lastDrawnMs), this.lastDrawnMs = UU;
+         const tU = UU - this.windowStartMs;
+         if (tU < hU) return !1;
+         const aU = this.windowIntervals,
+           gU = 1e3 * aU / tU,
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4692-L4693` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L168-L169) · [Before (L4692-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4692-L4693)

```diff
-           eastWest: qU,
-           northSouth: RU
+           dropping: aU,
+           masked: gU
```

#### 11. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4696-L4850` → after: `L181-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L181-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L181-L208) · [Before (L4696-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4696-L4850)

```diff
-           case "outside":
-             return hR;
-           case "street": {
-             const oU = UU.segment * mq + pq,
-               yU = UU.line * mq;
-             return {
-               kind: "street",
-               box: "eastWest" === UU.axis ? pR(oU, yU, mq - pq, pq) : pR(yU, oU, pq, mq - pq),
-               street: TR[UU.axis][UU.line],
-               block: 100 * (UU.segment + 1)
-             }
-           }
-           case "junction": {
-             const DU = pR(UU.column * mq, UU.row * mq, pq, pq),
-               VU = [qU[UU.row], RU[UU.column]],
-               kU = "street" === (null === yU || void 0 === yU ? void 0 : yU.kind) ? yU.street : "junction" === (null === yU || void 0 === yU ? void 0 : yU.kind) ? yU.along : null,
- ... (139 more removed lines; see GitHub link above)
+           case "watch": {
+             gU || 1 !== uU || (this.baseFps[this.baseNext] = UU, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const pU = !aU && this.keptAfterDip(this.step) && UU >= this.keptFps[this.step] * LU.recoverGain;
+             return void this.watch(UU, uU, PU(FU, pU, !1), aU, gU, tU)
+           }
+           case "down": {
+             if (pU.judged += uU, pU.fpsSum += UU * uU, pU.minFps = Math.min(pU.minFps, UU), gU || (pU.clean += uU, pU.cleanFpsSum += UU * uU, pU.cleanMinFps = Math.min(pU.cleanMinFps, UU)), pU.judged < xU.judgeWindows) return;
+             const FU = pU.clean > 0 ? pU.cleanFpsSum / pU.clean : pU.fpsSum / pU.judged;
+             if (FU >= pU.fromFps * xU.keepGain) {
+               const UU = pU.clean > 0 ? pU.cleanMinFps : pU.minFps;
+               this.keepDown(pU.from, pU.fromFps, FU, Math.min(UU, pU.fromFps * xU.keepGain), tU)
+             } else this.noGainFrom(pU, FU, tU);
+             return
+           }
+           case "up": {
+             const uU = this.keptAfterDip(pU.from),
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4852-L4894` → after: `L210-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L210-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L210-L274) · [Before (L4852-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L4852-L4894)

```diff
-           this.schedule(oU ? 0 : 500)
-         };
-         const {
-           origin: qU,
-           size: RU,
-           Oo: DU,
-           Jo: VU
-         } = oU.area;
-         this.columns = RU / YR, this.lowestLayer = DU / YR, this.layers = (VU - DU) / YR, this.plots = new Set(yU.map((UU => {
-           let {
-             chunkX: oU,
-             chunkZ: yU
-           } = UU;
-           return yU * this.columns + oU
-         }))), this.heights = new Int32Array(RU * RU).fill(OR.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8 … [truncated]
-           let [oU] = UU;
- ... (27 more removed lines; see GitHub link above)
+             return
+           }
+         }
+       }
+       watch(UU, uU, FU, tU, aU, gU) {
+         const pU = this.climbed;
+         null !== pU && !tU && !aU && ++pU.heldWindows >= LU.heldWindows && (this.climbed = null, this.record(gU, UU, "ld"), this.hooks.ld(this.step)), tU ? (this.dropRun += uU, this.dropRunFpsSum += UU * uU, this.dropRunMasked ||= aU, aU || (this.dropRunClean += uU, this.dropRunC … [truncated]
+         const nU = null !== this.climbed ? LU : xU;
+         if (this.dropRun >= (this.dropRunMasked ? nU.maskedWindows : nU.dropWindows)) {
+           const uU = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             FU = this.dropRunClean >= xU.dropWindows && uU < this.noGainFps[this.step] * eU.heavierShare;
+           this.resetDropRun();
+           const tU = this.climbed;
+           return void(null !== tU ? (this.failUp(this.step, tU.from, UU, gU), this.climbed = tU.below) : this.step < this.lowest && (FU || this.waitOver(gU)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+ ... (49 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5281-L5283` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L277-L279) · [Before (L5281-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5281-L5283)

```diff
-           tile: oU,
-           x: yU,
-           z: qU
+           from: gU,
+           fromFps: pU,
+           early: nU
```

#### 14. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5285-L5691` → after: `L281-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L281-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L281-L324) · [Before (L5285-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5285-L5691)

```diff
-         return "residential" === oU.kind ? [{
-           name: oU.name,
-           x: yU,
-           z: qU
-         }] : []
-       })),
-       WR = [...TR.eastWest, ...TR.northSouth],
-       cR = {
-         "--greenville-sewers-fog": 32 / (2 * Cq) * 100 + "%"
-       },
-       iR = {
-         "--greenville-map-tile": 2 / gR * 100 + "cqw"
-       };
- 
-     function fR(UU, oU) {
-       return {
- ... (391 more removed lines; see GitHub link above)
+         const NU = 0 === gU ? null !== (tU = null === (aU = this.noGain) || void 0 === aU ? void 0 : aU.backoffMs) && void 0 !== tU ? tU : 0 : this.downBackoffMs[gU],
+           dU = 0 === NU ? SU : nU ? NU : Math.min(2 * NU, ZU),
+           AU = Math.max(pU, uU);
+         this.downBackoffMs[gU] = dU, this.downUntilMs[gU] = FU + dU, this.noGainFps[gU] = AU, 0 === gU && (this.noGain = {
+           untilMs: FU + dU,
+           backoffMs: dU,
+           fps: AU
+         }, this.hooks.noGain(this.noGain)), this.watchAt(gU), this.setStep(gU, uU, FU, "no_gain")
+       }
+       spoilTrial(UU, uU, FU) {
+         UU.probe && (this.probeUntilMs[this.step] = FU + LU.failWaitsMs[0]), this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "spoiled")
+       }
+       failTrialOf(UU, uU, FU) {
+         if (!UU.probe) return void this.failUp(this.step, UU.from, uU, FU);
+         const tU = LU.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = FU + tU[Math.min(++this.probeFailures[this.step], tU.length) - 1], this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "up_failed")
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5693-L5774` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L326) · [Before (L5693-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5693-L5774)

```diff
-       }) : null
-     }
- 
-     function CD(UU) {
-       let {
-         mood: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), qU = function(UU) {
-         const [, oU] = (0, RU.useState)(0);
-         return (0, RU.useEffect)((() => {
-           const yU = UU - performance.now();
-           if (yU <= 0) return;
-           const qU = window.setTimeout((() => {
-             oU((UU => UU + 1))
- ... (66 more removed lines; see GitHub link above)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5777-L5785` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L337-L338) · [Before (L5777-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5777-L5785)

```diff
-     function wD(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(Rq, null);
-       const yU = oU.getPlace();
-       return "hudHome" !== (null === yU || void 0 === yU ? void 0 : yU.kind) || null === yU.runStartedAt ? null : (0, eU.jsx)(KD, {
-         startedAt: yU.runStartedAt
-       })
+     function fU() {
+       return (0, NU.R)(aU.d.get("clientEscMenuOptions").pixelScale) * (0, NU.K)()
```

#### 17. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5788-L5800` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L341-L342) · [Before (L5788-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5788-L5800)

```diff
-     function KD(UU) {
-       let {
-         startedAt: oU
-       } = UU;
-       const yU = Math.max(0, Math.floor(-(0, Bq.i)(oU)));
-       return (0, eU.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, eU.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(yU / 60), ":", String(yU % 60).padStart(2, "0")]
-         })
-       })
+     function lU() {
+       return (0, NU.z)(fU())
```

#### 18. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5802-L5841` → after: `L344-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L344-L355) · [Before (L5802-L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5802-L5841)

```diff
-     const FD = "greenvilleSmugglerView",
-       eD = {
-         open: !1,
-         deals: [],
-         soldOutSlots: [],
-         selected: 0,
-         rotatesAtMs: 0,
-         statusKey: null,
-         boughtSlot: null
-       };
-     class lD extends no {
-       constructor(UU, oU, yU, qU) {
-         super(eD, UU, oU), this.onBought = qU, this.purchases = void 0, this.day = 0, this.select = UU => {
-           this.set({
-             ...this.getView(),
-             selected: UU
- ... (24 more removed lines; see GitHub link above)
+     let OU = null;
+ 
+     function TU() {
+       if (null === OU) {
+         const UU = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: uU,
+             weakKeepShare: FU
+           } = dU.e.probe;
+         if (null === UU) OU = {
+           share: (0, AU.e)() ? FU : 0,
+           byUrl: !1
```

#### 19. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5843-L5846` → after: `L357-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L357-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L357-L364) · [Before (L5843-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5843-L5846)

```diff
-         null === DU ? this.show(nU) : this.set(nU), null !== kU && this.onBought()
-       }
-       dropPresses() {
-         this.purchases.clear()
+         else {
+           const tU = Number(UU),
+             aU = 1 === tU ? (0, rU.e)() ? FU : uU : tU > .5 && tU < 1 ? tU : 0;
+           0 !== tU && 0 === aU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), OU = {
+             share: aU,
+             byUrl: aU > 0
+           }
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5856-L5867` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L369-L370) · [Before (L5856-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5856-L5867)

```diff
-     function aD(UU) {
-       let {
-         deal: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), [qU, RU] = oU;
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: [(0, eU.jsx)(eo, {
-           item: qU
-         }), RU > 1 && ` ${yU("greenvilleGame:smugglerAmount",{amount:RU})}`]
-       })
+     function HU() {
+       return TU().share
```

#### 21. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5870-L5871` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L373-L374) · [Before (L5870-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5870-L5871)

```diff
-     function OD(UU, oU) {
-       return UU.boughtSlot === oU ? "bought" : UU.soldOutSlots.includes(oU) ? "soldOut" : "forSale"
+     function mU() {
+       return TU().byUrl ? MU : BU
```

#### 22. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5874-L5889` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L377-L379) · [Before (L5874-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5874-L5889)

```diff
-     function JD(UU) {
-       let {
-         state: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: ["bought" === oU && (0, eU.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: yU("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === oU && (0, eU.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: yU("greenvilleGame:smugglerSoldOut")
-         })]
-       })
+     function wU() {
+       const UU = oU.g.getItem(mU());
+       return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
```

#### 23. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5898-L5941` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L383-L387) · [Before (L5898-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5898-L5941)

```diff
-       let {
-         view: oU,
-         gold: yU,
-         controller: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, GU.J)(), DU = oU.selected, VU = oU.deals[DU], [kU, , MU] = VU, ZU = OD(oU, DU), nU = MU > yU;
-       return (0, eU.jsxs)(Go, {
-         icon: (0, eU.jsx)(so, {
-           item: kU
-         }),
-         name: (0, eU.jsx)(aD, {
-           deal: VU
-         }),
-         badges: (0, eU.jsx)(JD, {
- ... (28 more removed lines; see GitHub link above)
+       return {
+         untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L5945-L6003` → after: `L391-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L391-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L391-L404) · [Before (L5945-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L5945-L6003)

```diff
-       var oU;
-       let {
-         controller: yU
-       } = UU;
-       const qU = (0, KU.l)(FD, yU.getView()),
-         RU = fU(),
-         {
-           t: DU
-         } = (0, GU.J)(),
-         VU = (0, sD.c)(rD, qU.rotatesAtMs, qU.open);
-       return 0 === qU.deals.length ? null : (0, eU.jsxs)(ro, {
-         open: qU.open,
-         onDismiss: yU.dismiss,
-         title: DU("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
-         headerExtra: (0, eU.jsx)(fo, {
- ... (43 more removed lines; see GitHub link above)
+       return void 0 === UU || "number" !== typeof UU.fps ? null : {
+         untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
+     }
+     let DU = null;
+ 
+     function Uu() {
+       if (null === DU) {
+         const UU = new URLSearchParams(window.location.search).get("msaa");
+         DU = aU.d.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && !(0, nU.g)("antiAliasing") && (0, rU.e)())
+       }
+       return DU
```

#### 25. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6021` → after: `L408-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L408-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L408-L414) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6021)

```diff
-       return UU ? `${UU.number}|${UU.street.name}` : ""
+       const uU = "number" === typeof UU ? Date.now() - UU : -1;
+       return uU >= 0 && uU < XU
+     }
+     let Fu = null;
+ 
+     function tu() {
+       return Fu ??= (0, gU.getDeviceDefaultPixelScale)(), au(Fu)
```

#### 26. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6025-L6078` → after: `L418-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L418-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L418-L425) · [Before (L6025-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6025-L6078)

```diff
-       let {
-         address: oU,
-         large: yU,
-         rootRef: qU
-       } = UU;
-       const DU = function(UU) {
-           switch (UU.kind) {
-             case "junction":
-               return [{
-                 street: UU.along,
-                 number: null
-               }, {
-                 street: UU.cross,
-                 number: null
-               }];
-             case "plot":
- ... (38 more removed lines; see GitHub link above)
+       const uU = aU.d.get("clientEscMenuOptions");
+       return uU.pixelSmoothing && !(0, nU.g)("pixelScale") && uU.pixelScale === UU
+     }
+     let gu = null,
+       pu = 0;
+ 
+     function nu() {
+       if (null === gu || pu !== fU()) {
```

#### 27. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6080-L6107` → after: `L427-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L427-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L427-L435) · [Before (L6080-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6080-L6107)

```diff
-         const oU = qU.current,
-           RU = TU.current;
-         TU.current = {
-           large: yU,
-           top: oU.offsetTop,
-           height: oU.offsetHeight
-         }, RU.large === yU || 0 === RU.height || 0 === oU.offsetHeight || (0, nU.d)() || (null === (UU = PU.current) || void 0 === UU || UU.cancel(), PU.current = oU.animate([{
-           transform: `translateY(${RU.top-oU.offsetTop}px) scale(${RU.height/oU.offsetHeight})`
-         }, {
-           transform: "none"
-         }], {
-           duration: 260,
-           easing: "ease-out"
-         }))
-       }), [yU, VU, bD(DU[0]), bD(DU[1])]), (0, RU.useEffect)((() => {
-         const UU = qU.current,
- ... (12 more removed lines; see GitHub link above)
+         pu = fU();
+         const uU = Number(null !== (UU = new URLSearchParams(window.location.search).get(RU)) && void 0 !== UU ? UU : ""),
+           FU = lU();
+         if (uU > 0 && uU <= 1) gu = (0, NU.H)(FU, FU[0] / uU);
+         else {
+           const UU = wU(),
+             uU = Nu(FU, fU()),
+             tU = !(0, rU.l)() && uu(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === fU() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
+           gu = "number" === typeof tU ? Math.min(uU, (0, NU.H)(FU, tU)) : uU
```

#### 28. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6109-L6132` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L437-L438) · [Before (L6109-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6109-L6132)

```diff
-       }), [qU]);
-       const [mU, CU] = DU;
-       return (0, eU.jsxs)("div", {
-         ref: qU,
-         className: pU()("GreenvilleNavSign", {
-           Large: yU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "GreenvilleNavBlade",
-           children: [null !== VU && (0, eU.jsx)("span", {
-             className: "GreenvilleNavHeader",
-             children: VU
-           }), (0, eU.jsx)(ND, {
-             blade: mU,
-             textRef: kU
-           })]
- ... (8 more removed lines; see GitHub link above)
+       }
+       return gu
```

#### 29. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6135-L6153` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L441-L442) · [Before (L6135-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6135-L6153)

```diff
-     function ND(UU) {
-       let {
-         blade: oU,
-         textRef: yU
-       } = UU;
-       return (0, eU.jsxs)("span", {
-         ref: yU,
-         className: "GreenvilleNavBladeText",
-         children: [null !== oU.number && (0, eU.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: oU.number
-         }), (0, eU.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [oU.street.shortName, " ", (0, eU.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: oU.street.suffix
- ... (3 more removed lines; see GitHub link above)
+     function Nu(UU, uU) {
+       return (0, NU.H)(UU, (0, NU.I)(uU))
```

#### 30. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6179-L6285` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L445-L447) · [Before (L6179-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6179-L6285)

```diff
-     function LD(UU) {
-       var oU;
-       let {
-         controller: yU,
-         nav: qU
-       } = UU;
-       (0, KU.l)(Rq, null), (0, KU.l)(xR, null);
-       const {
-         t: DU
-       } = (0, GU.J)(), VU = (0, wU.b)(), kU = (0, RU.useRef)(null), MU = (0, RU.useRef)(null), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(null), hU = (0, RU.useRef)(null), PU = (0, RU.useRef)(null), pU = (0, Wo.i)("hiddenPlayerNames"), mU = yU.getPlace(), CU = qU.getAddress() … [truncated]
-         if (qU) return {
-           key: "sewers",
-           name: UU("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (oU.kind) {
- ... (91 more removed lines; see GitHub link above)
+     function du(UU, uU, FU) {
+       const tU = UU.length - 1;
+       return !(0, gU.isMobile)() || HU() > 0 && ((0, rU.e)() || (0, AU.e)()) ? tU : Math.min(tU, Math.max(FU, Nu(UU, uU) + dU.e.pixels.mobileRungsBelowStart))
```

#### 31. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6288-L6313` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L450-L456) · [Before (L6288-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6288-L6313)

```diff
-     function ID(UU) {
-       let {
-         title: oU,
-         tagRef: yU,
-         job: qU,
-         home: RU,
-         sewers: DU
-       } = UU;
-       return (0, eU.jsxs)("div", {
-         ref: yU,
-         className: pU()("GreenvillePlaceTag", {
-           Sewers: DU
-         }),
-         role: "status",
-         children: [null !== oU.eyebrow && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
- ... (10 more removed lines; see GitHub link above)
+     function Au(UU, uU) {
+       var FU;
+       const tU = uU.indexOf(null !== (FU = UU.failedUpN) && void 0 !== FU ? FU : -1);
+       return tU >= 0 && uu(UU.failedUpAt) ? {
+         step: tU,
+         untilMs: performance.now() + dU.e.stepUp.failWaitsMs[0]
+       } : null
```

#### 32. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6316-L6362` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L463-L464) · [Before (L6316-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6316-L6362)

```diff
-     function BD(UU) {
-       let {
-         job: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)(), {
-         level: qU,
-         expInto: RU,
-         expNeeded: DU
-       } = oU, VU = 0 === DU;
-       return (0, eU.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, eU.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
- ... (31 more removed lines; see GitHub link above)
+     function Lu() {
+       for (const UU of xu) UU()
```

#### 33. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6365-L6410` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L467-L468) · [Before (L6365-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6365-L6410)

```diff
-     function jD(UU) {
-       let {
-         status: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       switch (oU.kind) {
-         case "hudTier":
-           return (0, eU.jsxs)("span", {
-             className: pU()("GreenvillePlaceChip", {
-               Locked: oU.locked
-             }),
-             children: [oU.locked && (0, eU.jsx)(po.c, {
-               name: "lock"
-             }), yU(`greenvilleGame:${oU.tierKey}`)]
- ... (30 more removed lines; see GitHub link above)
+     function eu() {
+       return Wu ? null : (Eu(), null === ou ? (null !== Fu || null !== (0, gU.peekGpuVendor)() ? tu() : au(1)) ? nu() : null : tu() ? ou.currentStep() : null)
```

#### 34. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6413-L6434` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L471-L476) · [Before (L6413-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6413-L6434)

```diff
-     function SD(UU) {
-       let {
-         home: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, GU.J)();
-       return oU.pvp || oU.parkour || !oU.visitorsAllowed ? (0, eU.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [oU.pvp && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: yU("greenvilleGame:houseChipPvp")
-         }), oU.parkour && (0, eU.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: yU("greenvilleGame:houseChipParkour")
-         }), !oU.visitorsAllowed && (0, eU.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function bu() {
+       const UU = eu();
+       if (null === UU) return null;
+       const uU = lU(),
+         FU = uU[Math.min(UU, uU.length - 1)];
+       return FU === qu() ? null : FU
```

#### 35. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6446-L6447` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L479-L480) · [Before (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6446-L6447)

```diff
-     function cD(UU) {
-       return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
+     function qu() {
+       return (0, NU.D)(aU.d.get("clientEscMenuOptions").pixelScale, (0, NU.K)())
```

#### 36. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6449-L6634` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L482-L484) · [Before (L6449-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6449-L6634)

```diff
-     class iD {
-       constructor(UU, oU, yU, qU, RU) {
-         this.markers = UU, this.MT = oU, this.send = yU, this.celebrate = qU, this.nav = RU, this.view = WD, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: null
-           })
-         }, this.goTo = UU => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: UU
-           })
-         }, this.skip = UU => {
-           this.press({
-             tutorialAction: "skip",
-             tutorialOwner: UU
- ... (170 more removed lines; see GitHub link above)
+ 
+     function Cu() {
+       return null !== ou && null !== bu()
```

#### 37. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6638` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L487-L491) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6638)

```diff
-     function UV() {}
+     function vu() {
+       if (null === ou) return !1;
+       const UU = bu();
+       return null !== UU && UU > qu()
+     }
```

#### 38. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6640-L6662` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L493-L494) · [Before (L6640-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6640-L6662)

```diff
-     function oV(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(dD, null);
-       const yU = oU.getView().picker;
-       return (0, eU.jsx)(Fo.e, {
-         show: null !== yU,
-         forcePointerUnlock: null !== yU,
-         close: UV,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (7 more removed lines; see GitHub link above)
+     function iu() {
+       Lu()
```

#### 39. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6666-L6718` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L498-L500) · [Before (L6666-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6666-L6718)

```diff
-       let {
-         picker: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": fD,
-         children: [(0, eU.jsx)("h2", {
-           id: fD,
-           className: "GreenvilleHousePickerTitle",
-           children: qU("greenvilleGame:tutPickerTitle")
- ... (37 more removed lines; see GitHub link above)
+       return xu.add(UU), () => {
+         xu.delete(UU)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6729-L6745` → after: `L503-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L503-L516) · [Before (L6729-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6729-L6745)

```diff
-     function DV(UU) {
-       let {
-         controller: oU,
-         hud: yU
-       } = UU;
-       (0, KU.l)(dD, null);
-       const qU = oU.getView().card;
-       return (0, eU.jsxs)(eU.Fragment, {
-         children: ["step" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(VV, {
-           card: qU,
-           controller: oU,
-           hud: yU
-         }), "jobs" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(kV, {
-           card: qU,
-           controller: oU
-         })]
- ... (1 more removed lines; see GitHub link above)
+     function Gu(UU, uU, FU) {
+       var aU;
+       if (null !== ou || Wu || (0, rU.l)()) return;
+       const gU = (0, QU.e)(UU, uU, FU);
+       null !== gU && ((0, rU.o)(gU.vendor), "" !== gU.renderer && (0, tU.m)(gU.vendor, gU.renderer)), Ku = `${UU}:${(null===gU||void 0===gU?void 0:gU.renderer)||(null===gU||void 0===gU?void 0:gU.vendor)||""}`, (null === (aU = wU()) || void 0 === aU ? void 0 : aU.gpu) !== Ku && (o … [truncated]
+         gpu: Ku
+       }), gu = null), hu(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var UU;
+           null === (UU = ou) || void 0 === UU || UU.hidden()
+         } catch (uU) {
+           Qu(), console.error("The quality steps stopped", uU)
+         }
+       }))
```

#### 41. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6748-L6786` → after: `L520-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L520-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L520-L561) · [Before (L6748-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6748-L6786)

```diff
-     function VV(UU) {
-       let {
-         card: oU,
-         controller: yU,
-         hud: qU
-       } = UU;
-       const {
-         t: RU
-       } = (0, GU.J)(), {
-         isTouchScreen: DU
-       } = (0, OU.q)(["isTouchScreen"]);
-       (0, KU.l)(Rq, null);
-       const VU = qU.getPlace(),
-         kU = "hudJob" === (null === VU || void 0 === VU ? void 0 : VU.kind) && "quarry" === VU.place,
-         MU = RU(`greenvilleGame:${oU.lineKey}${oU.byDevice&&DU?"Touch":""}`, {
-           count: (0, XU.g)(oU.count),
- ... (23 more removed lines; see GitHub link above)
+     function hu() {
+       var UU;
+       const uU = null !== (UU = wU()) && void 0 !== UU ? UU : {
+           gpu: Ku
+         },
+         FU = lU();
+       Pu = fU();
+       const tU = nu();
+       ou = new jU({
+           changed: Lu,
+           oo: () => {
+             yu({
+               heldN: void 0
+             })
+           },
+           ld: UU => {
+ ... (26 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6788-L6795` → after: `L563-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L563-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L563-L587) · [Before (L6788-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6788-L6795)

```diff
-         compactAction: nU,
-         children: [ZU && (0, eU.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, eU.jsx)("span", {
-             style: {
-               width: `${Math.min(100,100*oU.count/oU.goal)}%`
-             }
+         function(UU) {
+           const uU = {
+             get step() {
+               return UU.currentStep()
+             },
+             get n() {
+               var UU;
+               return null !== (UU = bu()) && void 0 !== UU ? UU : qu()
+             },
+             get scale() {
+               var UU;
+               return lU()[0] / (null !== (UU = bu()) && void 0 !== UU ? UU : qu())
+             },
+             get msaaOff() {
+               return Uu()
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6797-L6804` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L589) · [Before (L6797-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6797-L6804)

```diff
-         }), (nU || oU.skippable) && (0, eU.jsxs)("div", {
-           className: "GreenvilleTutorialCardActions",
-           children: [nU, oU.skippable && (0, eU.jsx)(MV, {
-             owner: oU.owner,
-             controller: yU
-           })]
-         })]
-       })
+         }(ou), Lu()
```

#### 44. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6807-L6850` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L592-L593) · [Before (L6807-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6807-L6850)

```diff
-     function kV(UU) {
-       let {
-         card: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsxs)(ZV, {
-         heading: (0, eU.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: qU("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, eU.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: oU.places.map((UU => (0, eU.jsxs)("li", {
- ... (28 more removed lines; see GitHub link above)
+     function Eu() {
+       null !== ou && fU() !== Pu && (gu = null, hu())
```

#### 45. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6854-L6867` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L597-L600) · [Before (L6854-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6854-L6867)

```diff
-       let {
-         owner: oU,
-         controller: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, GU.J)();
-       return (0, eU.jsx)(mo.g, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           yU.skip(oU)
-         },
-         children: qU("guide" === oU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       oU.g.setItem(mU(), {
+         ...wU(),
+         ...UU,
+         gpu: Ku
```

#### 46. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6871-L6900` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L608-L609) · [Before (L6871-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6871-L6900)

```diff
-     function ZV(UU) {
-       let {
-         heading: oU,
-         compactAction: yU,
-         children: qU
-       } = UU;
-       const DU = (0, qV.d)(),
-         [VU, kU] = (0, RU.useState)(!1),
-         MU = DU && !VU;
-       return (0, eU.jsxs)("div", {
-         className: pU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: MU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [DU && (0, eU.jsxs)("button", {
- ... (14 more removed lines; see GitHub link above)
+     function Zu() {
+       cu++
```

#### 47. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6903-L6934` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L612-L614) · [Before (L6903-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6903-L6934)

```diff
-     function nV(UU) {
-       let {
-         controller: oU
-       } = UU;
-       (0, KU.l)(dD, null), (0, KU.l)(NR, null);
-       const {
-         isTouchScreen: yU
-       } = (0, OU.q)(["isTouchScreen"]), {
-         t: qU
-       } = (0, GU.J)(), RU = oU.getTarget(), DU = oU.getShownHome();
-       return null === RU && null === DU ? null : (0, eU.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== RU && (0, eU.jsx)(UR, {
-           bind: oU.markers.bindMarker(uD),
-           house: !0,
-           label: qU(RU.labelKey),
- ... (16 more removed lines; see GitHub link above)
+     function ju(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       Eu(), null !== ou && (UU - Ju >= 1e3 && (Su = cu - zu > dU.e.sceneChange.meshesPerSecond, zu = cu, Ju = UU), kU.d.isHeld() || IU.c.isHeld() ? ou.paused(UU) : ou.frame(UU, uU, FU && !document.hidden && tu(), Su || tU > 0 || (0, pU.n)()))
```

#### 48. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6936-L7032` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L616-L620) · [Before (L6936-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L6936-L7032)

```diff
-     const TV = function(UU, oU, yU, qU) {
-       let nU, {
-         localPlayerId: PU
-       } = qU;
-       const pU = new Hq((UU => {
-           DU.m.MT(Aq, UU)
-         })),
-         mU = new hU((UU => {
-           DU.m.MT(TU, UU)
-         }), pU.holdFor),
-         CU = {
-           onGain: () => {
-             nU.playSound(PU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (UU, oU) => {
-             nU.playSound(PU, "pickUp", .3, 1 + .5 * UU / Math.max(1, oU - 1))
- ... (81 more removed lines; see GitHub link above)
+ 
+     function Qu() {
+       if (!Wu) {
+         Wu = !0, null !== ou && (ou = null, yu({
+           noGain: void 0
```

#### 49. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7034-L7119` → after: `L622-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L622-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L622-L625) · [Before (L7034-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L7034-L7119)

```diff
-       wU.push(FU, eU, lU, YU, QU, AU, OU);
-       let HU = null,
-         bU = null,
-         xU = null;
-       return {
-         onCreate: UU => {
-           nU = UU, aU.start(UU), JU = new qR(sU), GU = new iD(new ZU.b(yR, "greenvilleGame:marketDistance"), (UU => {
-             DU.m.MT(dD, UU)
-           }), (oU => {
-             UU.sendMessageToServer("greenvilleTutorialAction", oU)
-           }), pU.celebrate, aU), HU = (0, MU.T)((0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(jU, {
-             controller: mU
-           }), (0, RU.createElement)(zq, {
-             controller: pU
-           }), (0, RU.createElement)(iq, {
-             market: sU,
- ... (70 more removed lines; see GitHub link above)
+         try {
+           Lu()
+         } catch (UU) {
+           console.error("The quality steps' resize to the player's n failed", UU)
```

#### 50. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7123-L7126` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L629-L632) · [Before (L7123-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L7123-L7126)

```diff
-   },
-   42564: (UU, oU, yU) => {
-     function qU(UU) {
-       return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
+ 
+     function ru() {
+       var UU;
+       null === (UU = ou) || void 0 === UU || UU.resized(performance.now())
```

#### 51. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7132` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L635) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L7132)

```diff
-   42575: (UU, oU, yU) => {
+   36657: (UU, uU, FU) => {
```

#### 52. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7134-L7135` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L637) · [Before (L7134-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L7134-L7135)

```diff
-       d: () => kU,
-       f: () => VU
+       e: () => gU
```

#### 53. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L7137-L7170` → after: `L639-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L639-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/241.js#L639-L664) · [Before (L7137-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/241.js#L7137-L7170)

```diff
-     var qU = yU(11120);
-     const RU = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       DU = [150, 150, 150],
-       VU = -2147483648;
-     class kU {
-       constructor(UU) {
-         this.averages = UU, this.byId = new Map
-       }
-       get(UU) {
-         var oU, yU, VU, kU, MU;
-         const ZU = this.byId.get(UU);
-         if (void 0 !== ZU) return ZU;
-         const nU = null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : "",
- ... (18 more removed lines; see GitHub link above)
+     var tU = FU(101),
+       aU = FU(139);
+ 
+     function gU(UU, uU, FU) {
+       if ("webgpu" === UU) return FU ? ((0, tU.seedGpuVendor)(FU), {
+         vendor: FU,
+         renderer: ""
+       }) : null;
+       try {
+         const FU = function(UU, uU) {
+           if ("transferControlToOffscreen" in uU) return "webgl" === UU ? uU.getContext("webgl2") : uU.getContext("webgl");
+           return uU.getContext("webgl2")
+         }(UU, uU);
+         "webgl" === UU && FU && (0, aU.y)(FU);
+         const gU = null === FU || void 0 === FU ? void 0 : FU.getExtension("WEBGL_debug_renderer_info");
+         if (FU && gU) {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [242, 270];
+ export const ids = [242];
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   38654: (UU, oU, yU) => {
+   36762: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L6-L10` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L6-L29) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L6-L10)

```diff
-       capturePreviewPicture: () => SU,
-       holdPreviewsLow: () => VU.g,
-       openLiveFigure: () => jU,
-       pageRenderBackend: () => zU.D,
-       rasterNametag: () => EU
+       MAX_BLOCK_ID: () => tU,
+       armourReductionOf: () => XU,
+       clipSizeOf: () => MU,
+       creativeAltNames: () => pu,
+       creativeCategoryOf: () => VU,
+       creativeItemCategories: () => nU,
+       creativeItemCategoryIcons: () => NU,
+       creativeItemIds: () => YU,
+       descriptionOf: () => IU,
+       displayNameOf: () => rU,
+       dropsNothing: () => lU,
+       enchantmentPerksOf: () => mU,
+       gunTypeOf: () => fU,
+       harvestsNullLevelOf: () => OU,
+       isDevOnlyItem: () => Fu,
+       itemIsDisabled: () => au,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L12-L73` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L31-L35) · [Before (L12-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L12-L73)

```diff
-     var qU = yU(1493),
-       RU = yU(3990),
-       DU = yU(36501),
-       VU = yU(38659),
-       kU = yU(38664),
-       MU = yU(4317),
-       ZU = yU(38666),
-       nU = yU(38671),
-       TU = yU(38765),
-       hU = yU(5333);
-     var PU = yU(5358);
-     var pU = yU(5342);
-     const mU = new(yU(38802).d)(new URL(yU.p + yU.u(43), yU.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
- ... (46 more removed lines; see GitHub link above)
+     const tU = 8629,
+       aU = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       gU = "S-$SW$$R&$bK2$)$'$)$4$)$X*$I6$-$%$%$PH1$EI1$%%%$]5$b7$aL4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$^C1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$cZ3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       pU = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       nU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L75-L78` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L37-L47) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L75-L78)

```diff
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+         worldTools: "Code Block"
```

#### 6. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L80-L88` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L49-L51) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L80-L88)

```diff
- 
-     function AU(UU, oU) {
-       try {
-         performance.measure(UU, {
-           start: oU,
-           end: performance.now()
-         })
-       } catch {}
-     }
+     var dU = FU(5294),
+       AU = FU(5300);
+     const oU = Object.freeze([]);
```

#### 7. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L91-L95` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L54-L57) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L91-L95)

```diff
-       const oU = Math.min(UU.width, Math.round(UU.height * hU.e));
-       return {
-         canvas: UU,
-         x: Math.round((UU.width - oU) / 2),
-         width: oU
+       let uU = null;
+       return FU => {
+         var tU;
+         return uU ??= (0, AU.z)(UU, 10201), null !== (tU = uU[FU]) && void 0 !== tU ? tU : 0
```

#### 8. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L99-L196` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L61-L68) · [Before (L99-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L99-L196)

```diff
-     function bU(UU, oU, yU, qU) {
-       return new Promise((RU => {
-         let DU = !1;
-         const kU = qU => {
-           (0, VU.c)((() => {
-             if (!oU() || !UU.isConnected) return void RU();
-             const VU = HU(UU),
-               MU = xU(VU);
-             if (null === MU) return void RU();
-             const ZU = yU.wanted(MU.height);
-             if ("take" !== ZU) return "TT" === ZU && yU.TT(), void RU();
-             const nU = (0, pU.p)(),
-               TU = () => {
-                 qU > 1 && oU() ? kU(qU - 1) : RU()
-               },
-               hU = UU => {
- ... (82 more removed lines; see GitHub link above)
+     function KU(UU, uU, FU) {
+       const tU = WU(UU);
+       let aU = null,
+         gU = [];
+       return UU => {
+         const pU = tU(UU);
+         if (0 !== pU) return null === aU && (aU = uU.split(AU.s), gU = new Array(aU.length)), gU[pU - 1] ??= FU(aU[pU - 1])
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L200-L209` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L72) · [Before (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L200-L209)

```diff
-       let {
-         canvas: oU,
-         width: yU
-       } = UU;
-       if (0 === yU || 0 === oU.height) return null;
-       const qU = Math.min(1, YU / oU.height);
-       return {
-         width: Math.max(1, Math.round(yU * qU)),
-         height: Math.max(1, Math.round(oU.height * qU))
-       }
+       return UU
```

#### 10. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L213-L228` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L76) · [Before (L213-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L213-L228)

```diff
-       const oU = xU(UU);
-       if (null === oU) return null;
-       const {
-         canvas: yU,
-         x: qU,
-         width: RU
-       } = UU, DU = document.createElement("canvas");
-       DU.width = oU.width, DU.height = oU.height;
-       const VU = DU.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return VU ? (VU.drawImage(yU, qU, 0, RU, yU.height, 0, 0, DU.width, DU.height), function(UU) {
-         for (let oU = 3; oU < UU.length; oU += 4)
-           if (0 !== UU[oU]) return !0;
-         return !1
-       }(VU.getImageData(0, 0, DU.width, DU.height).data) ? DU.toDataURL("image/webp", .85) : null) : null
+       return UU === AU.h ? null : (0, AU.C)(UU)
```

#### 11. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L230-L240` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L78-L82) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L230-L240)

```diff
-     var zU = yU(38811);
-     const vU = 16,
-       tU = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: VU.v
-       },
-       gU = 30,
-       LU = 1e4,
-       IU = kU.c * hU.e / hU.d,
-       BU = 40;
+     const eU = KU("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       bU = KU("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,S%#%$+##$#4+#+##$ … [truncated]
+       qU = new Map,
+       CU = new Map;
+     let vU = -1;
```

#### 12. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L242-L389` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L84-L101) · [Before (L242-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L242-L389)

```diff
-     function jU(UU, oU, yU, ZU) {
-       let nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
-         dx: 0,
-         dy: 0
-       });
-       const TU = DU.f.openCharacter(UU, "player");
-       let hU = !1,
-         pU = !1,
-         mU = null;
-       const CU = {
-         alpha: DU.b.player.yaw,
-         beta: DU.b.player.pitch
-       };
-       let wU = CU,
-         KU = null;
-       const FU = () => {
- ... (132 more removed lines; see GitHub link above)
+     function iU(UU, uU, FU) {
+       vU !== (0, dU.i)() && (vU = (0, dU.i)(), qU.clear(), CU.clear());
+       let tU = UU.get(uU);
+       return void 0 === tU && (tU = FU(), void 0 !== tU && UU.set(uU, tU)), tU
+     }
+     const sU = KU("_$XP+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       GU = KU("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       PU = KU(".__+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       hU = KU("&WQ+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       EU = KU(">__+#%#)$)%9$", "none|sniper", xU),
+       yU = KU("*__+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", xU),
+       cU = WU("]%SX+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       zU = WU("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       JU = KU("$KQ+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (UU => "" === UU ? null : Number(UU))),
+       SU = KU("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       ZU = KU(",XP+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L391-L400` → after: `L103-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L103-L107) · [Before (L391-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L391-L400)

```diff
-     function SU(UU, oU) {
-       return new Promise((yU => {
-         const qU = RU => {
-           (0, VU.c)((() => {
-             if (!oU()) return void yU(null);
-             const DU = UU.isConnected ? NU(HU(UU)) : null;
-             null !== DU || RU <= 1 || !UU.isConnected ? yU(DU) : qU(RU - 1)
-           }))
-         };
-         qU(gU)
+     function rU(UU) {
+       const uU = eU(UU);
+       return null !== uU ? uU : iU(qU, UU, (() => {
+         const uU = (0, dU.f)(UU);
+         return void 0 === uU ? void 0 : (0, AU.F)(uU)
```

#### 14. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L405-L422` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L111-L116) · [Before (L405-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L405-L422)

```diff
-     function uU(UU, oU) {
-       let {
-         canvas: yU,
-         x: qU,
-         width: RU
-       } = UU;
-       if (0 === RU || 0 === yU.height) return null;
-       if (dU ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === dU) return null;
-       const DU = dU.canvas;
-       DU.height = Math.min(yU.height, oU), DU.width = Math.max(1, Math.round(RU * DU.height / yU.height));
-       const VU = dU;
-       return VU.imageSmoothingQuality = "high", VU.drawImage(yU, qU, 0, RU, yU.height, 0, 0, DU.width, DU.height), {
-         cols: DU.width,
-         rows: DU.height,
- ... (2 more removed lines; see GitHub link above)
+     function IU(UU) {
+       const uU = bU(UU);
+       return null !== uU ? uU : iU(CU, UU, (() => {
+         var uU;
+         return null !== (uU = (0, AU.D)(rU(UU))) && void 0 !== uU ? uU : void 0
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L426-L428` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L120) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L426-L428)

```diff
-       for (let oU = 3; oU < UU.length; oU += 4)
-         if (0 !== UU[oU]) return !0;
-       return !1
+       return sU(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L465-L469` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L124) · [Before (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L465-L469)

```diff
-       var oU;
-       return {
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
-       }
+       return GU(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L491-L630` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L127-L128) · [Before (L491-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L491-L630)

```diff
-     function MU(UU, oU) {
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
-     }
-     class ZU {
-       constructor(UU) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
-       }
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
-       }
-       resize(UU, oU) {
- ... (124 more removed lines; see GitHub link above)
+     function MU(UU) {
+       return PU(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L642-L645` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L131-L132) · [Before (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L642-L645)

```diff
-     function DU(UU, oU, yU) {
-       let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
-       const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
-       return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
+     function XU(UU) {
+       return hU(UU)
```

#### 19. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L667-L672` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L135-L136) · [Before (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L667-L672)

```diff
-     function nU() {
-       0 === DU && (VU = !1, kU = !1), DU++;
-       let UU = !1;
-       return () => {
-         UU || (UU = !0, DU--)
-       }
+     function RU(UU) {
+       return EU(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L676` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L140) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L676)

```diff
-       UU && (kU = !0)
+       return yU(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L679-L680` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L143-L144) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L679-L680)

```diff
-     function hU() {
-       return kU
+     function lU(UU) {
+       return 0 !== zU(UU)
```

#### 22. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L684` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L148) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L684)

```diff
-       VU = UU
+       return JU(UU)
```

#### 23. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L687-L688` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L151-L152) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L687-L688)

```diff
-     function pU() {
-       return DU > 0
+     function TU(UU) {
+       return 0 !== cU(UU)
```

#### 24. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L692` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L156-L159) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L692)

```diff
-       return !(DU > 0 && (VU || UU - MU < 1e3 / qU - RU)) && (MU = UU, !0)
+       const uU = SU(UU);
+       if (void 0 === uU || uU.startsWith(AU.r)) return null === uU || void 0 === uU ? void 0 : uU.slice(AU.r.length);
+       const FU = (0, dU.f)(UU);
+       return void 0 === FU ? void 0 : `${FU}${AU.s}${uU}`
```

#### 25. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L696-L698` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L163-L164) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L696-L698)

```diff
-       return ZU.push(UU), () => {
-         ZU = ZU.filter((oU => oU !== UU))
-       }
+       var uU;
+       return null !== (uU = ZU(UU)) && void 0 !== uU ? uU : oU
```

#### 26. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L702-L708` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L169-L174) · [Before (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L702-L708)

```diff
-       if (0 === ZU.length) return;
-       const UU = ZU;
-       ZU = [];
-       for (const yU of UU) try {
-         yU()
-       } catch (oU) {
-         console.warn("[bloxd-previews] an after-draw callback threw", oU)
+       if (null === wU) {
+         const UU = [],
+           uU = new AU.v(aU);
+         let FU = 0;
+         for (; !uU.done;) FU += (0, AU.G)(uU.next()), UU.push(FU);
+         wU = Object.freeze(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L711-L712` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L178) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L711-L712)

```diff
-   },
-   39029: (UU, oU, yU) => {
+ 
```

#### 28. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L714` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L180) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L714)

```diff
-       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
+       return jU(UU)
```

#### 29. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L729-L753` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L184-L185) · [Before (L729-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L729-L753)

```diff
-       return "download" === UU ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       var FU;
+       return 0 !== ((null !== (FU = QU(UU)) && void 0 !== FU ? FU : 0) & uU)
```

#### 30. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L756-L760` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L188-L189) · [Before (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L756-L760)

```diff
-     function VU(UU, oU) {
-       return {
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
-       }
+     function Uu(UU) {
+       return DU(UU, AU.d.OnlyInSearch)
```

#### 31. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L764-L772` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L193) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L764-L772)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return DU(UU, AU.d.OnlyInCategory)
```

#### 32. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L775-L786` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L196-L197) · [Before (L775-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L775-L786)

```diff
-     function MU(UU, oU) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: UU.code
-         },
-         discordLink: oU,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function Fu(UU) {
+       return DU(UU, AU.d.DevOnly)
```

#### 33. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L789-L798` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L200-L201) · [Before (L789-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L789-L798)

```diff
-     function ZU() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function tu(UU) {
+       return !DU(UU, AU.d.HiddenByDefault) && void 0
```

#### 34. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L801-L812` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L204-L207) · [Before (L801-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L801-L812)

```diff
-     function nU(UU, oU, yU) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: UU.reason
-         },
-         discordLink: null === UU.name,
-         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function au(UU, uU, FU, tU) {
+       var aU;
+       const gU = null !== (aU = QU(UU)) && void 0 !== aU ? aU : 0;
+       return 0 !== (gU & AU.d.DisabledInPublicLobbies) && uU || 0 !== (gU & AU.d.DisabledInProduction) && !0 || !FU || !tU && 0 !== (gU & AU.d.DevOnly)
```

#### 35. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L814-L892` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/242.js#L209-L221) · [Before (L814-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/242.js#L814-L892)

```diff
-   },
-   38802: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU
-     });
-     const qU = {
-       wait: function(UU) {
-         return new Promise((oU => {
-           setTimeout(oU, UU)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class RU {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let gu = null;
+ 
+     function pu() {
+       if (null === gu) {
+         const UU = pU.split(AU.s),
+           uU = new Map,
+           FU = new AU.v(gU);
+         let tU = 0,
+           aU = 0;
+         for (; !FU.done;) {
+           tU += (0, AU.G)(FU.next());
+           const gU = FU.next();
+           uU.set(tU, Object.freeze(UU.slice(aU, aU + gU))), aU += gU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L6` → after: `L4-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L4-L48) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L4-L6)

```diff
-   39230: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       GiftOpening: () => Vo
+   42789: (UU, uU, FU) => {
+     var tU = {
+       "./breach-zero-uncaught.webp": 42797,
+       "./breach-zero.webp": 42806,
+       "./brood-father-uncaught.webp": 42810,
+       "./brood-father.webp": 42814,
+       "./carousel-uncaught.webp": 42818,
+       "./carousel.webp": 42820,
+       "./deadlock-uncaught.webp": 42825,
+       "./deadlock.webp": 42828,
+       "./doom-warlord-uncaught.webp": 42833,
+       "./doom-warlord.webp": 42842,
+       "./frost-revenant-uncaught.webp": 42847,
+       "./frost-revenant.webp": 42855,
+       "./hollow-choir-uncaught.webp": 42863,
+       "./hollow-choir.webp": 42870,
+ ... (29 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L9` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L50) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L8-L9)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L31` → after: `L56-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L56-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L56-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L31)

```diff
-         wrap: oU,
+         owned: uU,
+         total: FU
+       } = UU;
+       return FU <= 1 ? null : (0, gU.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: FU
+         }, ((UU, FU) => (0, gU.jsx)("span", {
+           className: aU()("TierPip", {
+             Filled: FU < uU
+           })
+         }, FU)))
+       })
+     }
+   },
+   42783: (UU, uU, FU) => {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L33-L36)

```diff
-         rootRef: qU,
-         bodyRef: RU,
-         lidRef: VU,
-         seamRef: kU
+         decor: gU,
+         headerExtra: pU,
+         status: nU,
+         statusRefused: NU = !1,
+         children: AU
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L38-L86)

```diff
-       const MU = FU[oU];
-       return (0, KU.jsxs)("div", {
-         className: DU()("GiftBox", `GiftBoxWrap_${oU}`, yU),
-         ref: qU,
-         children: [(0, KU.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, KU.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: RU,
-           children: [(0, KU.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, KU.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [MU && (0, KU.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: MU
- ... (33 more removed lines; see GitHub link above)
+       const oU = `${aU}Title`;
+       return (0, PU.jsx)(WU.c, {
+         show: uU,
+         close: FU,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, PU.jsxs)("section", {
+           className: dU()("ContainmentBoardPanel", aU),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": oU,
+           children: [gU && (0, PU.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: gU
+           }), (0, PU.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: kU
+             className: "BoardBody",
+             children: AU
+           }), void 0 !== nU && (0, PU.jsx)("footer", {
+             className: dU()("BoardStatus", {
+               Refused: NU
+             }),
+             children: nU
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L92)

```diff
-         })]
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L99-L106` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L154-L160) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L99-L106)

```diff
-     function aU(UU, oU) {
-       const [yU] = oU.cosmeticPacks;
-       return void 0 !== yU ? (0, rU.g)(yU) : oU.superDays > 0 ? UU("paymentHistory:superRankDays", {
-         count: oU.superDays
-       }) : oU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
-         count: oU.hyperDays
-       }) : UU("paymentHistory:premiumCurrency", {
-         count: oU.premiumCurrency
+     function cU(UU) {
+       let {
+         itemName: uU
+       } = UU;
+       return (0, PU.jsx)(LU.e, {
+         itemName: uU,
+         amount: 0
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L111-L119` → after: `L165-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L165-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L165-L173) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L111-L119)

```diff
-       var oU, yU;
-       const {
-         t: qU
-       } = (0, VU.J)(), RU = sU.k.find((oU => oU.id === UU.message));
-       return {
-         message: void 0 === RU ? null : qU(RU.key, {
-           name: UU.recipientName,
-           level: null !== (oU = UU.senderLevel) && void 0 !== oU ? oU : 1,
-           tier: null !== (yU = UU.tierLabel) && void 0 !== yU ? yU : ""
+       let {
+         anomalyId: uU,
+         caught: FU
+       } = UU;
+       const aU = (0, tU.useRef)(null);
+       return (0, KU.d)(aU, !FU), (0, PU.jsx)("span", {
+         ref: aU,
+         className: dU()("BoardMugshot", {
+           Uncaught: !FU
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L121-L122` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L175-L178) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L121-L122)

```diff
-         level: null === UU.senderLevel || "levelFlex" === (null === RU || void 0 === RU ? void 0 : RU.kind) ? null : qU("giftOpening:gifterLevel", {
-           level: UU.senderLevel
+         children: (0, PU.jsx)("img", {
+           src: GU(uU, FU),
+           alt: "",
+           draggable: !1
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L124` → after: `L180-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L180-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L180-L211) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L124)

```diff
-       }
+       })
+     }
+ 
+     function JU(UU) {
+       let {
+         itemName: uU,
+         amount: FU,
+         ld: tU,
+         inTile: aU = !1
+       } = UU;
+       return (0, PU.jsx)(eU.e, {
+         delayShow: 200,
+         hoverOnly: aU,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, PU.jsx)(ZU, {
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L129-L130` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L218-L220) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L129-L130)

```diff
-         gift: oU,
-         shown: yU
+         itemName: FU,
+         amount: tU,
+         ld: aU
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L134-L137` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L224-L240) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L134-L137)

```diff
-       } = (0, VU.J)(), {
-         message: RU,
-         level: kU
-       } = OU(oU);
+       } = (0, oU.C)(), pU = (0, qU.g)("itemInfo", (UU => UU[FU])), {
+         lore: nU,
+         droppedBy: NU
+       } = function(UU) {
+         if ("string" !== typeof UU) return {
+           lore: UU,
+           droppedBy: null
+         };
+         const uU = SU.exec(UU);
+         return null === uU ? {
+           lore: UU,
+           droppedBy: null
+         } : {
+           lore: "" === uU[1] ? void 0 : uU[1],
+           droppedBy: uU[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L139-L150` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L242-L286) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L139-L150)

```diff
-         className: DU()("GiftOpeningCard", {
-           GiftOpeningCardShown: yU
-         }),
-         children: [(0, KU.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: aU(qU, oU.items)
-         }), null !== RU && (0, KU.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: RU
-         }), (0, KU.jsxs)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [oU.senderName, null !== kU && ` \xb7 ${kU}`]
+         className: "BoardChipTooltip",
+         children: [(0, PU.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, PU.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, PU.jsx)(cU, {
+               itemName: FU
+             })
+           }), (0, PU.jsx)(bU.c, {
+             text: null !== (uU = null === pU || void 0 === pU ? void 0 : pU.displayName) && void 0 !== uU ? uU : FU,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== nU || null !== NU) && (0, PU.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== nU && (0, PU.jsx)(bU.c, {
+             text: nU,
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L157` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L293-L300) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L157)

```diff
-         gift: oU
+         icon: uU,
+         name: FU,
+         selected: tU,
+         locked: aU,
+         className: gU,
+         buttonRef: pU,
+         onSelect: nU,
+         children: NU
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L159-L168` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L302-L311) · [Before (L159-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L159-L168)

```diff
-       const {
-         message: yU,
-         level: qU
-       } = OU(oU);
-       return (0, KU.jsxs)(KU.Fragment, {
-         children: [null !== yU && (0, KU.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${yU}"`
-         }), null !== qU && (0, KU.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
+       return (0, PU.jsxs)("button", {
+         ref: pU,
+         type: "button",
+         className: dU()("BoardTile", gU, {
+           Selected: tU,
+           Locked: aU
+         }),
+         onClick: nU,
+         children: [(0, PU.jsx)("span", {
+           className: "BoardTileIcon",
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L170` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L313-L316) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L170)

```diff
-         })]
+         }), (0, PU.jsx)("span", {
+           className: "BoardTileName",
+           children: FU
+         }), NU]
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L176-L180` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L322-L324) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L176-L180)

```diff
-         gift: oU,
-         preview: yU,
-         analyticsValue: qU,
-         onReplay: RU,
-         onClose: DU
+         icon: uU,
+         name: FU,
+         children: tU
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L182-L212` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L326-L338) · [Before (L182-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L182-L212)

```diff
-       const {
-         t: ZU
-       } = (0, VU.J)(), {
-         gameState: nU
-       } = (0, kU.q)(["gameState"]), PU = !yU && oU.items.cosmeticPacks.length > 0 && !(0, kU.h)(nU);
-       return (0, KU.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [yU && (0, KU.jsxs)(TU.e, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: RU,
-           children: [(0, KU.jsx)(hU.c, {
-             name: "rotate-right"
-           }), " ", ZU("giftOpening:replay")]
-         }), PU && (0, KU.jsx)(TU.e, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, PU.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, PU.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: uU
+         }), (0, PU.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, PU.jsx)("h3", {
+             children: FU
+           }), (0, PU.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: tU
+           })]
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L238-L244` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L343-L354) · [Before (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L238-L244)

```diff
-     function NU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         QU.b.play(xU(UU, oU), bU[UU]).rate(Math.pow(2, 2 * yU / 12))
-       } catch (qU) {
-         console.warn("[gift-opening] a sound failed to play", qU)
-       }
+     function rU(UU) {
+       let {
+         coins: uU,
+         children: FU
+       } = UU;
+       return (0, PU.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, PU.jsx)(JU, {
+           itemName: EU,
+           amount: uU
+         }), FU]
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L246-L303` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L356-L361) · [Before (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L246-L303)

```diff
-     const zU = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class vU {
-       constructor(UU, oU) {
-         this.parts = UU, this.options = oU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(UU) {
-         this.phase = UU, this.options.onPhase(UU)
-       }
-       at(UU, oU) {
-         this.timers.push(setTimeout(oU, UU))
-       }
-       animate(UU, oU, yU) {
-         this.animations.push(UU.animate(oU, {
-           fill: "forwards",
-           ...yU
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var IU = FU(41883);
+     const kU = "containmentCodexView";
+     class BU extends IU.c {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
+           this.selectedId = UU, this.emit()
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L306-L398` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L364-L365) · [Before (L306-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L306-L398)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), NU("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       ro(UU) {
+         this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L400-L401` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L367) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L400-L401)

```diff
-       boxCentre() {
-         const UU = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L403-L504` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L369-L371) · [Before (L403-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L403-L504)

```diff
-           x: UU.left + UU.width / 2,
-           y: UU.top + .45 * UU.height,
-           floorY: UU.bottom
-         }
-       }
-       burst(UU) {
-         const {
-           timeline: oU,
-           tier: yU,
-           fx: qU
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const RU = oU => Math.max(0, oU - UU),
-           DU = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L569-L584` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L376-L378) · [Before (L569-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L569-L584)

```diff
-       2: 500,
-       3: 1200
-     };
-     const gU = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
-         rain: !1
+         codexAnyDifficulty: `${hU}:codexNeedsAny`,
+         codexNormalOnly: `${hU}:codexNeedsNormal`,
+         codexHardOnly: `${hU}:codexNeedsHard`
```

#### 26. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L586-L597` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L380-L383) · [Before (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L586-L597)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       XU = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 27. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L599-L612` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L385-L390) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L599-L612)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       RU = {
+         codexContained: `${hU}:codexContainedBadge`,
+         codexEncountered: `${hU}:codexEncounteredBadge`,
+         codexUnidentified: `${hU}:codexUnidentifiedBadge`
+       },
+       fU = ["94%", "81%", "88%", "46%", "72%"];
```

#### 28. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L615-L634` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L393-L402) · [Before (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L615-L634)

```diff
-       const oU = gU[UU];
-       return {
-         ...oU,
-         burstAt: oU.chargeMs + oU.hitStopMs
-       }
-     }
-     const IU = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
- 
-     function BU(UU, oU, yU) {
-       const qU = document.createElement("canvas"),
-         RU = Math.ceil(UU * oU);
-       qU.width = RU, qU.height = RU;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         entry: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)();
+       return (0, PU.jsx)("span", {
+         className: dU()("BoardBadge", XU[uU.codexEntryState]),
+         children: FU(RU[uU.codexEntryState])
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L637-L640` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L405-L409) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L637-L640)

```diff
-     function jU(UU, oU) {
-       return BU(16, oU, ((oU, yU) => {
-         oU.fillStyle = UU, oU.fillRect(.3 * yU, 0, .4 * yU, yU)
-       }))
+     function OU(UU) {
+       const {
+         t: uU
+       } = (0, oU.C)();
+       return "codexUnidentified" === UU.codexEntryState ? uU(`${hU}:codexUnidentifiedName`) : UU.codexEntryName
```

#### 30. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L643-L646` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L412-L429) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L643-L646)

```diff
-     function SU(UU, oU, yU) {
-       return BU(14, yU, ((yU, qU) => {
-         yU.fillStyle = oU, yU.fillRect(0, 0, qU, qU), yU.fillStyle = UU, yU.fillRect(0, 0, qU, .35 * qU)
-       }))
+     function TU(UU) {
+       let {
+         entry: uU
+       } = UU;
+       return "codexUnidentified" === uU.codexEntryState ? (0, PU.jsx)(cU, {
+         itemName: "Book"
+       }) : (0, PU.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, PU.jsx)(zU, {
+           anomalyId: uU.codexEntryId,
+           caught: "codexContained" === uU.codexEntryState
+         }), (0, PU.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L649-L652` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L432-L458) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L649-L652)

```diff
-     function dU(UU, oU) {
-       return BU(18, oU, ((oU, yU) => {
-         oU.fillStyle = UU, oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.85 * yU, .55 * yU), oU.lineTo(yU / 2, yU), oU.lineTo(.2 * yU, .45 * yU), oU.closePath(), oU.fill(), oU.fillStyle = "rgba(255,255,255,0.55)", oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.6 * yU, .5 * y … [truncated]
-       }))
+     function HU(UU) {
+       let {
+         entry: uU,
+         selected: FU,
+         onSelect: tU
+       } = UU;
+       const aU = "codexUnidentified" === uU.codexEntryState;
+       return (0, PU.jsxs)(jU, {
+         icon: (0, PU.jsx)(TU, {
+           entry: uU
+         }),
+         name: OU(uU),
+         selected: FU,
+         locked: aU,
+         className: dU()("CodexFolder", XU[uU.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L655-L665` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L461-L480) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L655-L665)

```diff
-     function uU(UU, oU) {
-       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, oU, ((oU, yU) => {
-         const qU = yU / 2;
-         oU.fillStyle = UU, oU.beginPath();
-         for (let UU = 0; UU < 10; UU++) {
-           const yU = UU % 2 === 0 ? qU : .45 * qU,
-             RU = -Math.PI / 2 + UU * Math.PI / 5;
-           oU.lineTo(qU + Math.cos(RU) * yU, qU + Math.sin(RU) * yU)
-         }
-         oU.closePath(), oU.fill()
-       }))
+     function mU(UU) {
+       let {
+         count: uU
+       } = UU;
+       const FU = [];
+       for (let tU = Math.min(uU, 25); tU > 0; tU -= 5) FU.push(Math.min(tU, 5));
+       return (0, PU.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: FU.map(((UU, uU) => (0, PU.jsx)("span", {
+           className: dU()("CodexTallyGroup", {
+             Gate: 5 === UU
+           }),
+           children: Array.from({
+             length: Math.min(UU, 4)
+           }, ((UU, uU) => (0, PU.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L668-L672` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L483-L504) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L668-L672)

```diff
-     function XU(UU, oU) {
-       return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, oU, ((oU, yU) => {
-         const qU = oU.createRadialGradient(yU / 2, yU / 2, 0, yU / 2, yU / 2, yU / 2);
-         qU.addColorStop(0, "rgba(255,255,255,1)"), qU.addColorStop(.25, UU), qU.addColorStop(1, "rgba(0,0,0,0)"), oU.fillStyle = qU, oU.fillRect(0, 0, yU, yU)
-       }))
+     function wU(UU) {
+       let {
+         contained: uU,
+         total: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, oU.C)();
+       return (0, PU.jsxs)("div", {
+         className: "CodexProgress",
+         children: [tU(`${hU}:codexProgress`, {
+           contained: String(uU),
+           total: String(FU)
+         }), (0, PU.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, PU.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L747-L748` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L508-L573) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L747-L748)

```diff
-       let [oU, yU] = UU;
-       return oU + Math.random() * (yU - oU)
+       let {
+         entry: uU,
+         fileNumber: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, oU.C)(), aU = "codexContained" === uU.codexEntryState;
+       return (0, PU.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, PU.jsxs)("article", {
+           className: dU()("CodexDossier", XU[uU.codexEntryState]),
+           children: [(0, PU.jsx)("span", {
+             className: "CodexFileNumber",
+             children: tU(`${hU}:codexFileNumber`, {
+               number: String(FU).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L752` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L577-L608) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L752)

```diff
-       return UU[Math.floor(Math.random() * UU.length)]
+       let {
+         controller: uU
+       } = UU;
+       const FU = (0, AU.h)(kU, uU.getSnapshot()),
+         {
+           t: tU
+         } = (0, oU.C)();
+       if (0 === FU.entries.length) return null;
+       const aU = FU.entries.find((UU => UU.codexEntryId === FU.selectedId)),
+         gU = FU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
+         pU = FU.entries.map((UU => UU.codexEntryId)).sort().indexOf(aU.codexEntryId) + 1;
+       return (0, PU.jsxs)(yU, {
+         open: FU.open,
+         onDismiss: uU.dismiss,
+         title: tU(`${hU}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L754-L892` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L610-L624) · [Before (L754-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L754-L892)

```diff
-     class fU {
-       constructor(UU, oU) {
-         var yU, qU, RU;
-         this.canvas = UU, this.options = oU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const oU = Math.min(UU - this.lastAt, 50);
-           this.lastAt = UU, this.spawnLingering(oU), this.step(oU), this.draw();
-           const yU = UU < this.embersUntil || UU < this.rainUntil;
-           this.frame = this.particles.length > 0 || yU ? requestAnimationFrame(this.NT) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, oU.phone ? 1.5 : 2), this.sprites = (yU = oU.wrap, qU = IU[oU.tier], RU = this.scale, {
-           burst: EU[yU](RU),
-           spark: XU(qU, RU),
-           rain: [uU("#ffc83d", RU, 16), jU("#ffc83d", RU), jU("#fff1b8", RU)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (123 more removed lines; see GitHub link above)
+     var DU = FU(384),
+       Uu = FU(36780);
+     class uu extends IU.c {
+       constructor(UU, uU, FU, tU, aU, gU) {
+         super(UU, uU, FU), this.requests = tU, this.toRequest = aU, this.predict = gU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
+           this.selectedId = UU, this.emit()
+         }, this.act = (UU, uU) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, uU), this.rollBack)) return;
+           const FU = this.predict(this.board, UU, uU);
+           null !== FU && (this.board = FU.board, this.notice = FU.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = tU.subscribe((() => {
+           this.emit()
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L894-L895` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L626-L633) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L894-L895)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.NT), this.canvas.style.visibility = "visible")
+       ro(UU) {
+         const uU = this.messageOpens(UU);
+         if (uU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
+         this.board = UU, this.confirmed = UU;
+         const FU = this.requests.settle();
+         if (uU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
+         const tU = this.messageNotice(UU);
+         (null !== tU || FU) && (this.notice = tU), this.emit()
```

#### 38. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L897-L911` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L635-L636) · [Before (L897-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L897-L911)

```diff
-       step(UU) {
-         const oU = UU / 1e3;
-         let yU = 0;
-         for (const qU of this.particles)
-           if (qU.ageMs += UU, !(qU.ageMs >= qU.lifeMs)) {
-             if ("converge" === qU.motion) {
-               const UU = qU.ageMs / qU.lifeMs,
-                 oU = UU * UU * UU;
-               qU.x = qU.fromX + (qU.toX - qU.fromX) * oU, qU.y = qU.fromY + (qU.toY - qU.fromY) * oU
-             } else {
-               const UU = Math.pow(1 - qU.drag, oU);
-               qU.xI *= UU, qU.vy = qU.vy * UU + qU.gravity * oU, qU.x += qU.xI * oU, qU.y += qU.vy * oU, qU.y > qU.floorY && qU.vy > 0 && (qU.y = qU.floorY, qU.vy *= -.35, qU.xI *= .6, qU.floorY = 1 / 0)
-             }
-             qU.rotation += qU.spin * oU, qU.flutter += qU.flutterSpeed * oU, this.particles[yU++] = qU
-           } this.particles.length = yU
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 39. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L913-L931` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L638-L639) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L913-L931)

```diff
-       draw() {
-         const UU = this.context;
-         if (UU) {
-           UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const oU of this.particles) {
-             const yU = oU.ageMs / oU.lifeMs,
-               qU = "converge" === oU.motion ? .35 + .65 * yU : Math.min(1, 4 * (1 - yU)),
-               RU = oU.size,
-               DU = Math.cos(oU.rotation) * RU,
-               VU = Math.sin(oU.rotation) * RU,
-               kU = 0 === oU.flutterSpeed ? 1 : Math.cos(oU.flutter);
-             UU.globalAlpha = qU, UU.globalCompositeOperation = oU.additive ? "lighter" : "source-over", UU.setTransform(DU * kU, VU * kU, -VU, DU, oU.x * this.scale, oU.y * this.scale);
-             const {
-               image: MU
-             } = oU.sprite;
-             UU.drawImage(MU, -MU.width / 2, -MU.height / 2)
- ... (3 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 40. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L941-L973` → after: `L643-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L643-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L643-L673) · [Before (L941-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L941-L973)

```diff
-     function Vo(UU) {
-       let {
-         request: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, VU.J)(), {
-         userContext: RU
-       } = (0, CU.c)(), {
-         gift: FU,
-         preview: rU
-       } = oU, {
-         isTouchScreen: aU
-       } = (0, kU.q)(["isTouchScreen"]), OU = function(UU) {
-         var oU;
-         const yU = sU.l.find((oU => oU.id === UU));
- ... (17 more removed lines; see GitHub link above)
+     function Fu(UU, uU) {
+       return UU.loadoutCoins >= uU.loadoutCostCoins && uU.loadoutCostParts.every((uU => function(UU, uU) {
+         return tu(UU, uU).loadoutHeldPartAmount
+       }(UU, uU.loadoutPartCurrency) >= uU.loadoutPartAmount))
+     }
+ 
+     function tu(UU, uU) {
+       return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === uU))
+     }
+ 
+     function au(UU, uU) {
+       return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === uU))
+     }
+ 
+     function gu(UU) {
+       return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
+ ... (15 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L975-L1024` → after: `L675-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L675-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L675-L677) · [Before (L975-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L975-L1024)

```diff
-               ...oU
-             },
-             kU = new Set;
-           for (const MU of (0, qo.f)(yU)) {
-             const [UU, oU] = MU.split("|");
-             kU.has(UU) || (kU.add(UU), VU[UU] = oU)
-           }
-           return {
-             cosmetics: VU,
-             badge: qU
-           }
-         }(FU.items, {
-           ...RU.getPlayerCosmetics()
-         }))),
-         [zU, gU] = (0, qU.useState)("arrive"),
-         [BU, jU] = (0, qU.useState)(0),
- ... (34 more removed lines; see GitHub link above)
+             ...uU,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !pU
```

#### 42. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1026-L1051` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L679-L681) · [Before (L1026-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1026-L1051)

```diff
-         window.addEventListener("resize", RU),
-           function(UU) {
-             for (const oU of ["wobble", "pop", "sparkle", "sting"]) QU.b.preload(xU(oU, UU))
-           }(AU), gU("arrive");
-         const DU = new vU({
-           box: Vo.box.current,
-           body: Vo.body.current,
-           lid: Vo.lid.current,
-           seam: Vo.seam.current,
-           character: Vo.character.current,
-           ring: Vo.ring.current,
-           beam: Vo.beam.current,
-           flash: Vo.flash.current,
-           shake: Vo.shake.current
-         }, {
-           tier: AU,
- ... (10 more removed lines; see GitHub link above)
+           return {
+             board: Au(ou(UU, uU.loadoutPerkCost), FU),
+             notice: Wu(pU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", gU)
```

#### 43. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1066-L1092` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L684-L688) · [Before (L1066-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1066-L1092)

```diff
-       }), [BU]);
-       const ko = () => {
-           (0, lU.e)(oU)
-         },
-         Mo = () => {
-           var UU;
-           rU || (0, MU.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${bU}:${zU}`
-           }), null === (UU = iU.current) || void 0 === UU || UU.skip()
-         },
-         Zo = SU || uU || EU,
-         no = "arrive" === zU || "wait" === zU || "charge" === zU,
-         To = "charge" === zU || "reveal" === zU || "card" === zU || "wait" === zU && Zo,
-         ho = {
-           "--gift-tier": IU[AU]
- ... (11 more removed lines; see GitHub link above)
+         if ("loadoutUpgrade" === FU || !tU || "loadoutEquip" === FU === aU || !aU && pU) return null;
+         return {
+           board: Au(UU, {
+             ...uU,
+             loadoutPerkEquipped: !aU
```

#### 44. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1094-L1197` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L690-L692) · [Before (L1094-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1094-L1197)

```diff
-           style: ho,
-           ref: Vo.shake,
-           children: [(0, KU.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, KU.jsx)("div", {
-             className: "GiftOpeningRays"
-           }), (0, KU.jsxs)("div", {
-             className: "GiftOpeningStage",
-             children: [(0, KU.jsx)("div", {
-               className: "GiftOpeningBeam",
-               ref: Vo.beam
-             }), (0, KU.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: Vo.character,
-               children: [(0, KU.jsx)(qU.Suspense, {
-                 fallback: null,
- ... (88 more removed lines; see GitHub link above)
+           notice: Wu(aU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", gU)
+         }
+       }(UU, tU, uU) : null
```

#### 45. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1208-L1209` → after: `L695-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L695-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L695-L710) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1208-L1209)

```diff
-     function RU(UU) {
-       var oU;
+     function nu(UU, uU, FU, tU) {
+       const aU = FU.loadoutOptionOwnedTier,
+         gU = FU.loadoutOptionName;
+       if ("loadoutEquip" === tU) return 0 === aU ? null : {
+         board: du(UU, uU, FU.loadoutOptionId, null),
+         notice: Wu("loadoutNoticeEquipped", gU)
+       };
+       const pU = "loadoutUnlock" === tU;
+       if (pU && 0 !== aU || "loadoutUpgrade" === tU && (0 === aU || aU >= FU.loadoutOptionTiers.length) || "loadoutUnequip" === tU) return null;
+       const nU = FU.loadoutOptionTiers[aU].loadoutTierCost;
+       if (!Fu(UU, nU)) return null;
+       const NU = {
+           ...FU,
+           loadoutOptionOwnedTier: aU + 1
+         },
+         dU = pU ? FU.loadoutOptionId : uU.loadoutSlotEquippedId;
```

#### 46. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1211-L1212` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L712-L713) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1211-L1212)

```diff
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+         board: du(ou(UU, nU), uU, dU, NU),
+         notice: pU ? Wu("loadoutNoticeUnlocked", gU) : Wu("loadoutNoticeUpgraded", gU, aU + 1)
```

#### 47. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1215-L1229` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L716-L726) · [Before (L1215-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1215-L1229)

```diff
-     const DU = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       VU = {
-         ...DU,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       kU = {
-         player: DU,
-         store: VU,
-         showcase: {
+ 
+     function Nu(UU, uU, FU, tU) {
+       const aU = FU.loadoutOptionOwnedTier > 0,
+         gU = FU.loadoutOptionName;
+       if ("loadoutEquip" === tU && aU) return {
+         board: du(UU, uU, FU.loadoutOptionId, null),
+         notice: Wu("loadoutNoticeEquipped", gU)
+       };
+       const pU = FU.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== tU || aU || !Fu(UU, pU) ? null : {
+         board: du(ou(UU, pU), uU, FU.loadoutOptionId, {
```

#### 48. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1231-L1232` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L728-L738) · [Before (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1231-L1232)

```diff
-           target: [0, 1.9, 0]
-         }
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: Wu("loadoutNoticeUnlocked", gU)
+       }
+     }
+ 
+     function du(UU, uU, FU, tU) {
+       const aU = {
+         ...uU,
+         loadoutSlotEquippedId: FU,
+         loadoutSlotOptions: uU.loadoutSlotOptions.map((UU => null !== tU && UU.loadoutOptionId === tU.loadoutOptionId ? tU : UU))
```

#### 49. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1236-L1259` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L747-L749) · [Before (L1236-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1236-L1259)

```diff
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
-     }
-     class ZU {
-       constructor(UU) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
-       }
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
-       }
-       resize(UU, oU) {
-         var yU;
- ... (8 more removed lines; see GitHub link above)
+       return {
+         ...UU,
+         loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === uU.loadoutPerkId ? uU : UU))
```

#### 50. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1262-L1265` → after: `L752-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L752-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L752-L762) · [Before (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1262-L1265)

```diff
-     class nU {
-       constructor(UU) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
+ 
+     function ou(UU, uU) {
+       return {
+         ...UU,
+         loadoutCoins: UU.loadoutCoins - uU.loadoutCostCoins,
+         loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
+           const FU = uU.loadoutCostParts.find((uU => uU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
+           return FU ? {
+             ...UU,
+             loadoutHeldPartAmount: UU.loadoutHeldPartAmount - FU.loadoutPartAmount
+           } : UU
```

#### 51. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1268-L1281` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L765-L772) · [Before (L1268-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1268-L1281)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var UU, oU;
-         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
-       }
-       setCosmetic(UU, oU) {
-         var yU;
-         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
-       }
-       setNametag(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
+     }
+ 
+     function Wu(UU, uU) {
+       return {
+         loadoutNoticeKey: UU,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: uU,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 52. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1283-L1285` → after: `L774-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L774-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L774-L786) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1283-L1285)

```diff
-       playEmote(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
+     }
+     const Ku = "containmentLoadoutView";
+     class xu extends uu {
+       constructor(UU, uU, FU, tU) {
+         super(UU, uU, FU, tU, ((UU, uU) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: UU,
+             loadoutOptionId: uU
+           }
+         })), pu), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
+           this.slot = UU, this.selectedId = Lu(this.board, UU), this.emit()
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1287-L1289` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L788-L789) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1287-L1289)

```diff
-       setOrbit(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
+       messageOpens(UU) {
+         return UU.loadoutMessageOpens
```

#### 54. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1291-L1293` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L791-L792) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1291-L1293)

```diff
-       resetCamera() {
-         var UU;
-         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+       messageNotice(UU) {
+         return UU.loadoutNotice
```

#### 55. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1295-L1297` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L794-L795) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1295-L1297)

```diff
-       async untilDrawn(UU) {
-         var oU;
-         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       openingSelection(UU) {
+         return Lu(UU, this.slot)
```

#### 56. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1299-L1301` → after: `L797-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L797-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L797-L805) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1299-L1301)

```diff
-       resize() {
-         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           loadout: this.board,
+           slot: this.slot,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1303` → after: `L807-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L807-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L807-L810) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1303)

```diff
-       close() {
+     }
+ 
+     function Lu(UU, uU) {
+       if ("loadoutPerks" === uU) {
```

#### 58. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1305` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L812-L813) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1305)

```diff
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+         const uU = UU.loadoutPerks;
+         return (null !== (FU = uU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== FU ? FU : uU[0]).loadoutPerkId
```

#### 59. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1308-L1321` → after: `L817-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L817-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L817-L853) · [Before (L1308-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1308-L1321)

```diff
-     const TU = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(UU) {
-         this.host = UU
-       }
-       setDefaultHost(UU) {
-         this.makeDefault = UU
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+     const eu = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var bu = FU(40196),
+       qu = FU(1530);
+     const Cu = {
+         loadoutPrimary: `${hU}:loadoutSlotPrimary`,
+         loadoutSecondary: `${hU}:loadoutSlotSecondary`,
+         loadoutOffensive: `${hU}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${hU}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${hU}:loadoutSlotArmour`,
+         loadoutPerks: `${hU}:loadoutSlotPerks`
+       },
+       vu = {
+         section: "right",
+         hK: "bottom",
+         act: "top"
+       },
+ ... (21 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1328-L1332` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L856-L861) · [Before (L1328-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1328-L1332)

```diff
-       openPet(UU) {
-         return new ZU(this.current().openPet(UU))
-       }
-       openMobLineup(UU) {
-         return new ZU(this.current().openMobLineup(UU))
+       const tU = au(UU, uU.loadoutTargetSection),
+         aU = tU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === FU));
+       return {
+         name: aU.loadoutOptionName,
+         owned: aU.loadoutOptionOwnedTier > 0,
+         equipped: tU.loadoutSlotEquippedId === FU
```

#### 61. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1334-L1335` → after: `L863-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L863-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L863-L1228) · [Before (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1334-L1335)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }
+ 
+     function Pu(UU, uU, FU, tU) {
+       const [aU, gU] = UU(`${hU}:${uU}`, {
+         [FU]: "\x01"
+       }).split("\x01");
+       return (0, PU.jsxs)(PU.Fragment, {
+         children: [aU, (0, PU.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: tU
+         }), gU]
+       })
+     }
+ 
+     function hu(UU) {
+       let {
+ ... (350 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1337-L1338` → after: `L1230-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1230-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1230-L1512) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1337-L1338)

```diff
-       openCharacter(UU, oU) {
-         return new nU(this.current().openCharacter(UU, oU))
+       const aU = au(tU, uU.slot),
+         gU = aU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === uU.selectedId));
+       return (0, PU.jsx)("section", {
+         className: "BoardDetail",
+         children: gU && (0, PU.jsx)(Zu, {
+           view: uU,
+           controller: FU,
+           slot: aU,
+           option: gU
+         })
+       })
+     }
+ 
+     function Iu(UU) {
+       let {
+         view: uU,
+ ... (267 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1341-L1351` → after: `L1515-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1515-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1515-L1525) · [Before (L1341-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1341-L1351)

```diff
-   },
-   36501: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU.c,
-       d: () => qU.d,
-       f: () => qU.e
-     });
-     var qU = yU(36505);
-     class RU {
-       constructor(UU) {
-         this.load = UU, this.loaded = null, this.loading = null
+ 
+     function lu(UU, uU) {
+       return {
+         ...UU,
+         locatorEntries: UU.locatorEntries.map((UU => {
+           const FU = UU.locatorEntryId === uU;
+           return UU.locatorEntryArmed === FU ? UU : {
+             ...UU,
+             locatorEntryArmed: FU
+           }
+         }))
```

#### 64. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1353-L1356` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1527-L1533) · [Before (L1353-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1353-L1356)

```diff
-       run(UU) {
-         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
-           throw this.loading = null, UU
-         })), this.loading.then(UU))
+     }
+ 
+     function Ou(UU, uU) {
+       return {
+         locatorNoticeKey: UU,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: uU
```

#### 65. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1359-L1361` → after: `L1536-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1536-L1545) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1359-L1361)

```diff
-     class DU {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+     const Tu = "containmentLocatorView";
+     class Hu extends uu {
+       constructor(UU, uU, FU, tU) {
+         super(UU, uU, FU, tU, ((UU, uU) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: UU,
+             locatorAnomalyId: uU
+           }
+         })), fu), this.snapshot = this.buildSnapshot()
```

#### 66. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1363-L1364` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1547-L1548) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1363-L1364)

```diff
-       openMob(UU) {
-         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       messageOpens(UU) {
+         return UU.locatorMessageOpens
```

#### 67. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1366-L1367` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1550-L1551) · [Before (L1366-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1366-L1367)

```diff
-       openPet(UU) {
-         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       messageNotice(UU) {
+         return UU.locatorNotice
```

#### 68. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1369-L1370` → after: `L1553-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1553-L1556) · [Before (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1369-L1370)

```diff
-       openMobLineup(UU) {
-         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       openingSelection(UU) {
+         var uU;
+         const FU = UU.locatorEntries;
+         return (null !== (uU = FU.find((UU => UU.locatorEntryArmed))) && void 0 !== uU ? uU : FU[0]).locatorEntryId
```

#### 69. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1372-L1373` → after: `L1558-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1558-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1558-L1565) · [Before (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1372-L1373)

```diff
-       openCharacter(UU, oU) {
-         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 70. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1376-L1386` → after: `L1568-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1568-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1568-L1592) · [Before (L1376-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1376-L1386)

```diff
-     qU.e.setDefaultHost((() => new DU))
-   },
-   39265: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       c: () => ZU,
-       g: () => VU,
-       k: () => kU
-     });
-     var qU = yU(734),
-       RU = yU(2794);
+     const mu = {
+         locatorContained: `${hU}:locatorFlavourContained`,
+         locatorEncountered: `${hU}:locatorFlavourEncountered`,
+         locatorUnseen: `${hU}:locatorFlavourUnseen`
+       },
+       wu = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${hU}:locatorAttunedNormal`,
+         codexHardOnly: `${hU}:locatorAttunedHard`
+       };
+ 
+     function Yu() {
+       return (0, PU.jsx)(PU.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((UU, uU) => (0, PU.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1389` → after: `L1595-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1595-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1595-L1607) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1389)

```diff
-       return UU === (0, RU.g)().FW ? (0, RU.g)().zW : UU
+       let {
+         entry: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, oU.C)();
+       return uU.locatorEntryArmed ? (0, PU.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: FU(`${hU}:locatorArmedBadge`)
+       }) : uU.locatorEntryOwned ? (0, PU.jsx)("span", {
+         className: "BoardBadge",
+         children: FU(`${hU}:locatorOwnedBadge`)
+       }) : null
```

#### 72. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1392-L1394` → after: `L1610-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1610-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1610-L1665) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1392-L1394)

```diff
-     function VU(UU, oU) {
-       const yU = DU(oU);
-       return String(yU) === String(UU.zW) ? UU.zW : yU
+     function Du(UU) {
+       let {
+         entry: uU,
+         coins: FU,
+         inTile: tU = !1
+       } = UU;
+       return (0, PU.jsx)(JU, {
+         itemName: EU,
+         amount: uU.locatorEntryPrice,
+         ld: FU,
+         inTile: tU
+       })
+     }
+ 
+     function UF(UU) {
+       let {
+ ... (40 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1398` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1669-L1677) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1398)

```diff
-       return !(0, qU.P)(UU) && DU(UU) === (0, RU.g)().zW
+       let {
+         entry: uU
+       } = UU;
+       return "locatorUnseen" === uU.locatorEntryStanding ? (0, PU.jsx)(cU, {
+         itemName: "Compass"
+       }) : (0, PU.jsx)(zU, {
+         anomalyId: uU.locatorEntryId,
+         caught: "locatorContained" === uU.locatorEntryStanding
+       })
```

#### 74. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1402-L1403` → after: `L1680-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1680-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1680-L1720) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1402-L1403)

```diff
-     function ZU() {
-       return (0, RU.g)().physics[MU][1]
+     function FF(UU) {
+       let {
+         view: uU,
+         controller: FU,
+         entry: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, oU.C)(), gU = wu[tU.locatorEntryDifficulty];
+       return (0, PU.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, PU.jsxs)("div", {
+           className: dU()("LocatorLabel", {
+             Armed: tU.locatorEntryArmed
+           }),
+           children: [(0, PU.jsx)(QU, {
+ ... (25 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1405-L1442` → after: `L1722-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1722-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1722-L1800) · [Before (L1405-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1405-L1442)

```diff
-   },
-   39235: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => OU
-     });
-     var qU = yU(39243),
-       RU = yU(224),
-       DU = yU(6353),
-       VU = yU(39252),
-       kU = yU(39257),
-       MU = yU(39314),
-       ZU = yU(39265),
-       nU = yU(422),
-       TU = yU.n(nU),
-       hU = yU(2794),
-       PU = yU(39312),
- ... (22 more removed lines; see GitHub link above)
+ 
+     function tF(UU) {
+       let {
+         controller: uU
+       } = UU;
+       const FU = (0, AU.h)(Tu, uU.getSnapshot()),
+         {
+           t: tU
+         } = (0, oU.C)(),
+         aU = FU.locators;
+       if (null === aU) return null;
+       const gU = aU.locatorEntries.find((UU => UU.locatorEntryId === FU.selectedId)),
+         pU = FU.notice;
+       return (0, PU.jsxs)(yU, {
+         open: FU.open,
+         onDismiss: uU.dismiss,
+ ... (63 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1445-L1450` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1803) · [Before (L1445-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1445-L1450)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new MU.j, this._howl = (0, kU.countDecodesAs)(new DU.Howl({
-           src: [...(0, qU.v)(UU).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+         this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
```

#### 77. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1452-L1512` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1805-L1806) · [Before (L1452-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1452-L1512)

```diff
-       play() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = this._howl.play(VU.b);
-         UU && this._howl.loop(!0, oU);
-         let yU = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), oU);
-         const qU = {
-           stop: () => {
-             var UU;
-             return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(oU), qU
-           },
-           fade: (UU, yU, RU) => {
-             var DU;
-             return null === (DU = this.liveHowl()) || void 0 === DU || DU.fade(UU, yU, RU, oU), qU
-           },
-           rate: UU => {
- ... (45 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 78. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1514-L1515` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1808-L1811) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1514-L1515)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       send(UU, uU) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, uU(), this.notify()
+         }), gF.d), this.sendMessageToServer(UU), this.notify(), !0)
```

#### 79. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1517-L1518` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1813-L1814) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1517-L1518)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 80. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1520-L1523` → after: `L1816-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1816-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1816-L1819) · [Before (L1520-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1520-L1523)

```diff
-       unloadOnceIdle() {
-         (0, VU.c)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 81. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1525-L1526` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1821-L1822) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1525-L1526)

```diff
-       setGlobalVolume(UU) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 82. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1528-L1555` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1824-L1825) · [Before (L1528-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1528-L1555)

```diff
-       _setPannerAttr(UU) {
-         let {
-           id: oU,
-           coneInnerAngle: yU = 360,
-           coneOuterAngle: qU = 360,
-           coneOuterGain: RU = 0,
-           distanceModel: DU = "inverse",
-           maxDistance: VU = 1e3,
-           panningModel: kU = "HRTF",
-           refDistance: MU = PU.i,
-           rolloffFactor: ZU = 1
-         } = UU;
-         const nU = this.liveHowl();
-         if (null === nU) return;
-         nU.pannerAttr({
-           coneOuterAngle: qU
- ... (12 more removed lines; see GitHub link above)
+       notify() {
+         for (const UU of this.listeners) UU()
```

#### 83. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1558-L1629` → after: `L1828-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1828-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1828-L1874) · [Before (L1558-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1558-L1629)

```diff
-     const OU = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new CU.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, pU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
-           const oU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const yU of oU) yU.setGlobalVolume(UU)
-         }))
-       }
-       play(UU, oU) {
-         var yU;
-         let DU, VU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (yU = (0, hU.g)()) || void 0 === yU ? void 0 : yU.zW,
-           kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PU.f,
-           MU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PU.i,
-           nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var pU;
-         (0, hU.g)() ? DU = !!Array.isArray(VU) || (0, ZU.b)(VU) !== (null === (pU = (0, hU.g)()) || void 0 === pU ? void 0 : pU.zW): DU = !1;
-         const mU = (0, qU.l)(UU),
- ... (56 more removed lines; see GitHub link above)
+     var nF = FU(41909);
+     const NF = new Map([
+       ["npc_general", eu],
+       ["npc_tentacle_guy", nF]
+     ]);
+ 
+     function dF(UU) {
+       const uU = NF.get(UU);
+       if (void 0 === uU) return null;
+       const FU = document.createElement("img");
+       return FU.src = uU, FU.alt = "", FU.draggable = !1, FU.style.imageRendering = "pixelated", FU
+     }
+     const AF = function() {
+       let UU, uU = !1,
+         FU = null,
+         NU = null;
+ ... (31 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1631-L1640` → after: `L1876-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L1876-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/243.js#L1876-L1888) · [Before (L1631-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/243.js#L1631-L1640)

```diff
-           }
-         })
-       }
-       loadSound(UU, oU) {
-         const yU = UU[oU];
-         if (yU) return yU;
-         const RU = this.makeSound(UU, oU);
-         for (const VU of null !== (DU = (0, qU.u)(oU)) && void 0 !== DU ? DU : []) {
-           var DU;
-           UU[VU] || this.makeSound(UU, VU)
+           }), NU = (0, gU.d)(dF)
+         },
+         onReceivedMessageFromServer: (UU, uU) => {
+           "containmentLoadout" === UU ? KU.ro(uU) : "containmentLoadoutClose" === UU ? KU.isOpen() && (KU.close(), (0, nU.l)()) : "containmentCodex" === UU ? xU.ro(uU) : "containmentLocator" === UU && LU.ro(uU)
+         },
+         Bo: () => {
+           uU || aU.d.get("loadingOverlayVisible") || (uU = !0, UU.sendMessageToServer("containmentEntered", null))
+         },
+         onClose: () => {
+           var UU, uU;
+           null === (UU = FU) || void 0 === UU || UU(), FU = null, null === (uU = NU) || void 0 === uU || uU(), NU = null;
+           for (const FU of dU) FU.dispose();
+           WU.dispose()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   55772: (UU, oU, yU) => {
+   36783: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L6)

```diff
-       c: () => DU
+       e: () => aU,
+       g: () => pU,
+       h: () => gU
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L20` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L10-L39) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L8-L20)

```diff
-     var qU = yU(68),
-       RU = yU(4404);
- 
-     function DU(UU, oU, yU) {
-       const DU = (0, qU.useRef)(null),
-         {
-           width: VU,
-           height: kU
-         } = (0, RU.e)(UU);
-       (0, qU.useEffect)((() => {
-         const yU = oU(UU.current);
-         return DU.current = yU, () => {
-           yU.close(), DU.current = null
+     var tU = FU(55);
+     const aU = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(UU) {
+         var uU;
+         return null !== (uU = this.inFlight.get(UU)) && void 0 !== uU ? uU : 0
+       }
+       setInFlight(UU, uU) {
+         this.getInFlight(UU) !== uU && (this.inFlight.set(UU, uU), this.notify())
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L22-L26` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L41-L61) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L22-L26)

```diff
-       }), [UU, oU]), (0, qU.useEffect)((() => {
-         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
-       }), [VU, kU]), (0, qU.useEffect)((() => {
-         DU.current.show(yU)
-       }), [yU])
+       }
+       notify() {
+         for (const UU of this.listeners) UU()
+       }
+     };
+ 
+     function gU(UU, uU) {
+       const [FU, gU] = (0, tU.useState)((() => aU.getInFlight(UU)));
+       return (0, tU.useLayoutEffect)((() => {
+         const uU = () => {
+           gU(aU.getInFlight(UU))
+         };
+         return uU(), aU.subscribe(uU)
+       }), [UU]), Math.max(0, uU - FU)
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L29` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L64) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L29)

```diff
-   55768: (UU, oU, yU) => {
+   42973: (UU, uU, FU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L31-L33` → after: `L66-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L66-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L66-L188) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L31-L33)

```diff
-       c: () => hU,
-       f: () => TU,
-       g: () => MU
+       e: () => aU
+     });
+     var tU = FU(42975);
+     async function aU() {
+       const {
+         averageColors: UU
+       } = await FU.e(259).then((() => FU(36979)));
+       return new tU.e(UU)
+     }
+   },
+   42943: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => NU
+     });
+     var tU = FU(40031),
+       aU = FU(1424),
+ ... (107 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L35-L36` → after: `L190-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L190-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L190-L452) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L35-L36)

```diff
-     var qU = yU(40044),
-       RU = yU(41635);
+     const tU = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var aU = FU(55),
+       gU = FU(25),
+       pU = FU(42016),
+       nU = FU(3925),
+       NU = FU(3919),
+       dU = FU(42943),
+       AU = FU(5079);
+     const oU = "greenvilleBackpackView";
+     class WU {
+       constructor(UU, uU) {
+         this.ao = UU, this.onCentredBurst = uU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (247 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L39-L44` → after: `L455-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L455-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L455-L485) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L39-L44)

```diff
-       let [yU, qU, RU] = UU;
-       return [0, .5, 1].map((UU => ({
-         timeFraction: UU,
-         rotation: {
-           Ro: "catmull-rom-spline",
-           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
+       const FU = UU.getBoundingClientRect(),
+         tU = uU.left + uU.width / 2 - (FU.left + FU.width / 2);
+       return UU.animate([{
+         transform: `translate(${tU}px, ${uU.bottom-FU.bottom}px) scale(${uU.width/FU.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
+     }
+ 
+     function rU(UU) {
+       let {
+         view: uU,
+         bursting: FU,
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L46` → after: `L487-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L487-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L487-L532) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L46)

```diff
-       })))
+       }), [WU, pU, nU]), (0, aU.useLayoutEffect)((() => {
+         if (!FU || (0, AU.e)()) return;
+         const UU = gU.current.animate(jU, {
+           duration: 520,
+           easing: "ease-out"
+         });
+         return () => {
+           UU.cancel()
+         }
+       }), [FU, gU]), (0, zU.createPortal)((0, iU.jsxs)("div", {
+         className: xU()("GreenvilleBackpackSpotlight", {
+           Basket: "basket" === uU.bag,
+           Bursting: FU,
+           Leaving: tU
+         }),
+         role: "status",
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L49` → after: `L543-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L543-L547) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L49)

```diff
-     function VU(UU, oU, yU) {
+     function XU(UU) {
+       let {
+         x: uU,
+         y: FU
+       } = UU;
```

#### 11. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L51-L68` → after: `L549-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L549-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L549-L597) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L51-L68)

```diff
-         fU: 3200,
-         loop: !0,
-         oo: {
-           Root: {
-             timeline: [0, .5, 1].map((UU => ({
-               timeFraction: UU,
-               position: {
-                 Ro: "catmull-rom-spline",
-                 point: [0, .5 === UU ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((UU => ({
-               timeFraction: UU,
-               rotation: {
- ... (2 more removed lines; see GitHub link above)
+         x: Math.min(Math.max(uU, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(FU, 32), window.innerHeight - 32)
+       }
+     }
+ 
+     function RU(UU) {
+       let {
+         unload: uU,
+         from: FU
+       } = UU;
+       const tU = (0, bU.b)(),
+         [gU, pU] = (0, aU.useState)([]),
+         [nU, NU] = (0, aU.useState)([]),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)(null === uU || void 0 === uU ? void 0 : uU.token);
+       (0, aU.useLayoutEffect)((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L70` → after: `L599-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L599-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L599-L639) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L70)

```diff
-             })))
+             }))
+           }(uU, FU.current.getBoundingClientRect());
+           pU((uU => [...uU, ...UU]))
+         }
+       }), [uU]), (0, aU.useEffect)((() => () => {
+         var UU;
+         null === (UU = dU.current) || void 0 === UU || UU.cancel()
+       }), []);
+       const WU = (0, aU.useCallback)(((UU, uU) => {
+           var FU;
+           null !== uU && void 0 !== uU && uU.slot && (null === (FU = dU.current) || void 0 === FU || FU.cancel(), dU.current = uU.element.animate(BU, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== uU && null !== UU.gain) {
+             const FU = uU.element.getBoundingClientRect(),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L72-L73` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L641-L642) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: DU(UU, yU)
+           onAnimationEnd: () => {
+             KU(UU.id)
```

#### 14. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L75-L76` → after: `L644-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L644-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L644-L727) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: DU(oU, -yU)
+           children: ["+", UU.count, (0, iU.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, iU.jsx)(eU.e, {
+               itemName: UU.item,
+               amount: 0
+             })
+           })]
+         }, UU.id)))]
+       }), document.body)
+     }
+ 
+     function fU(UU, uU, FU) {
+       let {
+         x: tU,
+         y: aU
+       } = UU;
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L79` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L732-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L732-L739) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L79)

```diff
-       }
+       }), [uU, FU]), (0, iU.jsx)("div", {
+         ref: tU,
+         className: "GreenvilleBackpackFlyingOut",
+         children: (0, iU.jsx)(eU.e, {
+           itemName: uU.item,
+           amount: 0
+         })
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L81-L93` → after: `L741-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L741-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L741-L758) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L81-L93)

```diff
-     const kU = VU([0, 0, 0], [0, 0, 0], .07),
-       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
-       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
-       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
-   },
-   41635: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => DU
-     });
-     const qU = new WeakMap;
+     const OU = 1800,
+       TU = [{
+         transform: "scale(1)"
+       }, {
+         transform: "scale(1.12, 0.86)",
+         offset: .3
+       }, {
+         transform: "scale(0.96, 1.05)",
+         offset: .65
+       }, {
+         transform: "scale(1)"
+       }],
+       HU = [{
+         transform: "scale(1.3)"
+       }, {
+         transform: "scale(1)"
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L95-L96` → after: `L760-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L760-L771) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L95-L96)

```diff
-     function RU(UU, oU) {
-       return qU.set(UU, oU), UU
+     function wU(UU) {
+       let {
+         controller: uU
+       } = UU;
+       (0, qU.h)(oU, null), (0, aU.useEffect)(hU, []);
+       const FU = uU.getView();
+       return null === FU ? null : (0, iU.jsx)(LU.g, {
+         placement: "bottomLeft",
+         children: (0, iU.jsx)(YU, {
+           view: FU
+         })
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L100-L101` → after: `L775-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L775-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L775-L932) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L100-L101)

```diff
-       var oU;
-       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : null
+       let {
+         view: uU
+       } = UU;
+       const FU = (0, bU.b)(),
+         [tU, gU] = (0, aU.useState)([]),
+         pU = (0, aU.useRef)(null),
+         nU = (0, aU.useRef)(null),
+         NU = (0, aU.useRef)(null),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)([]),
+         WU = (0, aU.useRef)({
+           arrival: uU.arrival,
+           showToken: uU.showToken
+         }),
+         {
+           arrival: KU,
+ ... (142 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L103-L110` → after: `L934-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L934-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L934-L1020) · [Before (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L103-L110)

```diff
-   },
-   36505: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       d: () => RU,
-       e: () => TU
-     });
-     var qU = yU(1913);
+ 
+     function VU(UU) {
+       let {
+         shards: uU,
+         shardsPerItem: FU
+       } = UU;
+       return (0, iU.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: FU
+         }, ((UU, FU) => (0, iU.jsx)("span", {
+           className: xU()("GreenvilleBackpackShard", {
+             Filled: FU < uU
+           })
+         }, FU)))
+       })
+ ... (71 more added lines; see GitHub link above)
```
