# Changed — Bundle Modifications Report (Part 035 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `35 / 106` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L118-L125` → after: `L504-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/282.js#L504-L519) · [Before (L118-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/282.js#L118-L125)

```diff
-     function PI(II) {
-       if (!II.has("shaderPackPreset")) return;
-       if (null === (0, gI.m)(II)) throw new Error(`Unknown shaderPackPreset "${II.get("shaderPackPreset")}" - use ${gI.c.join(", ")}`);
-       const JI = DI(II);
-       if (II.has("shaderPackUrl") || void 0 !== JI) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JI ? "shaderPackUrl=" : `variants=${JI.trim()}`))
-     }
- 
-     function DI(II) {
+     function fO(OO, DO) {
+       if (OO >>> 8 !== 0 || DO >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let MO = 0;
+       for (let TO = 7; TO >= 0; TO--) MO = MO << 1 ^ 285 * (MO >>> 7), MO ^= (DO >>> TO & 1) * OO;
+       return MO
+     }
+ 
+     function NO(OO, DO) {
+       const {
+         ecc: MO = "L",
+         boostEcc: kO = !1,
+         minVersion: aO = 1,
+         maxVersion: QO = 40,
+         maskPattern: zO = -1,
+         border: EO = 1
+       } = DO || {}, XO = "string" === typeof OO ? "" === (pO = OO) ? [] : RO(pO) ? [sO(pO)] : jO(pO) ? [AO(pO)] : [UO(yO(pO))] : Array.isArray(OO) ? [UO(OO)] : void 0;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L127-L194` → after: `L521-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L521-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/282.js#L521-L582) · [Before (L127-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/282.js#L127-L194)

```diff
-       return (null !== (JI = II.get("variants")) && void 0 !== JI ? JI : "").split(",").find((II => II.trim().startsWith("liteShaderPack")))
-     }
- 
-     function LI(II) {
-       var JI;
-       const iI = II.get("shaderPackUrl"),
-         pI = null !== (JI = II.get("shaderPackMode")) && void 0 !== JI ? JI : "strict";
-       if (null === iI) {
-         if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(II) {
-           return "strict" === II || "allow" === II
-         }(pI)) throw new Error(`Unknown shaderPackMode "${pI}" - use strict or allow`);
-       const rI = DI(II);
- ... (52 more removed lines; see GitHub link above)
+       if (!XO) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof OO);
+       const wO = function(OO, DO) {
+           let MO, TO, uO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             aO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             QO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(LO <= uO && uO <= kO && kO <= gO) || aO < -1 || aO > 7) throw new RangeError("Invalid value");
+           for (MO = uO;; MO++) {
+             const SO = 8 * YO(MO, DO),
+               HO = eO(OO, MO);
+             if (HO <= SO) {
+               TO = HO;
+               break
+             }
+             if (MO >= kO) throw new RangeError("Data too long")
+           }
+ ... (46 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283, 284];
+ export const ids = [283];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L79` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L9825) · [Before (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L79)

```diff
-   38517: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       reportJsMainStall: () => gI,
-       resetJsMainStallReport: () => wI
-     });
-     var pI = iI(38524),
-       rI = iI(2462),
-       mI = iI(38528);
-     let EI = !1;
- 
-     function gI(II, JI, iI, gI) {
-       EI || (EI = !0, (0, rI.reportClientError)("wasm_load", (0, mI.c)(II, JI, iI, gI, (0, mI.e)()), "JS-mainStall", !0, pI.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function wI() {
-       EI = !1
- ... (60 more removed lines; see GitHub link above)
+   38593: function(OO) {
+     var DO;
+     "undefined" !== typeof self && self, DO = function() {
+       return function(OO) {
+         var DO = {};
+ 
+         function MO(TO) {
+           if (DO[TO]) return DO[TO].exports;
+           var SO = DO[TO] = {
+             i: TO,
+             l: !1,
+             exports: {}
+           };
+           return OO[TO].call(SO.exports, SO, SO.exports, MO), SO.l = !0, SO.exports
+         }
+         return MO.m = OO, MO.c = DO, MO.d = function(OO, DO, TO) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   38524: (II, JI, iI) => {
+   38604: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => mI,
-       reportCappedWasmFailure: () => wI,
-       reportUncappedWasmFailure: () => gI,
-       reportWasmCrash: () => rI,
-       reportWasmFailure: () => EI
+       PRESET_SOURCES: () => TO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L12-L34` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L38) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/284.js#L12-L34)

```diff
-     var pI = iI(2462);
- 
-     function rI(II) {
-       (0, pI.reportClientError)("wasm_load", II.message, II.code)
-     }
-     const mI = pI.MAX_ERRORS_PER_VISIT - 4;
- 
-     function EI(II, JI, iI, rI) {
-       (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
-         context: rI
-       })
-     }
- 
-     function gI(II, JI, iI, rI) {
-       (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
-         context: rI
- ... (7 more removed lines; see GitHub link above)
+     const TO = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285, 298];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   39272: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => uI
+   38608: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       harnessPackFiles: () => IO,
+       harnessPresetPack: () => uO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L11354` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L9) · [Before (L8-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L11354)

```diff
-     var pI = iI(1015),
-       rI = iI(2358),
-       mI = iI(2771),
-       EI = iI(1566),
-       gI = iI(4936),
-       wI = iI(1453);
- 
-     function MI() {
-       return (0, gI.b)(pI.L, null !== rI.appBridge.appHello && null === (0, mI.appHelloStore)())
-     }
- 
-     function uI() {
-       const {
-         t: II
-       } = (0, EI.D)();
-       return MI() ? (0, wI.jsx)("div", {
- ... (11331 more removed lines; see GitHub link above)
+     const TO = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L11356-L11537` → after: `L11-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L11-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L11-L50) · [Before (L11356-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L11356-L11537)

```diff
-       try {
-         if (!1 === zI || BI) return {
-           ok: !1,
-           reason: "disabled"
-         };
-         const iI = {
-             ...II,
-             text: II.text.trim(),
-             files: [...II.files]
-           },
-           pI = uJ(iI, MJ());
-         if (null !== pI) return {
-           ok: !1,
-           reason: "refused",
-           refusal: pI
-         };
- ... (166 more removed lines; see GitHub link above)
+       return [{
+         path: "pack.wgsl",
+         source: (await OO).default
+       }]
+     }
+     const HO = {
+       water: () => SO(Promise.resolve().then((function() {
+         var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw OO.code = "MODULE_NOT_FOUND", OO
+       }))),
+       sway: () => SO(Promise.resolve().then((function() {
+         var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw OO.code = "MODULE_NOT_FOUND", OO
+       }))),
+       crack: () => SO(Promise.resolve().then((function() {
+         var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L11614-L11794` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L55-L58) · [Before (L11614-L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L11614-L11794)

```diff
-       return wI[II]
-     }
- 
-     function uI(II) {
-       return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function xI(II, JI, iI) {
-       return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
-         retries: 3
-       }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
-         outcome: "failed",
-         failure: uI(II)
-       })))
-     }
- 
- ... (165 more removed lines; see GitHub link above)
+       return "swizzle" === OO ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: TO
+       }]) : HO[OO]()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L11797-L12110` → after: `L61-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L61-L67) · [Before (L11797-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L11797-L12110)

```diff
-       try {
-         const II = wI(),
-           JI = navigator.gpu;
-         if (void 0 === II || void 0 === JI) return !1;
-         const iI = await (0, mI.i)(JI, {
-           seed: !1,
-           compatibility: II
-         });
-         return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
-       } catch (II) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
-       }
-     }
-   },
-   39130: (II, JI, iI) => {
-     iI.d(JI, {
- ... (298 more removed lines; see GitHub link above)
+       const [{
+         checkShaderPackPreset: OO
+       }, {
+         loadShaderPackPreset: DO,
+         toStoredPreset: TO
+       }] = await Promise.all([MO.e(286).then((() => MO(38610))), MO.e(196).then((() => MO(10088)))]);
+       return OO(new URLSearchParams(location.search)), TO(await DO("low"), null, "low")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L12112-L12120` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/285.js#L69) · [Before (L12112-L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/285.js#L12112-L12120)

```diff
-   },
-   39027: () => {},
-   38995: () => {},
-   39300: () => {},
-   38682: () => {},
-   38786: () => {},
-   38804: () => {},
-   39164: () => {},
-   38915: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   38668: (II, JI, iI) => {
+   38610: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       coreDevTools: () => rI,
-       devTools: () => mI
+       RENDERER_STORAGE_KEY: () => kO,
+       checkShaderPackPreset: () => EO,
+       parseHarnessParams: () => QO,
+       parseShaderPack: () => xO,
+       sceneWithWorldParams: () => wO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L9-L22` → after: `L12-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L12-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L92) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L9-L22)

```diff
-     var pI = iI(1689);
-     const rI = {
-       tools: iI(38673).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
+     const TO = 72e4,
+       SO = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
+ 
+     function HO(OO) {
+       if (null === OO) return null;
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L24-L27` → after: `L94-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L94-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L94-L136) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L24-L27)

```diff
-     };
-     const mI = new class {
-       constructor() {
-         this.host = rI
+     }
+ 
+     function LO(OO) {
+       if (null === OO) return null;
+       const DO = Number(OO);
+       if ("" === OO || !Number.isFinite(DO) || DO <= 0 || DO > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${OO}"`);
+       return DO
+     }
+ 
+     function gO(OO, DO, MO) {
+       const TO = OO.get(DO);
+       if (null === TO) return null;
+       if ("lite" !== MO) throw new Error(`${DO}= needs renderer=lite: shader packs run on Lite only`);
+       const SO = Number(TO);
+       if ("" === TO || !Number.isFinite(SO) || SO < 0) throw new Error(`Expected ${DO}= in seconds, 0 or more, got "${TO}"`);
+       return SO
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L29-L30` → after: `L138-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L138-L146) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L29-L30)

```diff
-       setHost(II) {
-         this.host = null !== II && void 0 !== II ? II : rI
+       if ("lite" !== OO.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(OO) {
+           return "strict" === OO || "allow" === OO
+         }(TO)) throw new Error(`Unknown shaderPackMode "${TO}" - use strict or allow`);
+       const SO = PO(OO);
+       if (void 0 !== SO) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${SO.trim()}`);
+       return {
+         url: MO,
+         mode: TO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L32-L33` → after: `L148-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L148-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L148-L158) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L32-L33)

```diff
-       supports(II) {
-         return this.host.tools.has(II)
+     }
+     const XO = [2, 10],
+       pO = [2, 3];
+ 
+     function wO(OO, DO) {
+       var MO, TO, SO, HO;
+       const IO = DO.worldDistance;
+       if (null !== IO) {
+         if ("worldgen" !== OO.qL.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${OO.name}'s world is ${OO.qL.type}`);
+         const [DO, MO] = IO, [TO, SO] = XO, [HO, uO] = pO;
+         if (DO < TO || DO > SO || MO < HO || MO > uO) throw new Error(`worldDistance=${DO},${MO} is outside the client's clamp (horizontal ${TO}-${SO}, vertical ${HO}-${uO})`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L35-L36` → after: `L160-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L160-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L160-L168) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L35-L36)

```diff
-       downloadScene(II, JI) {
-         return this.host.downloadScene(II, JI)
+       return "worldgen" !== OO.qL.type || null === DO.worldSeed && null === DO.worldCenter && null === IO ? OO : {
+         ...OO,
+         qL: {
+           ...OO.qL,
+           seed: null !== (MO = DO.worldSeed) && void 0 !== MO ? MO : OO.qL.seed,
+           center: null !== (TO = DO.worldCenter) && void 0 !== TO ? TO : OO.qL.center,
+           horizontalDistance: null !== (SO = null === IO || void 0 === IO ? void 0 : IO[0]) && void 0 !== SO ? SO : OO.qL.horizontalDistance,
+           verticalDistance: null !== (HO = null === IO || void 0 === IO ? void 0 : IO[1]) && void 0 !== HO ? HO : OO.qL.verticalDistance
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L38-L50` → after: `L170-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L170-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/286.js#L170-L195) · [Before (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/286.js#L38-L50)

```diff
-       setAmbientLightIntensity(II) {
-         return this.host.setAmbientLightIntensity(II)
-       }
-       capturePhoto(II, JI, iI) {
-         return this.host.capturePhoto(II, JI, iI)
-       }
-       snapshotNextFrame() {
-         return this.host.snapshotNextFrame()
-       }
-     };
-     (0, pI.Q)((() => {
-       mI.setHost(rI)
-     }))
+     }
+ 
+     function CO(OO) {
+       if (null === OO) return null;
+       const DO = Number(OO);
+       if (!Number.isInteger(DO) || DO <= 0) throw new Error(`Expected a positive integer, got "${OO}"`);
+       return DO
+     }
+ 
+     function ZO(OO) {
+       if (null === OO) return null;
+       const DO = OO.split(",").map(Number);
+       if (3 !== DO.length || DO.some((OO => !Number.isFinite(OO)))) throw new Error(`Expected x,y,z, got "${OO}"`);
+       return [DO[0], DO[1], DO[2]]
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287, 288];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   38673: (II, JI, iI) => {
+   38622: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       reportJsMainStall: () => uO,
+       resetJsMainStallReport: () => kO
+     });
+     var TO = MO(38625),
+       SO = MO(2386),
+       HO = MO(38634);
+     let IO = !1;
+ 
+     function uO(OO, DO, MO, uO) {
+       IO || (IO = !0, (0, SO.reportClientError)("wasm_load", (0, HO.d)(OO, DO, MO, uO, (0, HO.e)()), "JS-mainStall", !0, TO.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function kO() {
+       IO = !1
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L24-L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L6)

```diff
-       d: () => pI
+       d: () => IO,
+       e: () => HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8` → after: `L27-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L27-L38) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L8)

```diff
-     const pI = new Set(["chunkBorders"])
+     var TO = MO(901),
+       SO = MO(38638);
+ 
+     function HO() {
+       var OO;
+       return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
+     }
+ 
+     function IO(OO, DO, MO, TO, HO) {
+       const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
+       return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L10` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L40) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L10)

```diff
-   38668: (II, JI, iI) => {
+   38625: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L12-L13` → after: `L42-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L42-L46) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L12-L13)

```diff
-       coreDevTools: () => rI,
-       devTools: () => mI
+       CAPPED_COUNTS_VISIT_CAP: () => HO,
+       reportCappedWasmFailure: () => kO,
+       reportUncappedWasmFailure: () => uO,
+       reportWasmCrash: () => SO,
+       reportWasmFailure: () => IO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L15-L56` → after: `L48-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L48-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/287.js#L48-L79) · [Before (L15-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/287.js#L15-L56)

```diff
-     var pI = iI(1689);
-     const rI = {
-       tools: iI(38673).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
- ... (26 more removed lines; see GitHub link above)
+     var TO = MO(2386);
+ 
+     function SO(OO) {
+       (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
+     }
+     const HO = TO.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function IO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
+         context: SO
+       })
+     }
+ 
+     function uO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
+         context: SO
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   42109: (II, JI, iI) => {
+   38625: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => YI,
-       isOnboardingShort: () => RI,
-       showOnboardingPopup: () => QI
+       CAPPED_COUNTS_VISIT_CAP: () => HO,
+       reportCappedWasmFailure: () => kO,
+       reportUncappedWasmFailure: () => uO,
+       reportWasmCrash: () => SO,
+       reportWasmFailure: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L32` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L12) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L32)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(1566),
-       gI = iI(1658),
-       wI = iI(1857),
-       MI = iI(2976),
-       uI = iI(2008),
-       xI = iI(1674),
-       kI = iI(1182),
-       eI = iI(6781),
-       PI = iI(2129),
-       DI = iI(468),
-       LI = iI(2123),
-       XI = iI(3366),
-       HI = iI(1488),
- ... (7 more removed lines; see GitHub link above)
+     var TO = MO(2386);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L35-L53` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L15) · [Before (L35-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L35-L53)

```diff
-       let {
-         open: JI,
-         onToggle: iI
-       } = II;
-       const {
-         t: pI
-       } = (0, EI.D)();
-       return (0, cI.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": JI,
-         "aria-controls": JI ? nI : void 0,
-         onClick: () => {
-           JI || (0, eI.g)("more"), iI()
-         },
-         children: [pI("homePage:onboardingMoreOptions"), (0, cI.jsx)(yI.d, {
- ... (3 more removed lines; see GitHub link above)
+       (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L55-L58` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L17) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L55-L58)

```diff
-     const FI = Object.entries(PI.d).filter((II => {
-       let [, JI] = II;
-       return "default" === JI.cosmeticPack
-     }));
+     const HO = TO.MAX_ERRORS_PER_VISIT - 4;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L60-L129` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L19-L21) · [Before (L60-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L60-L129)

```diff
-     function NI(II) {
-       return LI.d.default.colourGroups[II].colours.map(((II, JI) => {
-         let {
-           rbg: iI,
-           order: pI
-         } = II;
-         return {
-           rbg: iI,
-           order: pI,
-           index: JI
-         }
-       })).sort(((II, JI) => II.order - JI.order))
-     }
-     const AI = NI("eyes"),
-       VI = NI("skin");
- 
- ... (54 more removed lines; see GitHub link above)
+     function IO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
+         context: SO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L133-L507` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L25-L27) · [Before (L133-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L133-L507)

```diff
-     function jI(II) {
-       let {
-         moreOptions: JI,
-         onToggleMoreOptions: iI,
-         moreOptionsBelowPresets: rI
-       } = II;
-       const {
-         t: gI
-       } = (0, EI.D)(), {
-         userContext: wI,
-         isUserContextUpdating: MI
-       } = (0, KI.b)(), [, uI] = (0, pI.useReducer)((II => II + 1), 0), xI = (0, pI.useRef)({}), kI = (0, pI.useRef)(null), PI = (0, pI.useRef)({}), LI = (0, ZI.b)(), XI = {
-         ...wI.getPlayerCosmetics(),
-         ...kI.current
-       }, yI = (0, pI.useRef)(null);
-       (0, pI.useEffect)((() => {
- ... (359 more removed lines; see GitHub link above)
+     function uO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
+         context: SO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L511-L615` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/288.js#L31-L33) · [Before (L511-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/288.js#L511-L615)

```diff
-     function UI(II) {
-       let {
-         onFinish: JI,
-         doneRef: iI
-       } = II;
-       const {
-         t: rI
-       } = (0, EI.D)(), [wI, MI] = (0, pI.useState)(!1), PI = (0, pI.useRef)(!1), DI = OI((() => {
-         JI(PI.current)
-       })), LI = II => {
-         PI.current = II, MI(II), DI.submit()
-       };
-       (0, pI.useEffect)((() => {
-         !DI.busy && wI && MI(!1)
-       }), [DI.busy, wI]);
-       const XI = DI.busy ? wI ? "signIn" : "done" : null,
- ... (89 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
+         context: SO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   38759: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => WI
+   38762: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       coreDevTools: () => SO,
+       devTools: () => HO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L9-L22) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L51)

```diff
-     var pI = iI(66),
-       rI = iI(38774),
-       mI = iI(12),
-       EI = iI(1566),
-       gI = iI(4752),
-       wI = iI(7304),
-       MI = iI(2014),
-       uI = iI(2985),
-       xI = iI(2021),
-       kI = iI(4334),
-       eI = iI(2008),
-       PI = iI(1674),
-       DI = iI(2346),
-       LI = iI(2987),
-       XI = iI(3028),
-       HI = iI(1481),
- ... (28 more removed lines; see GitHub link above)
+     var TO = MO(1624);
+     const SO = {
+       tools: MO(38766).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L24-L27) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L53-L65)

```diff
-       try {
-         rI = await II(KI.e, {
-           code: iI,
-           trafficCode: pI
-         })
-       } catch (EI) {
-         return EI instanceof qI.b && 435 === EI.httpCode && EI.errorMessageForUser === KI.i ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", EI), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const HO = new class {
+       constructor() {
+         this.host = SO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L29-L30) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L67-L198)

```diff
-       const mI = function(II) {
-         if ("object" !== typeof II || null === II) return null;
-         const JI = II;
-         if (!0 === JI.ok) {
-           if ("number" !== typeof JI.gems || "number" !== typeof JI.balance) return null;
-           const II = {
-             ok: !0,
-             gems: JI.gems,
-             balance: JI.balance
-           };
-           return !0 === JI.alreadyRedeemed ? {
-             ...II,
-             alreadyRedeemed: !0
-           } : II
-         }
-         if (!1 !== JI.ok || "string" !== typeof JI.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(OO) {
+         this.host = null !== OO && void 0 !== OO ? OO : SO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L32-L33) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L200-L298)

```diff
-       const JJ = dI && (0, NI.jsx)("div", {
-           className: ("notYetRedeemable" === dI.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, FI.c)(KI, dI)
-         }),
-         iJ = (0, NI.jsx)(LI.c, {
-           disabled: SI,
-           onClick: () => {
-             aI(null), tI({
-               kind: "enter"
-             })
-           },
-           children: KI("giftCardRedeem:changeCode")
-         });
-       if ("done" === sI.kind) return (0, NI.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, NI.jsx)(MI.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(OO) {
+         return this.host.tools.has(OO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L35-L36) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L300-L397)

```diff
-       const pJ = null !== vI && vI !== OI,
-         rJ = () => {
-           pJ && (aI(null), tI({
-             kind: "confirm"
-           }))
-         };
-       return (0, NI.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, NI.jsx)(PI.b, {
-           children: KI("giftCardRedeem:title")
-         }), (0, NI.jsx)(DI.e, {
-           className: "GiftCardRedeemInput",
-           domRef: UI,
-           defaultValue: oI,
-           placeholderText: KI("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(OO, DO) {
+         return this.host.downloadScene(OO, DO)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/289.js#L38-L50) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/289.js#L399-L446)

```diff
-     }
- 
-     function gI(II) {
-       return "invalid" === II.reason || "notYetRedeemable" === II.reason
-     }
-   },
-   38764: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => rI,
-       e: () => pI,
-       i: () => mI,
-       j: () => gI,
-       k: () => EI
-     });
-     const pI = "/index/gift-cards/redeem",
-       rI = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(OO) {
+         return this.host.setAmbientLightIntensity(OO)
+       }
+       capturePhoto(OO, DO, MO) {
+         return this.host.capturePhoto(OO, DO, MO)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, TO.Z)((() => {
+       HO.setHost(SO)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [290];
+ export const ids = [289, 290];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   38882: (II, JI, iI) => {
+   38766: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L16)

```diff
-       c: () => uJ,
-       e: () => WJ,
-       i: () => lJ,
-       k: () => UJ,
-       n: () => zJ,
-       r: () => FJ,
-       s: () => VJ,
-       v: () => bJ,
-       z: () => jJ,
-       C: () => vJ,
-       D: () => GJ
+       c: () => TO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L18-L38` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L28) · [Before (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L18-L38)

```diff
-     var pI = iI(991),
-       rI = iI(12),
-       mI = iI(114),
-       EI = iI(2228),
-       gI = iI(6994),
-       wI = iI(5931),
-       MI = iI(5939),
-       uI = iI(6087),
-       xI = iI(6085),
-       kI = iI(32);
-     const {
-       windows: eI,
-       target: PI,
-       stepDown: DI,
-       stepUp: LI,
-       noGain: XI,
- ... (5 more removed lines; see GitHub link above)
+     const TO = new Set(["chunkBorders"])
+   },
+   38762: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       coreDevTools: () => SO,
+       devTools: () => HO
+     });
+     var TO = MO(1624);
+     const SO = {
+       tools: MO(38766).c,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L40-L373` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L30) · [Before (L40-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L40-L373)

```diff
-       frame(II, JI) {
-         const iI = II - this.lastMs;
-         this.lastMs = II;
-         const pI = function(II) {
-           if (II <= 0 || II > 100) return -1;
-           if (II <= qI) return 0;
-           if (II >= hI && II <= ZI) return 1;
-           return II >= KI && II <= yI ? 2 : -1
-         }(iI);
-         0 === pI && 2 === this.runBand && JI && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), pI !== this.runBand && (this.runBand = pI, this.runLength = 0), pI < 0 || ++this.runLength < 3 || (0 === … [truncated]
-       }
-       hz() {
-         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
-       }
-     }
- 
- ... (318 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L376` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L33) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L376)

```diff
-         this.sent = new Set, this.governorSent = 0
+         this.host = SO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L378-L380` → after: `L35-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L35-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L35-L51) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L378-L380)

```diff
-       take(II) {
-         const JI = !sI.includes(II);
-         return !(this.sent.has(II) || JI && this.governorSent >= 3) && (this.sent.add(II), JI && this.governorSent++, !0)
+       setHost(OO) {
+         this.host = null !== OO && void 0 !== OO ? OO : SO
+       }
+       supports(OO) {
+         return this.host.tools.has(OO)
+       }
+       downloadScene(OO, DO) {
+         return this.host.downloadScene(OO, DO)
+       }
+       setAmbientLightIntensity(OO) {
+         return this.host.setAmbientLightIntensity(OO)
+       }
+       capturePhoto(OO, DO, MO) {
+         return this.host.capturePhoto(OO, DO, MO)
+       }
+       snapshotNextFrame() {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L871` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/290.js#L54-L56) · [Before (L383-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/290.js#L383-L871)

```diff
-     var YI = iI(38888),
-       RI = iI(3174),
-       QI = iI(6145),
-       UI = iI(6964);
-     const lI = "autoGraphics",
-       vI = "autoGraphicsProbe",
-       zI = 6048e5,
-       BI = "startScale";
- 
-     function IJ() {
-       return (0, wI.H)(rI.d.get("clientEscMenuOptions").pixelScale) * (0, wI.C)()
-     }
- 
-     function JJ() {
-       const II = IJ(),
-         JI = (0, wI.p)(II);
- ... (473 more removed lines; see GitHub link above)
+     (0, TO.Z)((() => {
+       HO.setHost(SO)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L50` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L8) · [Before (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L50)

```diff
-   41798: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => pI,
-       f: () => rI
-     });
-     const pI = "renderer",
-       rI = "bloxdRenderer"
-   },
-   41789: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => ei,
-       f: () => Xi,
-       g: () => cJ,
-       j: () => oJ,
-       k: () => jJ,
-       l: () => gi,
- ... (31 more removed lines; see GitHub link above)
+   41694: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       isMoreOptionsInFooter: () => FO,
+       isOnboardingShort: () => tO,
+       showOnboardingPopup: () => oO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L52-L333` → after: `L10-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L10-L32) · [Before (L52-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L52-L333)

```diff
-     var pI = iI(866),
-       rI = iI(453),
-       mI = iI(986),
-       EI = iI(991),
-       gI = iI(12),
-       wI = iI(1746),
-       MI = iI(1702),
-       uI = iI(7026),
-       xI = iI(41798),
-       kI = iI(5848),
-       eI = iI(114),
-       PI = iI(853),
-       DI = iI(870),
-       LI = iI(1051),
-       XI = iI(32),
-       HI = iI(1042),
- ... (266 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1583),
+       kO = MO(1804),
+       aO = MO(2895),
+       QO = MO(1940),
+       LO = MO(1602),
+       gO = MO(1109),
+       zO = MO(6706),
+       EO = MO(2048),
+       PO = MO(390),
+       xO = MO(2042),
+       XO = MO(3269),
+       pO = MO(1415),
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L336-L351` → after: `L35-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L35-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L35-L53) · [Before (L336-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L336-L351)

```diff
-       return II.includes("Web page caused context loss and was blocked")
-     }
- 
-     function mJ() {
-       const II = document.createElement("canvas");
-       let JI = "";
-       II.addEventListener("webglcontextcreationerror", (II => {
-         JI = II.statusMessage
-       }));
-       try {
-         var iI, pI;
-         null === (iI = II.getContext("webgl")) || void 0 === iI || null === (pI = iI.getExtension("WEBGL_lose_context")) || void 0 === pI || pI.loseContext()
-       } catch (rI) {
-         return String(rI)
-       }
-       return JI
+       let {
+         open: DO,
+         onToggle: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, IO.E)();
+       return (0, sO.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": DO,
+         "aria-controls": DO ? AO : void 0,
+         onClick: () => {
+           DO || (0, zO.i)("more"), MO()
+         },
+         children: [TO("homePage:onboardingMoreOptions"), (0, sO.jsx)(UO.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L355-L390` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L61-L71) · [Before (L355-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L355-L390)

```diff
-       let JI;
-       try {
-         JI = II.getContext("webgl", {
-           powerPreference: CI.d
-         })
-       } catch {
-         JI = null
-       }
-       if (null === JI) return null;
-       let iI = null;
-       try {
-         const II = JI.getParameter(JI.MAX_TEXTURE_SIZE);
-         iI = "number" === typeof II && II > 0 ? II : null
-       } catch {
-         iI = null
-       }
- ... (20 more removed lines; see GitHub link above)
+       return xO.c.default.colourGroups[OO].colours.map(((OO, DO) => {
+         let {
+           rbg: MO,
+           order: TO
+         } = OO;
+         return {
+           rbg: MO,
+           order: TO,
+           index: DO
+         }
+       })).sort(((OO, DO) => OO.order - DO.order))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L392-L399` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L73-L74) · [Before (L392-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L392-L399)

```diff
-     const LJ = new Map([
-       ["1636", ["gcn-5"]],
-       ["1638", ["gcn-5"]],
-       ["164c", ["rdna-2", "gcn-5"]],
-       ["15e7", ["rdna-2", "gcn-5"]]
-     ]);
-     const XJ = 2,
-       HJ = new Set(["powervr_rogue"]);
+     const yO = eO("eyes"),
+       iO = eO("skin");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L402-L408` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L77-L80) · [Before (L402-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L402-L408)

```diff
-       if ("chrome_os" !== II) return !1;
-       const iI = JI();
-       return null !== iI && HJ.has((0, EI.j)(iI.vendor, iI.renderer))
-     }
- 
-     function hJ(II) {
-       return kJ.has(II)
+       var MO;
+       if (void 0 === DO || "default" !== (null === (MO = (0, XO.e)(OO, DO)) || void 0 === MO ? void 0 : MO.cosmeticPack)) return null;
+       const TO = (0, XO.d)(DO);
+       return TO && [TO[0], Number(TO[1])]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L412-L417` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L84) · [Before (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L412-L417)

```diff
-       if ("android_qualcomm" === II && JI === uJ && "mobileAndroid" === iI) return "adreno6_webgl2";
-       if (!gJ.has(II)) return null;
-       if ("android_arm" === II && JI === MJ) return "bifrost_webgl2";
-       if ("chromeos_intel" === II) return "cros_intel_webgl2";
-       const pI = "windows_intel_low" === II ? xJ.get(JI) : void 0;
-       return void 0 !== pI ? pI : "android_arm" === II && JI === wJ && "mobileAndroid" !== iI ? "webgpu_default" : "webgl_default"
+       return `${OO}_${DO}_${MO}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L421-L427` → after: `L88-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L88-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L88-L130) · [Before (L421-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L421-L427)

```diff
-       return AJ((() => {
-         var JI, iI, pI, rI;
-         const gI = null !== (JI = null === (iI = II.info) || void 0 === iI ? void 0 : iI.vendor) && void 0 !== JI ? JI : "";
-         return "windows" === (0, eI.getOperatingSystem)() && "" !== gI && "intel" !== (0, eI.normaliseGpuVendor)(gI) ? null : ((0, eI.seedGpuVendor)(gI), (0, KI.n)() ? "webgl_default" : ZJ((0, mI.g)(), function(II, JI, iI) {
-           return iI !== MJ || "" !== II && !(0, EI.k)(II, MJ) ? (0, EI.i)(II, JI) : MJ
-         }(gI, null !== (pI = null === (rI = II.info) || void 0 === rI ? void 0 : rI.architecture) && void 0 !== pI ? pI : "", (0, EI.n)()), DI.siteUsed))
-       }))
+       let {
+         label: DO,
+         colours: MO,
+         picked: TO,
+         onPick: SO
+       } = OO;
+       const {
+         t: uO
+       } = (0, IO.E)();
+       return (0, sO.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, sO.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: DO
+         }), (0, sO.jsx)("div", {
+           className: "OnboardingSwatches",
+ ... (27 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L431` → after: `L134-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L134-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L134-L148) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L431)

```diff
-       return AJ((() => {
+       let {
+         moreOptions: DO,
+         onToggleMoreOptions: MO,
+         moreOptionsBelowPresets: SO
+       } = OO;
+       const {
+         t: uO
+       } = (0, IO.E)(), {
+         userContext: kO,
+         isUserContextUpdating: aO
+       } = (0, KO.d)(), [, QO] = (0, TO.useReducer)((OO => OO + 1), 0), LO = (0, TO.useRef)({}), gO = (0, TO.useRef)(null), EO = (0, TO.useRef)({}), xO = (0, ZO.b)(), XO = {
+         ...kO.getPlayerCosmetics(),
+         ...gO.current
+       }, UO = (0, TO.useRef)(null);
+       (0, TO.useEffect)((() => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L433-L494` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L150-L155) · [Before (L433-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L433-L494)

```diff
-         const iI = function(II, JI, iI) {
-           const pI = JI.architecture.toLowerCase(),
-             rI = II => "" === pI || II.includes(pI);
-           if ("windows" !== II || "amd" !== (0, eI.normaliseGpuVendor)(JI.vendor) || ![...LJ.values()].some(rI)) return !1;
-           const EI = iI(),
-             gI = null === EI ? void 0 : (0, mI.n)(EI.renderer),
-             wI = void 0 === gI ? void 0 : LJ.get(gI);
-           return void 0 !== wI && rI(wI)
-         }(null !== (JI = (0, eI.pageOperatingSystem)()) && void 0 !== JI ? JI : "other", II, (() => {
-           var II;
-           return null !== (II = (0, CI.l)()) && void 0 !== II ? II : (0, CI.x)()
-         }));
-         if (!iI) return null;
-         const rI = PI.c.vega_igpu_webgpu_v1;
-         return "vega_webgl2" !== rI && pI.rb.has(rI) ? "vega_webgl2" : rI
-       }))
- ... (46 more removed lines; see GitHub link above)
+         DO && (null === (OO = UO.current) || void 0 === OO || OO.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [DO]);
+       const eO = (OO, DO) => {
+           (0, wO.c)(OO, Object.entries(DO)), xO.current ? QO() : OO.publishUpdateIfCurrent()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L496-L500` → after: `L157-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L157-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L157-L178) · [Before (L496-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L496-L500)

```diff
-         gpuClassOnWebGl: II => (0, ZI.c)(II),
-         webGlDefaultFamily: II => {
-           var JI;
-           const iI = (0, EI.i)(II.vendor, II.architecture);
-           return DJ(null !== (JI = (0, eI.pageOperatingSystem)()) && void 0 !== JI ? JI : "other", iI) || "vega_webgl2" === yJ(II)
+         NO = function(OO) {
+           let {
+             isDefault: DO = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const MO = {
+             ...!aO && kO.isLoggedIn() ? EO.current : gO.current,
+             ...OO
+           };
+           if (!aO) return gO.current = null, EO.current = {}, void eO(kO, MO);
+           gO.current = MO, DO || (EO.current = {
+             ...EO.current,
+             ...OO
+           }), QO(), pO.userContextManager.getCurrentUserContext().then((OO => {
+             if (gO.current !== MO) return;
+             gO.current = null;
+             const DO = EO.current;
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L502-L514` → after: `L180-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L180-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L180-L247) · [Before (L502-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L502-L514)

```diff
-         storeWebGlDefaultFamilyVerdict: II => {
-           XI.g.setItem(qI.S, II);
-           const JI = VJ((() => {
-             if ("chrome_os" !== (0, eI.pageOperatingSystem)()) return !1;
-             const JI = XI.g.getItem(qI.G),
-               iI = (0, CI.j)();
-             return (0, hI.f)({
-               gpuClass: (0, mI.g)(),
-               webGpuSettingOn: !0 === XI.g.getItem(rI.Nc),
-               classVerdict: JI,
-               classVerdictOnWebGl: (0, ZI.c)(JI),
-               familyVerdictOnWebGl: II,
-               adapterFamily: null === iI ? null : (0, EI.i)(iI.vendor, iI.architecture)
+         lO = (0, TO.useRef)(!1);
+       (0, TO.useEffect)((() => {
+         lO.current || (lO.current = !0, !aO && kO.isLoggedIn() || NO((0, PO.kc)(jO)[1].cosmetics, {
+           isDefault: !0
+         }))
+       }), []), (0, TO.useEffect)((() => () => {
+         kO.publishUpdateIfCurrent()
+       }), [kO]);
+       const dO = YO("eyes", XO.eyes),
+         qO = YO("skin", XO.skin);
+       return (0, sO.jsxs)(sO.Fragment, {
+         children: [(0, sO.jsx)("div", {
+           className: "OnboardingPresets",
+           children: jO.map(((OO, DO) => {
+             let [MO, {
+               cosmetics: TO
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L516-L606` → after: `L249-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L249-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L249-L276) · [Before (L516-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L516-L606)

```diff
-           }));
-           (0, hI.j)(JI)
-         },
-         vegaWebGpuArm: yJ,
-         storeOldIntelSeen: nI.c,
-         oldIntelDefault: () => (0, nI.e)(),
-         oldIntelDrawCheck: BI,
-         drawsIndirect: (II, JI) => !0 !== AJ((() => JI ? TJ(II) : SJ(II, window.location.search))),
-         oldIntelPassDirect: nI.f,
-         drawCheckAsked: zI,
-         override: () => {
-           var II, JI;
-           const iI = NJ();
-           return CJ ??= null !== (II = null === iI || void 0 === iI ? void 0 : iI.from) && void 0 !== II ? II : null, null !== (JI = null === iI || void 0 === iI ? void 0 : iI.asked) && void 0 !== JI ? JI : null
-         },
-         claimed: () => {
- ... (75 more removed lines; see GitHub link above)
+           }), (0, sO.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, sO.jsx)(fO, {
+               label: uO("homePage:onboardingEyeColour"),
+               colours: yO,
+               picked: null === dO || void 0 === dO ? void 0 : dO[1],
+               onPick: OO => {
+                 var DO;
+                 (0, zO.i)("eyes"), LO.current.eyes = OO, NO({
+                   eyes: WO("eyes", null !== (DO = null === dO || void 0 === dO ? void 0 : dO[0]) && void 0 !== DO ? DO : "0", OO)
+                 })
+               }
+             }), (0, sO.jsx)(fO, {
+               label: uO("homePage:onboardingSkinColour"),
+               colours: iO,
+               picked: null === qO || void 0 === qO ? void 0 : qO[1],
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L711-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L280-L283) · [Before (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L711-L713)

```diff
-         intelGen9: pI,
-         webGlArm: rI,
-         webGlDefaultFamily: mI
+         disabled: DO,
+         loading: MO,
+         onPress: TO,
+         held: SO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L715-L723` → after: `L285-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L285-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L285-L312) · [Before (L715-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L715-L723)

```diff
-       return "default" !== II ? null : pI && iI.intelGen9OnWebGl() ? "intel_gen9" : null !== rI && iI.gpuClassOnWebGl(rI) ? "gpu_class_webgl" : mI ? "gpu_wasm_arm" : null
-     }
- 
-     function oJ(II, JI) {
-       let {
-         source: iI
-       } = JI;
-       return "pack" === iI || "claim" === iI ? void 0 : (0, oI.k)(iI, II.defaultCompatibility)
-     }
+       const {
+         t: uO
+       } = (0, IO.E)();
+       return (0, sO.jsxs)("div", {
+         className: HO()("OnboardingSignIn", {
+           OnboardingSignInHeld: SO
+         }),
+         "aria-hidden": SO || void 0,
+         children: [(0, sO.jsx)(UO.b, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, sO.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: uO("appPrompts:signInTitleOptional")
+         }), (0, sO.jsx)(QO.f, {
+           className: "OnboardingSignInButton",
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L726-L791` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L315-L328) · [Before (L726-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L726-L791)

```diff
-       const JI = II.override(),
-         iI = II.webGpuSetting(),
-         pI = null === JI && !0 !== iI && II.jk(),
-         rI = null !== JI || null !== iI || pI ? null : II.claimed(),
-         mI = null !== JI ? "override" : !0 === iI ? "setting" : pI ? "pack" : !1 === iI ? "setting" : null !== rI ? "claim" : "default",
-         EI = function(II) {
-           return "override" === II || "setting" === II
-         }(mI);
-       if ("webgl" === JI || "webgl1" === JI || "webgl" === rI || "setting" === mI && !1 === iI) return {
-         source: mI,
-         asked: EI,
-         refused: "not_requested"
-       };
-       if (!II.gpu) return {
-         source: mI,
-         asked: EI,
- ... (50 more removed lines; see GitHub link above)
+       const {
+         t: DO
+       } = (0, IO.E)(), {
+         userContext: MO,
+         isUserContextUpdating: SO
+       } = (0, KO.d)(), HO = SO ? null : MO.getPlayerName(), uO = (0, TO.useRef)(null), [kO, aO] = (0, TO.useState)((() => null === HO ? (0, hO.e)() : null)), [LO, gO] = (0, TO.useState)(null), [EO, PO] = (0, TO.useState)(!1), [xO, XO] = (0, TO.useState)(!1), pO = (0, TO.useRef)(" … [truncated]
+         uO.current && (uO.current.value = OO), aO(OO)
+       }, iO = (0, TO.useRef)(!1);
+       (0, TO.useEffect)((() => {
+         var OO, DO;
+         !xO && iO.current && (iO.current = !1, null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
+       }), [xO]);
+       const YO = (0, TO.useRef)(null);
+       (0, TO.useEffect)((() => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L793-L896` → after: `L330-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L330-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L330-L386) · [Before (L793-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L793-L896)

```diff
-         const II = await (0, VI.i)(iI.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async II => (null !== II && await (0, FI.e)(II), II))), Pi, `the low-power requestAdapter didn't settle in ${Pi/1e3} s`);
-         return (0, qI.r)(null !== (mI = null === II || void 0 === II ? void 0 : II.info) && void 0 !== mI ? mI : {}, pI)
-       } catch (EI) {
-         return EI instanceof VI.d
-       }
-     }
- 
-     function aJ(II, JI, iI) {
-       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eI.pageOperatingSystem)();
-       if ("webgpu" !== II.backend) return !1;
-       const rI = Ji(II, JI, "terrainFetch", "texture", "storage");
-       return null !== rI ? rI : null !== II.adapter && ((0, qI.m)(II.adapter, iI) || (0, qI.k)(II.adapter, pI))
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+         null !== LO && (null === (OO = YO.current) || void 0 === OO || OO.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [LO]);
+       const WO = (OO, DO) => {
+         const MO = document.activeElement === uO.current || iO.current;
+         XO(!0), gO(null), OO.then((OO => {
+           wO.current && (XO(!1), iO.current = MO, DO(OO))
+         }))
+       };
+       (0, TO.useEffect)((() => {
+         var OO, DO;
+         rO.e.get("isTouchScreen") || (null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
+       }), []);
+       const fO = () => {
+           (0, zO.m)(pO.current), OO()
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L898-L912` → after: `L388-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L388-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L388-L470) · [Before (L898-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L898-L912)

```diff
-       }(II, gI.d, iI) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
-     }
-     const Ei = "framePacing";
- 
-     function gi(II, JI) {
-       const iI = Ii("webgpu" === (null === JI || void 0 === JI ? void 0 : JI.backend) ? JI : null, II, Ei, (II => /^\d{1,9}$/.test(II)));
-       return null !== iI ? Number(iI) : "webgpu" === (null === JI || void 0 === JI ? void 0 : JI.backend) && "vega_webgpu_pacing" === JI.vegaArm ? XJ : void 0
-     }
- 
-     function wi() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === bJ(new URLSearchParams(II).get(xI.b))
-       } catch {
-         return !1
+       }), [xO, HO]), (0, TO.useEffect)((() => {
+         if (null === HO) return;
+         const OO = CO.current && "LL" === pO.current && MO.isLoggedIn();
+         CO.current = !1, RO.current = null, "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) && gO(null), OO && yO(HO), AO.current && (AO.current = !1, XO(!1), qO(OO ? HO : jO))
+       }), [HO]);
+       const mO = "error" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? LO.message : "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? DO("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, sO.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: YO,
+           onFocus: OO => {
+             OO.target === uO.current && PO(!0)
+           },
+           children: [(0, sO.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: DO("general:name")
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L917-L930` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L475) · [Before (L917-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L917-L930)

```diff
-       return !!ui(II) || II instanceof Error && !(II instanceof WebAssembly.RuntimeError) && II.message.startsWith(`${NI.n.RenderSurfaceUnusable}:`)
-     }
- 
-     function ui(II) {
-       const {
-         name: JI,
-         message: iI
-       } = null !== II && void 0 !== II ? II : {};
-       return "InvalidStateError" === JI && "string" === typeof iI && iI.startsWith("GPUDevice.")
-     }
- 
-     function xi(II) {
-       const JI = II;
-       return "function" === typeof JI.R7 && "function" === typeof JI.J9 ? JI : null
+       return OO < 500
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L934-L989` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L479) · [Before (L934-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L934-L989)

```diff
-       return "function" === typeof II.ge ? II : null
-     }
-     const ei = "openRenderer";
-     const Pi = 5e3,
-       Di = 15e3;
-     async function Li(II, JI, iI, pI, rI, mI) {
-       const EI = () => (0, VI.i)(function(II, JI, iI, pI, rI, mI) {
-           const EI = (0, bI.g)(II, JI, (() => II.ge(iI, pI, rI, mI.indirectHangs, mI.storagePullBreaks, mI.splitPassBreaks, mI.earlySky, mI.instancedTerrain, mI.cellLight, mI.framesAhead, mI.webGpuRestores, mI.bufferCopiesCrash, mI.khrWarmLinks, mI.heldFrames, mI.lifeformFold, mI … [truncated]
-             {
-               firstVertex: gI
-             } = mI;
-           return void 0 === gI ? EI : EI.then((II => ((0, GI.c)(iI, gI), II)))
-         }(II, JI, iI, pI, rI, mI), Di, `${NI.n.RenderSurfaceUnusable}: the renderer didn't open in ${Di/1e3} s`, Hi),
-         gI = new WI.g(iI);
-       try {
-         return await EI()
- ... (40 more removed lines; see GitHub link above)
+       return OO < 320
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1002-L1042` → after: `L483-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L483-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L483-L501) · [Before (L1002-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1002-L1042)

```diff
-       return (0, rI.i)() ? "low" : "classic"
-     }
-     const EI = {
-         classic: 0,
-         low: 1
-       },
-       gI = 0,
-       wI = 1,
-       MI = 2,
-       uI = 3,
-       xI = {
-         [wI]: "another build's",
-         [MI]: "altered",
-         [uI]: "not a look's file"
-       },
-       kI = {};
- ... (25 more removed lines; see GitHub link above)
+       const OO = {
+           finished: !1,
+           signIn: !1
+         },
+         DO = {
+           press: null
+         };
+       return kO.NotificationProvider.showCustomPopup({
+         body: MO => (0, sO.jsx)(vO, {
+           onFinish: DO => {
+             OO.finished || ((0, zO.g)(), DO && (0, zO.x)(), OO.finished = !0, OO.signIn = DO, MO())
+           },
+           doneRef: DO
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1044-L1068` → after: `L503-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L503-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L503-L508) · [Before (L1044-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1044-L1068)

```diff
-           const rI = this.module.sJI(EI[II], JI);
-           if (rI !== gI) throw rI === MI && (0, pI.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${II} look's file was refused (${null!==(iI=xI[rI])&&void 0!==iI?iI:rI})`)
-         }));
-         return JI.catch((() => {
-           this.loading[II] === JI && delete this.loading[II]
-         })), JI
-       }
-     }
- 
-     function DI(II) {
-       const JI = II;
-       return "function" !== typeof JI.sJI || "function" !== typeof JI.fJI ? null : new PI(JI)
-     }
-   },
-   41815: (II, JI, iI) => {
-     iI.d(JI, {
- ... (9 more removed lines; see GitHub link above)
+           null === (OO = DO.press) || void 0 === OO || OO.call(DO)
+         },
+         onClose: () => {
+           OO.finished || (0, zO.e)(), OO.signIn && (0, aO.f)()
+         }
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1072-L1082` → after: `L512-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L512-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L512-L577) · [Before (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1072-L1082)

```diff
-       return II instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(II.message)
-     }
-     class EI {
-       constructor(II) {
-         var JI, iI;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = II => {
-           var JI;
-           II.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (JI = this.wake) || void 0 === JI || JI.call(this)
-         }, this.onRestored = () => {
-           var II;
-           this.restoredSeen = !0, null === (II = this.wake) || void 0 === II || II.call(this)
+       let {
+         onFinish: DO,
+         doneRef: MO
+       } = OO;
+       const {
+         t: SO
+       } = (0, IO.E)(), [kO, aO] = (0, TO.useState)(!1), EO = (0, TO.useRef)(!1), PO = mO((() => {
+         DO(EO.current)
+       })), xO = OO => {
+         EO.current = OO, aO(OO), PO.submit()
+       };
+       (0, TO.useEffect)((() => {
+         !PO.busy && kO && aO(!1)
+       }), [PO.busy, kO]);
+       const XO = PO.busy ? kO ? "signIn" : "done" : null,
+         pO = OO => ({
+ ... (50 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1084-L1093` → after: `L579-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L579-L593) · [Before (L1084-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1084-L1093)

```diff
-         const pI = II;
-         this.target = "function" === typeof(null === pI || void 0 === pI ? void 0 : pI.addEventListener) && "function" === typeof pI.removeEventListener ? pI : null, null === (JI = this.target) || void 0 === JI || JI.addEventListener("webglcontextlost", this.onLost), null === (iI … [truncated]
-       }
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const II = Date.now();
-         return new Promise((JI => {
-           let iI = null;
-           const rI = II => {
-               this.wake = null, null !== iI && clearTimeout(iI), JI(II)
+       return (0, TO.useEffect)((() => {
+         (0, zO.q)()
+       }), []), (0, sO.jsxs)("div", {
+         className: HO()("Onboarding", {
+           OnboardingShort: jO
+         }),
+         children: [(0, sO.jsx)(LO.b, {
+           children: SO("homePage:onboardingTitle")
+         }), (0, sO.jsxs)("div", {
+           className: "OnboardingBody",
+           ref: eO,
+           children: [PO.field, null !== CO && (0, sO.jsx)(qO, {
+             ...pO("signIn"),
+             onPress: () => {
+               xO(!0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1095-L1145` → after: `L595-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L595-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L595-L616) · [Before (L1095-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1095-L1145)

```diff
-             mI = () => {
-               if (this.restoredSeen) return void rI("restored");
-               null !== iI && clearTimeout(iI);
-               const JI = Date.now() - II,
-                 EI = this.lossSeen ? pI : 1e3;
-               JI >= EI ? rI(this.lossSeen ? "not_restored" : "no_loss_event") : iI = setTimeout(mI, EI - JI)
-             };
-           this.wake = mI, mI()
-         }))
-       }
-       stop() {
-         var II, JI;
-         this.wake = null, null === (II = this.target) || void 0 === II || II.removeEventListener("webglcontextlost", this.onLost), null === (JI = this.target) || void 0 === JI || JI.removeEventListener("webglcontextrestored", this.onRestored)
-       }
-     }
-   },
- ... (35 more removed lines; see GitHub link above)
+             held: "held" === CO
+           }), (0, sO.jsx)(NO, {
+             moreOptions: UO,
+             onToggleMoreOptions: iO,
+             moreOptionsBelowPresets: !yO
+           })]
+         }), (0, sO.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [yO && (0, sO.jsx)(RO, {
+             open: UO,
+             onToggle: iO
+           }), (0, sO.jsx)(QO.m, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...pO("done"),
+             onClick: () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1148` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L619) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1148)

```diff
-   41784: (II, JI, iI) => {
+   39115: (OO, DO, MO) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1150-L1171` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L621-L622) · [Before (L1150-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1150-L1171)

```diff
-       b: () => mJ,
-       e: () => zI,
-       f: () => xJ,
-       h: () => UI,
-       l: () => eJ,
-       n: () => MJ,
-       o: () => QI,
-       q: () => vI,
-       r: () => YI,
-       v: () => JJ,
-       w: () => pJ,
-       x: () => qJ,
-       z: () => HJ,
-       A: () => wJ,
-       B: () => BI,
-       C: () => EJ,
- ... (6 more removed lines; see GitHub link above)
+       c: () => uO,
+       f: () => IO
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1173-L1349` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L624-L649) · [Before (L1173-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1173-L1349)

```diff
-     var pI = iI(139),
-       rI = iI(12),
-       mI = iI(6623),
-       EI = iI(114),
-       gI = iI(841),
-       wI = iI(2525),
-       MI = iI(1051),
-       uI = iI(32),
-       xI = iI(2518),
-       kI = iI(1029),
-       eI = iI(41789),
-       PI = iI(41837),
-       DI = iI(41817),
-       LI = iI(41839),
-       XI = iI(41821),
-       HI = iI(853),
- ... (161 more removed lines; see GitHub link above)
+     var TO = MO(2601),
+       SO = MO(1989);
+     const HO = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
+       }
+       save(OO, DO) {
+         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
+         for (const [TO, SO] of DO) this.pending.set(TO, SO);
+         if (null !== this.timer) return;
+         const MO = this.lastSentAt + 1100 - Date.now();
+         MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1351` → after: `L651-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L651-L662) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1351)

```diff
-         }(II), null === II || (0, eI.s)(II) || (aI = FI.d[II.backend], rI.d.followGameGpu("webgpu" === II.backend ? II.adapter : null), "webgpu" === II.backend && (0, oI.h)()), II)))
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const MO = this.heldWaiters;
+         this.heldWaiters = [];
+         const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
+           HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
+           let [DO, MO] = OO;
+           return this.sendsInFlight--, DO && MO
+         })), this.inFlight.then((OO => {
+           for (const DO of MO) DO(OO)
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1353-L1369` → after: `L664-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L664-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L664-L669) · [Before (L1353-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1353-L1369)

```diff
-       return dI
-     }
- 
-     function wJ() {
-       return aI
-     }
- 
-     function MJ(II) {
-       return II ? II.load() : Promise.resolve().then((function() {
-         var II = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw II.code = "MODULE_NOT_FOUND", II
-       })).then((II => II.bloxdWasmClient))
-     }
- 
-     function uJ(II) {
-       uI.g.setItem(TI, II)
- ... (1 more removed lines; see GitHub link above)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((OO => {
+           this.heldWaiters.push(OO)
+         }))
+       }
+     };
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1372` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L672) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1372)

```diff
-       return null !== uI.g.getItem(TI)
+       return HO.whenSaved()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1376-L1442` → after: `L676-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L676-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L676-L682) · [Before (L1376-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1376-L1442)

```diff
-       const iI = uI.g.getItem(TI);
-       return null === iI ? function(II) {
-         if (!1 === (0, gI.q)()) return "webgl1";
-         if (void 0 !== (0, pI.b)(II, "webgpu") && jI()) return "webgpu";
-         return function() {
-           try {
-             return (0, eI.sb)((0, EI.getOperatingSystem)(), gI.l)
-           } catch (II) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", II), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(II) : "none" === iI ? null : "string" === typeof iI && void 0 !== (0, pI.b)(II, iI) ? iI : (JI && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(iI)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function eJ() {
-       if (null === CI.d) return MJ(null);
-       const II = kJ(CI.d, !0);
- ... (51 more removed lines; see GitHub link above)
+       for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
+       if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
+       else
+         for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
+           lD: MO,
+           dD: SO
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1445` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L685) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1445)

```diff
-   41817: (II, JI, iI) => {
+   38787: (OO, DO, MO) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1448-L1488` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L688-L689) · [Before (L1448-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1448-L1488)

```diff
-       d: () => mI
-     });
-     var pI = iI(991);
-     const rI = "provokingVertex";
- 
-     function mI(II, JI) {
-       if ("webgl" !== II) return;
-       const iI = new URLSearchParams(JI).get(rI);
-       return "first" === iI || "last" !== iI && null
-     }
-     const EI = new WeakSet;
- 
-     function gI(II, JI) {
-       var iI, rI;
-       let mI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (iI = null === (rI = globalThis.navigator) || void 0 === rI ? void 0 : rI.userAgent) && void 0 !== iI ? iI : "";
-       try {
- ... (25 more removed lines; see GitHub link above)
+       g: () => aO,
+       k: () => PO,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1491-L1493` → after: `L692-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L692-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L692-L702) · [Before (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1491-L1493)

```diff
-     var pI = iI(1058),
-       rI = iI(1069);
-     let mI;
+     var TO = MO(662),
+       SO = MO(1552),
+       HO = MO(1501),
+       IO = MO(1415),
+       uO = MO(2332);
+     const kO = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1496-L1498` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L705) · [Before (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1496-L1498)

```diff
-       var JI;
-       const iI = mI;
-       return mI = void 0, null !== (JI = wI(II)) && void 0 !== JI ? JI : iI
+       return kO[OO]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1502-L1507` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L709) · [Before (L1502-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1502-L1507)

```diff
-       try {
-         const JI = wI(II);
-         void 0 !== JI && (mI = JI, (0, rI.f)((0, pI.q)(JI.reason, JI.message)))
-       } catch (JI) {
-         console.warn("Couldn't keep the WebGPU loss's cause", JI)
-       }
+       return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1510-L1516` → after: `L712-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L712-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L712-L718) · [Before (L1510-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1510-L1516)

```diff
-     function wI(II) {
-       var JI;
-       const iI = null === II || void 0 === II || null === (JI = II.B3) || void 0 === JI ? void 0 : JI.call(II),
-         pI = null === II || void 0 === II ? void 0 : II.K3();
-       if (void 0 === pI) return;
-       const rI = new Error(pI);
-       return void 0 !== iI && (rI.reason = iI), rI
+     function LO(OO, DO, MO) {
+       return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
+         retries: 3
+       }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", DO, OO), {
+         outcome: "failed",
+         failure: QO(OO)
+       })))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1520-L1592` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L722) · [Before (L1520-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1520-L1592)

```diff
-       return II instanceof Error ? II : void 0
-     }
- 
-     function uI(II, JI) {
-       return "lost" !== II && "frames_refused" !== II ? {} : (0, pI.q)("frames_refused" === II ? II : null === JI || void 0 === JI ? void 0 : JI.reason, null === JI || void 0 === JI ? void 0 : JI.message)
-     }
-   },
-   41862: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI,
-       d: () => mI
-     });
-     var pI = iI(41864);
-     const rI = new WeakSet;
-     const mI = {
-         webgpu: async () => (function() {
- ... (57 more removed lines; see GitHub link above)
+       return "outcome" in OO && "failed" === OO.outcome
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1596-L1623` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L726-L728) · [Before (L1596-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1596-L1623)

```diff
-       const JI = (0, rI.pageOperatingSystem)();
-       return null === JI ? null : function(II, JI, iI) {
-         const rI = "software_adapter" === II.reason ? null : II.adapter,
-           mI = null === rI || "" === rI.vendor ? null : (0, pI.i)(rI.vendor, rI.architecture);
-         return null !== mI && "other_intel" !== mI ? mI : EI.has(JI) ? null : iI()
-       }(II, JI, wI)
-     }
-   },
-   38906: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => wI,
-       g: () => uI,
-       k: () => MI
-     });
-     var pI = iI(991),
-       rI = iI(114),
- ... (12 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", OO), {
+         outcome: "refused",
+         message: OO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1625-L1626` → after: `L730-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L730-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L730-L747) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1625-L1626)

```diff
-       const iI = (0, pI.n)();
-       return null !== iI && II.has(iI) ? II => (0, pI.k)((0, mI.c)(II).vendor, iI) : void 0
+     }
+     async function EO(OO) {
+       const DO = await LO(OO, "/index/name/random", {});
+       return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
+         outcome: "changed",
+         name: DO.name
+       })
+     }
+     async function PO(OO, DO) {
+       const MO = await LO(OO, "/index/name/update", {
+         name: DO
+       });
+       return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
+         outcome: "taken"
+       } : (OO.setPlayerName(DO), {
+         outcome: "changed",
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1630` → after: `L751-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L751-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L751-L754) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1630)

```diff
-       return "override" === II ? () => !0 : JI()
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const TO = 1 === DO ? 1 : 10 ** (DO - 1),
+         HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
+       return `${OO.slice(0,SO.f-DO)}${HO}`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1632-L1643` → after: `L756-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L756-L763) · [Before (L1632-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1632-L1643)

```diff
-     async function uI() {
-       try {
-         const II = wI(),
-           JI = navigator.gpu;
-         if (void 0 === II || void 0 === JI) return !1;
-         const iI = await (0, mI.i)(JI, {
-           seed: !1,
-           compatibility: II
-         });
-         return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
-       } catch (II) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
+     const XO = [1, 2, 3, 4];
+     async function pO(OO, DO) {
+       const MO = await PO(OO, DO);
+       if ("taken" !== MO.outcome) return MO;
+       for (const TO of XO) {
+         const MO = xO(DO, TO),
+           SO = await PO(OO, MO);
+         if ("taken" !== SO.outcome) return SO
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L1645-L1665` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/291.js#L765-L766) · [Before (L1645-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/291.js#L1645-L1665)

```diff
-     }
-   },
-   41829: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => gI,
-       f: () => wI
-     });
-     var pI = iI(841);
-     let rI = !1;
- 
-     function mI() {
-       let II = null;
-       try {
-         return II = document.createElement("canvas").getContext("webgl2"), null !== II
-       } catch {
-         return !1
- ... (5 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L30)

```diff
-   39084: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       MAX_BLOCK_ID: () => pI,
-       armourReductionOf: () => dI,
-       clipSizeOf: () => TI,
-       creativeAltNames: () => wJ,
-       creativeCategoryOf: () => IJ,
-       creativeItemCategories: () => gI,
-       creativeItemCategoryIcons: () => wI,
-       creativeItemIds: () => BI,
-       dashImpulseOf: () => aI,
-       descriptionOf: () => sI,
-       displayNameOf: () => fI,
-       dropsNothing: () => RI,
-       enchantmentPerksOf: () => vI,
-       gunTypeOf: () => YI,
- ... (11 more removed lines; see GitHub link above)
+   38793: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => WO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L32-L58` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L51) · [Before (L32-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L32-L58)

```diff
-     const pI = 8832,
-       rI = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       mI = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
-       EI = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       gI = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       wI = {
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
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(38814),
+       HO = MO(13),
+       IO = MO(1489),
+       uO = MO(4571),
+       kO = MO(7224),
+       aO = MO(1943),
+       QO = MO(2910),
+       LO = MO(1951),
+       gO = MO(4203),
+       zO = MO(1940),
+       EO = MO(1602),
+       PO = MO(2236),
+       xO = MO(2918),
+       XO = MO(2951),
+       pO = MO(1410),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L60-L68` → after: `L53-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L53-L65) · [Before (L60-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L60-L68)

```diff
-     }
- 
-     function eI(II, JI, iI) {
-       const pI = kI(II);
-       let rI = null,
-         mI = [];
-       return II => {
-         const EI = pI(II);
-         if (0 !== EI) return null === rI && (rI = JI.split(uI.r), mI = new Array(rI.length)), mI[EI - 1] ??= iI(rI[EI - 1])
+       try {
+         SO = await OO(KO.i, {
+           code: MO,
+           trafficCode: TO
+         })
+       } catch (IO) {
+         return IO instanceof wO.b && 435 === IO.httpCode && IO.errorMessageForUser === KO.l ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", IO), {
+           ok: !1,
+           reason: "failed"
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L73-L146` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L115) · [Before (L73-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L73-L146)

```diff
-       return II
-     }
- 
-     function DI(II) {
-       return II === uI.g ? null : (0, uI.x)(II)
-     }
-     const LI = eI("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       XI = eI("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$,(#%$+##$#4+#+ … [truncated]
-       HI = new Map,
-       qI = new Map;
-     let hI = -1;
- 
-     function ZI(II, JI, iI) {
-       hI !== (0, MI.h)() && (hI = (0, MI.h)(), HI.clear(), qI.clear());
-       let pI = II.get(JI);
-       return void 0 === pI && (pI = iI(), void 0 !== pI && II.set(JI, pI)), pI
- ... (58 more removed lines; see GitHub link above)
+       return null === (0, SO.j)(OO) && OO.replace(/[\s-]/g, "").length >= SO.e
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L150` → after: `L119-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L119-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L119-L334) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L150)

```diff
-       return 0 !== VI(II)
+       let {
+         initialCode: DO,
+         onSpend: MO
+       } = OO;
+       const {
+         t: KO
+       } = (0, IO.E)(), UO = function() {
+         const OO = (0, RO.e)(),
+           [DO, MO] = (0, TO.useState)(!1);
+         return (0, TO.useEffect)((() => {
+           if (null !== OO) return;
+           const DO = setTimeout((() => {
+             MO(!0)
+           }), iO);
+           return () => {
+             clearTimeout(DO)
+ ... (200 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L153-L154` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L345-L348) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L153-L154)

```diff
-     function QI(II) {
-       return bI(II)
+     function HO() {
+       const OO = TO.featureFlags.isOwnTopLevelSite,
+         DO = SO.e.useAnswer(OO);
+       return OO ? null === DO ? null : DO ? "on" : "off" : "offSite"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L157-L158` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L351-L352) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L157-L158)

```diff
-     function UI(II) {
-       return 0 !== AI(II)
+     function IO() {
+       return "on" === HO()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L162-L165` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L364-L367) · [Before (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L162-L165)

```diff
-       const JI = WI(II);
-       if (void 0 === JI || JI.startsWith(uI.o)) return null === JI || void 0 === JI ? void 0 : JI.slice(uI.o.length);
-       const iI = (0, MI.f)(II);
-       return void 0 === iI ? void 0 : `${iI}${uI.r}${JI}`
+       return new Date(OO).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L169-L170` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L371-L374) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L169-L170)

```diff
-       var JI;
-       return null !== (JI = GI(II)) && void 0 !== JI ? JI : xI
+       const DO = new Date(OO);
+       return DO.toDateString() === (new Date).toDateString() ? DO.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : SO(OO)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L174-L180` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L377-L397) · [Before (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L174-L180)

```diff
-     function BI() {
-       if (null === zI) {
-         const II = [],
-           JI = new uI.t(rI);
-         let iI = 0;
-         for (; !JI.done;) iI += (0, uI.F)(JI.next()), II.push(iI);
-         zI = Object.freeze(II)
+     function IO(OO, DO) {
+       switch (DO.reason) {
+         case "notYetRedeemable":
+           return OO("giftCardRedeem:notYetRedeemable", {
+             time: SO(DO.redeemableAt)
+           });
+         case "verifyHuman":
+           return OO("accountRecovery:verifyHuman");
+         case "tooFast":
+           return OO(TO.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return OO(`giftCardRedeem:${DO.reason}`, {
+             time: HO(DO.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L186-L191` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L402) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L186-L191)

```diff
-       return jI(II)
-     }
- 
-     function JJ(II, JI) {
-       var iI;
-       return 0 !== ((null !== (iI = oI(II)) && void 0 !== iI ? iI : 0) & JI)
+       return "invalid" === OO.reason || "notYetRedeemable" === OO.reason
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L195` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L418) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L195)

```diff
-       return JJ(II, uI.e.OnlyInSearch)
+       return "notRequired" !== (null === OO || void 0 === OO ? void 0 : OO.cancellationWaiver)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L197-L199` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L420-L421) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L197-L199)

```diff
- 
-     function pJ(II) {
-       return JJ(II, uI.e.OnlyInCategory)
+     const uO = {
+       cancellationWaiver: "1"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L203` → after: `L435-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L435-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L435-L439) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L203)

```diff
-       return JJ(II, uI.e.DevOnly)
+       const DO = OO.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (DO.length !== SO) return null;
+       for (const MO of DO)
+         if (!TO.includes(MO)) return null;
+       return DO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L207-L231` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/292.js#L443-L445) · [Before (L207-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/292.js#L207-L231)

```diff
-       return !JJ(II, uI.e.HiddenByDefault) && void 0
-     }
- 
-     function EJ(II, JI, iI, pI) {
-       var rI;
-       const mI = null !== (rI = oI(II)) && void 0 !== rI ? rI : 0;
-       return 0 !== (mI & uI.e.DisabledInPublicLobbies) && JI || 0 !== (mI & uI.e.DisabledInProduction) && !0 || !iI || !pI && 0 !== (mI & uI.e.DevOnly)
-     }
-     let gJ = null;
- 
-     function wJ() {
-       if (null === gJ) {
-         const II = EI.split(uI.r),
-           JI = new Map,
-           iI = new uI.t(mI);
-         let pI = 0,
- ... (9 more removed lines; see GitHub link above)
+       const DO = [];
+       for (let MO = 0; MO < OO.length; MO += HO) DO.push(OO.slice(MO, MO + HO));
+       return DO.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L1560` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L26) · [Before (L4-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L1560)

```diff
-   39416: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => KI,
-       e: () => cI,
-       f: () => yI
-     });
-     var pI = iI(66),
-       rI = iI(453),
-       mI = iI(4376),
-       EI = iI(1639),
-       gI = iI(2008),
-       wI = iI(1908),
-       MI = iI(1566),
-       uI = iI(12),
-       xI = iI(1441),
-       kI = iI(39422),
- ... (1541 more removed lines; see GitHub link above)
+   42441: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => UD
+     });
+     MO(42446);
+     var TO = MO(2096),
+       SO = MO(1489),
+       HO = MO(7290),
+       IO = MO(6063),
+       uO = MO(2005),
+       kO = MO(39052),
+       aO = MO(1564),
+       QO = (MO(4943), MO(63)),
+       LO = MO(1348),
+       gO = MO.n(LO),
+       zO = MO(4960),
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1565` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L30-L31) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1565)

```diff
-         store: iI
+         close: DO,
+         children: MO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1567-L1589` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L33-L36) · [Before (L1567-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1567-L1589)

```diff
-       const rI = (0, yI.h)(iI, "roundEnd"),
-         [mI, , , EI = ""] = null !== (JI = (0, yI.h)(iI, "hud").wire) && void 0 !== JI ? JI : [],
-         gI = (0, PI.n)("localPlayerAlive"),
-         wI = (0, KI.i)(rI.lobbyAt),
-         MI = (0, hI.i)(),
-         [uI, xI] = (0, pI.useState)(0),
-         {
-           isUiHidden: kI
-         } = (0, vI.o)(["isUiHidden"]),
-         eI = !1 === (0, SJ.i)(),
-         DI = "roundEnd" === rI.wire[0] && "ended" === mI && gI && wI > 0 && !MI && uI !== rI.lobbyAt && !kI && eI;
-       return (0, WJ.t)(DI), (0, nI.jsx)(dJ.e, {
-         showing: DI,
-         globallyUniqueKey: "BedwarsResults",
-         children: "roundEnd" === rI.wire[0] && (0, nI.jsx)(RJ, {
-           wire: rI.wire,
- ... (7 more removed lines; see GitHub link above)
+       return (0, pO.createPortal)((0, CO.jsx)(wO.b, {
+         close: DO,
+         body: MO
+       }), document.body)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1594-L1597` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L41-L43) · [Before (L1594-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1594-L1597)

```diff
-         wire: JI,
-         myTeam: iI,
-         secondsLeft: rI,
-         close: mI
+         title: DO,
+         close: MO,
+         onContinue: TO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1601-L1602` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L47-L48) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1601-L1602)

```diff
-       } = (0, HI.D)(), gI = (0, TJ.c)(), MI = (0, tJ.f)(), [uI] = (0, pI.useState)((() => performance.now())), xI = (0, WJ.m)(uI), [, kI, , eI, PI, LI, qI, ZI, KI, yI] = JI;
-       return (0, nI.jsx)(aJ.c, {
+       } = (0, SO.E)(), [IO, uO] = (0, QO.useState)(!1);
+       return (0, CO.jsx)(ZO, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1604-L1677` → after: `L50-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L50-L66) · [Before (L1604-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1604-L1677)

```diff
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         className: "BedwarsResultsScreen MatchResultsScreen",
-         children: (0, nI.jsxs)("section", {
-           className: wI()("BedwarsResults", "win" === kI ? "Won" : "Lost"),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": "bedwarsResultsTitle",
-           children: [(0, nI.jsxs)("header", {
-             id: "bedwarsResultsTitle",
-             className: "BedwarsResultsTop",
-             children: [(0, nI.jsx)(hI.d, {
-               children: AI(EI, JI)
-             }), "spectated" !== kI && "" !== eI && (0, nI.jsx)("div", {
-               className: "BedwarsResultsWhy SmallTextBold",
-               style: (0, cI.l)(eI),
- ... (58 more removed lines; see GitHub link above)
+         children: (0, CO.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, CO.jsx)(XO.b, {
+             children: DO
+           }), (0, CO.jsxs)("label", {
+             className: "GiftCardConsent",
+             children: [(0, CO.jsx)(xO.c, {
+               checked: IO,
+               onChange: OO => {
+                 uO(OO.target.checked)
+               }
+             }), HO("giftCard:consent")]
+           }), (0, CO.jsx)(PO.m, {
+             className: "GiftCardCheckoutContinue",
+             disabled: !IO,
+             onClick: TO,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1685` → after: `L82-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L82-L85) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1685)

```diff
-         mvp: [JI, iI, pI, , , rI, mI]
+         card: DO,
+         to: MO,
+         from: TO,
+         message: HO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1689-L1698` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L89-L97) · [Before (L1689-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1689-L1698)

```diff
-       } = (0, HI.D)(), gI = (0, hI.j)();
-       return (0, nI.jsxs)(BI.d, {
-         level: 3,
-         surface: "panel",
-         className: "BedwarsResultsMvp",
-         style: (0, cI.l)(pI),
-         children: [(0, nI.jsx)("span", {
-           className: "BedwarsResultsCrown",
-           children: (0, nI.jsx)(DI.d, {
-             name: "crown"
+       } = (0, SO.E)();
+       return (0, CO.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, CO.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== MO && (0, CO.jsx)("div", {
+           children: IO("giftCard:printCardTo", {
+             name: MO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1701-L1703` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L100-L109) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1701-L1703)

```diff
-           className: "BedwarsResultsMvpHead",
-           children: (0, nI.jsx)(hI.b, {
-             playerId: JI
+           className: "GiftCardPrintCardGems",
+           children: IO("giftCard:codeGems", {
+             gems: DO.gems.toLocaleString()
+           })
+         }), "" !== HO && (0, CO.jsx)("p", {
+           className: "GiftCardPrintCardMessage",
+           children: HO
+         }), "" !== TO && (0, CO.jsx)("div", {
+           children: IO("giftCard:printCardFrom", {
+             name: TO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1706-L1710` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L112-L113) · [Before (L1706-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1706-L1710)

```diff
-           className: "BedwarsResultsMvpLabel SmallTextBold",
-           children: EI(`${CI}mvp`)
-         }), (0, nI.jsx)("div", {
-           className: "BedwarsResultsMvpName SmallTextBold",
-           children: gI(iI)
+           className: "GiftCardPrintCardCode",
+           children: (0, UO.g)(DO.code)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1712-L1716` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L115-L116) · [Before (L1712-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1712-L1716)

```diff
-           className: "BedwarsResultsMvpStats SmallTextBold",
-           children: EI(`${CI}mvpStats`, {
-             finalKills: String(rI),
-             beds: String(mI)
-           })
+           className: "GiftCardPrintCardRedeem",
+           children: IO("giftCard:printCardRedeem")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1723-L1724` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L124) · [Before (L1723-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1723-L1724)

```diff
-         entry: [JI, iI],
-         mine: pI
+         cards: MO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1728-L1736` → after: `L128-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L128-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L128-L170) · [Before (L1728-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1728-L1736)

```diff
-       } = (0, HI.D)();
-       return (0, nI.jsxs)("li", {
-         className: wI()("BedwarsResultsPlace SmallTextBold", {
-           Mine: pI
-         }),
-         style: (0, cI.l)(JI),
-         children: [(0, nI.jsxs)("span", {
-           className: "BedwarsResultsPlaceNumber",
-           children: ["#", iI]
+       } = (0, SO.E)(), [HO, IO] = (0, QO.useState)(MO[0].code), [uO, kO] = (0, QO.useState)(""), [aO, LO] = (0, QO.useState)(""), [gO, zO] = (0, QO.useState)(""), EO = null !== (DO = MO.find((OO => OO.code === HO))) && void 0 !== DO ? DO : MO[0];
+       (0, jO.d)(iO, !0);
+       const xO = OO => `${TO("giftCard:codeGems",{gems:OO.gems.toLocaleString()})} \xb7 ${(0,UO.g)(OO.code)}`,
+         XO = {
+           card: EO,
+           to: uO,
+           from: aO,
+           message: gO
+         };
+       return (0, CO.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, CO.jsx)("h2", {
+           children: TO("giftCard:printTitle")
+         }), (0, CO.jsxs)("div", {
+           className: "GiftCardPrintFields",
+           children: [MO.length > 1 && (0, CO.jsx)(AO.d, {
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1738-L1741` → after: `L172-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L172-L182) · [Before (L1738-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1738-L1741)

```diff
-           team: JI
-         }), (0, nI.jsx)("span", {
-           className: "BedwarsResultsPlaceTeam",
-           children: (0, cI.k)(rI, JI)
+           ...XO
+         }), (0, pO.createPortal)((0, CO.jsx)("div", {
+           className: "GiftCardPrintRoot",
+           children: (0, CO.jsx)(YO, {
+             ...XO
+           })
+         }), document.body), (0, CO.jsx)(PO.m, {
+           onClick: () => {
+             window.print()
+           },
+           children: TO("giftCard:print")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1749-L1750` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L207) · [Before (L1749-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1749-L1750)

```diff
-         store: rI,
-         mode: EI
+         card: DO
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1752-L1770` → after: `L209-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L209-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L209-L229) · [Before (L1752-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1752-L1770)

```diff
-       const gI = "lobby" !== (null !== (JI = null === (iI = (0, yI.h)(rI, "hud").wire) || void 0 === iI ? void 0 : iI[0]) && void 0 !== JI ? JI : "lobby");
-       return (0, bJ.e)(gI), (0, pI.useEffect)((() => {
-         const II = (0, mI.P)((II => (0, nI.jsx)(jJ, {
-             store: rI,
-             state: II,
-             noTierLossKey: EI.noTierLossKey
-           })), {
-             closesOnRespawn: !0
-           }),
-           JI = (0, mI.I)(((II, JI) => (0, nI.jsx)(fJ, {
-             store: rI,
-             actions: II,
-             showing: JI
-           })));
-         return () => {
-           II(), JI()
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: MO
+       } = (0, SO.E)(), TO = DO.gems.toLocaleString();
+       return (0, CO.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, CO.jsx)("span", {
+           className: "SmallTextBold",
+           children: MO("giftCard:codeGems", {
+             gems: TO
+           })
+         }), "active" === DO.status ? (0, CO.jsx)(sO.b, {
+           text: (0, UO.g)(DO.code)
+         }) : (0, CO.jsx)("span", {
+           className: "GiftCardCodeStatus",
+           children: MO(qO[DO.status])
+         }), "active" === DO.status && DO.redeemableAt > Date.now() && (0, CO.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1775-L1781` → after: `L234-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L234-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L234-L301) · [Before (L1775-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1775-L1781)

```diff
-       return (0, nI.jsxs)(nI.Fragment, {
-         children: [(0, nI.jsx)(VJ, {
-           ...II
-         }), (0, nI.jsx)(lJ, {
-           ...II
-         }), (0, nI.jsx)(RI, {
-           ...II
+       let {
+         intentIds: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, SO.E)(), [TO, HO] = (0, QO.useState)(null), [IO, uO] = (0, QO.useState)(!1), [kO, aO] = (0, QO.useState)(!0), [LO, gO] = (0, QO.useState)(0), [zO, xO] = (0, QO.useState)(DO);
+       zO !== DO && (xO(DO), gO(0)), (0, QO.useEffect)((() => {
+         let OO, MO = !1;
+         aO(!0);
+         const TO = DO => {
+           aO(!1);
+           const MO = hO[LO];
+           DO || void 0 === MO || (OO = setTimeout((() => {
+             gO(LO + 1)
+           }), MO))
+         };
+ ... (52 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1785-L1813` → after: `L305-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L305-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L305-L337) · [Before (L1785-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1785-L1813)

```diff
-     const zJ = "BedwarsUi";
-     class BJ {
-       constructor(II) {
-         this.mode = II, this.store = new dI, this.votes = null, this.unregisterUi = null
-       }
-       open(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         document.body.classList.add(zJ);
-         const iI = (0, EI.g)(II);
-         this.votes = iI, this.unregisterUi = (0, mI.S)((0, pI.createElement)(pI.Fragment, null, (0, pI.createElement)(vJ, {
-           store: this.store,
-           votes: iI,
-           mode: this.mode
-         }), JI), {
-           content: (0, pI.createElement)(GI, {
-             store: this.store,
- ... (13 more removed lines; see GitHub link above)
+     var BO = MO(39055),
+       mO = MO(2093),
+       FO = MO(3216),
+       tO = MO(4652),
+       oO = MO(4654),
+       vO = MO(4937);
+     const VO = new Intl.NumberFormat(void 0, {
+         style: "currency",
+         currency: "USD"
+       }),
+       bO = 15e3,
+       GO = new Map(mO.e.map((OO => {
+         const DO = FO.p.findIndex((DO => {
+           let {
+             usdPrice: MO,
+             amount: TO
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1817-L1837` → after: `L354-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L354-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L354-L372) · [Before (L1817-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1817-L1837)

```diff
-   },
-   39124: (II, JI, iI) => {
-     iI.d(JI, {
-       B: () => wI,
-       C: () => uI,
-       G: () => HI,
-       b: () => mI,
-       d: () => rI,
-       e: () => gI,
-       h: () => xI,
-       k: () => MI,
-       l: () => EI,
-       o: () => DI,
-       q: () => LI,
-       u: () => qI,
-       w: () => eI,
- ... (5 more removed lines; see GitHub link above)
+     var MD = MO(4636),
+       TD = MO(390);
+     const SD = {
+       day: TD.l,
+       week: 7 * TD.l
+     };
+     TD.o;
+ 
+     function HD(OO, DO) {
+       const MO = SD[OO];
+       return (Math.floor(DO / MO) + 1) * MO
+     }
+     var ID = MO(4737),
+       uD = MO(4696),
+       kD = MO(4753),
+       aD = MO(18),
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1840-L1842` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L375-L380) · [Before (L1840-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1840-L1842)

```diff
-       if ("" !== II) return {
-         "--team": (0, pI.V)(II),
-         "--teamText": (0, pI.Z)(II)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: OO
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1846-L1847` → after: `L384-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L384-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L384-L499) · [Before (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1846-L1847)

```diff
-     function gI(II) {
-       return `${(0,pI.T)(II)} Bed`
+     function ED() {
+       const OO = (0, kD.c)(),
+         [DO, MO] = (0, QO.useState)(null),
+         [TO, SO] = (0, QO.useState)([]),
+         [HO, IO] = (0, QO.useState)((() => gD)),
+         [uO] = (0, QO.useState)((() => new ID.c(oO.getBillingClient, oO.addPurchaseRecordOrTimerListener))),
+         kO = (0, QO.useRef)(new Set),
+         aO = (0, QO.useRef)(!1);
+ 
+       function LO(OO) {
+         SO((DO => DO.includes(OO) ? DO : [...DO, OO]))
+       }(0, QO.useEffect)((() => {
+         aO.current = !0;
+         const OO = uO.listen(),
+           DO = kO.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1851-L1852` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L503-L507) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1851-L1852)

```diff
-       const JI = /^_?(\w+) Bed$/.exec(II);
-       return JI ? (0, pI.K)(JI[1]) : null
+       const DO = Math.max(1, OO);
+       return {
+         "--gift-card-columns": DO,
+         "--gift-card-phone-columns": 4 === DO ? 2 : DO
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1855-L1856` → after: `L510-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L510-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L510-L616) · [Before (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1855-L1856)

```diff
-     function MI(II, JI) {
-       return II(`${rI}team_${JI}`)
+     function xD() {
+       const {
+         t: OO
+       } = (0, SO.E)(), {
+         onSale: DO,
+         cards: MO,
+         waiverRequired: TO
+       } = function() {
+         var OO, DO;
+         const [MO, TO] = (0, QO.useState)(null), [SO, HO] = (0, QO.useState)(!0), [IO, uO] = (0, QO.useState)(0);
+         (0, QO.useEffect)((() => {
+           let OO, DO = !1;
+           return OD().then((OO => {
+             DO || (TO(OO), HO(!1))
+           }), (MO => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", MO), DO || (HO(!1), OO = setTimeout((() => {
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1859-L1866` → after: `L622-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L622-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L622-L647) · [Before (L1859-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1859-L1866)

```diff
-     function uI(II, JI) {
-       return [...II.filter((II => {
-         let [iI] = II;
-         return iI === JI
-       })), ...II.filter((II => {
-         let [iI] = II;
-         return iI !== JI
-       }))]
+     function CD() {
+       const {
+         t: OO
+       } = (0, SO.E)(), [DO, MO] = (0, QO.useState)(!1);
+       return (0, CO.jsxs)(CO.Fragment, {
+         children: [(0, CO.jsx)(pD.b, {
+           onClick: () => {
+             MO(!0)
+           },
+           children: OO("giftCard:termsTitle")
+         }), DO && (0, CO.jsx)(ZO, {
+           close: () => {
+             MO(!1)
+           },
+           children: (0, CO.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1869-L1870` → after: `L652-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L652-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L652-L736) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1869-L1870)

```diff
-     function xI(II, JI) {
-       return II(`${rI}phase_${JI}`)
+     function UD() {
+       const {
+         t: OO
+       } = (0, SO.E)();
+       return (0, XD.l)() ? (0, CO.jsxs)(HO.d, {
+         children: [(0, CO.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, CO.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, CO.jsx)("h1", {
+               className: "FullyFancyText",
+               children: OO("giftCard:heading")
+             }), (0, CO.jsx)("p", {
+               className: "SmallTextBold",
+               children: OO("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1874-L1890` → after: `L770-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L770-L773) · [Before (L1874-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1874-L1890)

```diff
-       switch (II) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
-           return null
- ... (1 more removed lines; see GitHub link above)
+       return new Date(OO).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1894` → after: `L777-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L777-L780) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1894)

```diff
-       return "slowerRespawns" === II ? "hourglass" : "shield-halved"
+       const DO = new Date(OO);
+       return DO.toDateString() === (new Date).toDateString() ? DO.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : SO(OO)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1898-L1901` → after: `L783-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L783-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L783-L804) · [Before (L1898-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1898-L1901)

```diff
-     function DI(II, JI, iI) {
-       return PI.has(JI) ? II(`${rI}upgrade_${JI}`, {
-         level: (0, pI.M)(iI)
-       }) : II("alarm" === JI && iI >= 2 ? `${rI}upgrade_recallAlarm` : `${rI}upgrade_${JI}`)
+     function IO(OO, DO) {
+       switch (DO.reason) {
+         case "notYetRedeemable":
+           return OO("giftCardRedeem:notYetRedeemable", {
+             time: SO(DO.redeemableAt)
+           });
+         case "verifyHuman":
+           return OO("accountRecovery:verifyHuman");
+         case "tooFast":
+           return OO(TO.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return OO(`giftCardRedeem:${DO.reason}`, {
+             time: HO(DO.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1905-L1912` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L808) · [Before (L1905-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1905-L1912)

```diff
-       return II.chest ? null : mI.map((JI => {
-         let iI = 0;
-         for (const rI of II.player) {
-           var pI;
-           if ((null === rI || void 0 === rI ? void 0 : rI.name) === JI) iI += null !== (pI = rI.amount) && void 0 !== pI ? pI : 1
-         }
-         return iI
-       })).join(",")
+       return "invalid" === OO.reason || "notYetRedeemable" === OO.reason
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1916-L1927` → after: `L818-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L818-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L818-L827) · [Before (L1916-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1916-L1927)

```diff
-       return II.split(",").map(Number)
-     }
- 
-     function HI(II, JI) {
-       const iI = null === JI ? void 0 : XI(JI);
-       return Object.fromEntries(mI.map(((JI, pI) => {
-         var rI;
-         const mI = II[JI],
-           EI = null !== (rI = null === mI || void 0 === mI ? void 0 : mI.amount) && void 0 !== rI ? rI : 0,
-           gI = null === mI || void 0 === mI ? void 0 : mI.inventoryAmount;
-         return [JI, iI && void 0 !== gI ? Math.max(0, EI + iI[pI] - gI) : EI]
-       })))
+       let {
+         title: DO
+       } = OO;
+       return (0, TO.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, TO.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: DO
+         })
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1930-L1935` → after: `L840-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L840-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L840-L868) · [Before (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1930-L1935)

```diff
-     function qI(II, JI) {
-       const iI = XI(JI);
-       return mI.every(((JI, pI) => {
-         var rI;
-         return (null === (rI = II[JI]) || void 0 === rI ? void 0 : rI.inventoryAmount) === iI[pI]
-       }))
+     function kO(OO) {
+       let {
+         text: DO,
+         shareLabel: MO
+       } = OO;
+       const {
+         t: kO
+       } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
+       return (0, uO.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, uO.jsx)("div", {
+           className: "CopyTextRowText",
+           children: DO
+         }), (0, uO.jsx)(IO.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1938` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L871) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1938)

```diff
-   66792: (II, JI, iI) => {
+   39160: (OO, DO, MO) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1942-L1945` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L875) · [Before (L1942-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1942-L1945)

```diff
-     var pI = iI(468),
-       rI = iI(42755),
-       mI = iI(45273);
-     const EI = ["Leaf Bed", "_Leaf Bed Head", ...pI.Qc.flatMap((II => [`${II} Bed`, `_${II} Bed Head`, `${II} Strongbed`, `_${II} Strongbed Head`]))];
+     var TO = MO(63);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1947-L1956` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L877-L882) · [Before (L1947-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1947-L1956)

```diff
-     function gI() {
-       let II;
-       return {
-         onCreate(JI) {
-           II = JI
-         },
-         altVetoBlocks: EI,
-         onPlayerAttemptAltAction(JI, iI, pI, EI, gI, wI) {
-           var MI;
-           if ((0, rI.e)(II.getMetaInfo(gI).rootName) && !II.isEntityInteractable(wI) && (0, mI.e)(null === (MI = II.eT(JI)) || void 0 === MI ? void 0 : MI.typeObj.type)) return "preventAction"
+     function SO(OO, DO) {
+       (0, TO.useLayoutEffect)((() => {
+         if (!DO) return;
+         const MO = document.documentElement.classList;
+         return MO.add(OO), () => {
+           MO.remove(OO)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1958` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L884) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1958)

```diff
-       }
+       }), [OO, DO])
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1961-L1964` → after: `L887-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L887-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L887-L897) · [Before (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1961-L1964)

```diff
-   42755: (II, JI, iI) => {
-     function pI(II) {
-       return II.includes("Leaf Bed")
-     }
+   38802: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       i: () => TO,
+       l: () => HO,
+       o: () => uO,
+       q: () => IO
+     });
+     const TO = "/index/gift-cards/redeem",
+       SO = "/index/gift-cards/purchased",
+       HO = "giftCardRedeem:tooFast";
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1967` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L900) · [Before (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1967)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
+       return "notRequired" !== (null === OO || void 0 === OO ? void 0 : OO.cancellationWaiver)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1971` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L917-L921) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1971)

```diff
-       return II.includes(" Strongbed")
+       const DO = OO.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (DO.length !== SO) return null;
+       for (const MO of DO)
+         if (!TO.includes(MO)) return null;
+       return DO
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1975` → after: `L925-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L925-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L925-L927) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1975)

```diff
-       return pI(II) || rI(II) || mI(II)
+       const DO = [];
+       for (let MO = 0; MO < OO.length; MO += HO) DO.push(OO.slice(MO, MO + HO));
+       return DO.join("-")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1977-L1983` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/293.js#L929-L930) · [Before (L1977-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/293.js#L1977-L1983)

```diff
-     iI.d(JI, {
-       e: () => EI,
-       g: () => pI,
-       i: () => mI,
-       k: () => rI
-     })
-   }
+   },
+   42446: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   41613: (II, JI, iI) => {
+   38863: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L7-L16` → after: `L7-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L7-L16) · [Before (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L7-L16)

```diff
-       d: () => cI,
-       f: () => CI
-     });
-     var pI = iI(41604),
-       rI = iI(6500),
-       mI = iI(41619),
-       EI = iI(6513);
-     const gI = new(iI(41625).d)(new URL(iI.p + iI.u(44), iI.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       g: () => lD,
+       i: () => DM,
+       l: () => OM,
+       m: () => TM,
+       q: () => iD,
+       r: () => fD,
+       v: () => ND,
+       z: () => qD,
+       C: () => MM,
+       F: () => dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L26` → after: `L18-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L18-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L18-L56) · [Before (L18-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L18-L26)

```diff
-     var wI = iI(1169),
-       MI = iI(114);
-     const uI = 3e4,
-       xI = 1e4;
-     let kI = null,
-       eI = !1,
-       PI = 0;
-     const DI = new Map;
-     const LI = !1;
+     var TO = MO(901),
+       SO = MO(13),
+       HO = MO(96),
+       IO = MO(2146),
+       uO = MO(6925),
+       kO = MO(5782),
+       aO = MO(5788),
+       QO = MO(5945),
+       LO = MO(5928),
+       gO = MO(5950),
+       zO = MO(5955),
+       EO = MO(27);
+     const {
+       windows: PO,
+       target: xO,
+       stepDown: XO,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L28-L29` → after: `L58-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L58-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L58-L335) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L28-L29)

```diff
-     function XI() {
-       return !eI && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, MI.isWebKit)()
+     function jO(OO, DO, MO) {
+       const {
+         fast: TO,
+         masked: SO,
+         longFrame: HO,
+         paced: IO
+       } = OO;
+       return !HO && (TO && !IO || DO) ? SO && !MO ? "hold" : "rise" : SO ? OO.dropping ? "break" : "hold" : (HO ? TO || DO : TO && !MO) ? "hold" : "break"
+     }
+     const eO = PO.windowMs,
+       yO = PO.settleMs,
+       iO = PO.graceMs,
+       YO = PO.minIntervals,
+       WO = 1e3 * YO / eO,
+       fO = Math.floor(1e4 / eO),
+       NO = wO.backoffMs,
+ ... (262 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L34-L38` → after: `L344-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L344-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L344-L367) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L34-L38)

```diff
-       eI || console.warn(`[loading-character] pictures are taken on the page, as their worker ${II}`), eI = !0, null === (JI = kI) || void 0 === JI || JI.then((II => {
-         II.terminate()
-       }), (() => {})), kI = null;
-       for (const iI of DI.values()) iI("failed");
-       DI.clear()
+       const MO = Math.floor(OO + 1e-6),
+         TO = null !== (DO = cO[MO]) && void 0 !== DO ? DO : "many";
+       return OO - MO < .001 ? TO : `${TO} plus`
+     }
+ 
+     function BO(OO) {
+       let {
+         fps: DO,
+         targetFps: MO
+       } = OO;
+       if (null === DO || null === MO || MO <= 0) return "fps unread";
+       const {
+         cleanShare: TO,
+         dropShare: SO
+       } = aO.c.target;
+       return DO >= MO * TO ? "fps at target" : DO < MO * SO ? "fps dropping" : "fps near target"
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L42-L61` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L371-L374) · [Before (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L42-L61)

```diff
-       return kI ??= (async () => {
-         const II = await async function() {
-           return await gI.ready(), gI.start()
-         }(), JI = new Promise(((JI, iI) => {
-           II.onmessage = iI => {
-             var pI;
-             let {
-               data: rI
-             } = iI;
-             "started" !== rI.type ? "failed" !== rI.type ? (null === (pI = DI.get(rI.id)) || void 0 === pI || pI(rI.url), DI.delete(rI.id)) : HI(`failed a picture (${rI.message})`) : JI(II)
-           }, II.onerror = II => {
-             II.preventDefault();
-             const JI = II.message || "its script did not load or run";
-             HI(`stopped (${JI})`), iI(new Error(JI))
-           }
-         }));
- ... (4 more removed lines; see GitHub link above)
+       var OO, DO;
+       if ("undefined" === typeof document) return !1;
+       const MO = document;
+       return null !== (null !== (OO = null !== (DO = MO.fullscreenElement) && void 0 !== DO ? DO : MO.webkitFullscreenElement) && void 0 !== OO ? OO : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L63-L69` → after: `L376-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L376-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L376-L392) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L63-L69)

```diff
-     const hI = 480,
-       ZI = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
+     const tO = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(OO) {
+         const DO = !rO.includes(OO);
+         return !(this.sent.has(OO) || DO && this.governorSent >= 3) && (this.sent.add(OO), DO && this.governorSent++, !0)
+       }
+     };
+     var oO = MO(38872),
+       vO = MO(3096),
+       VO = MO(6037),
+       bO = MO(6899);
+     const GO = "autoGraphics",
+       nO = "autoGraphicsProbe",
+       OD = 6048e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L71-L77` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L394-L395) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L71-L77)

```diff
-     function KI(II, JI) {
-       try {
-         performance.measure(II, {
-           start: JI,
-           end: performance.now()
-         })
-       } catch {}
+     function MD() {
+       return (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale) * (0, kO.J)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L80-L184` → after: `L398-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L398-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L398-L421) · [Before (L80-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L80-L184)

```diff
-     function yI(II) {
-       const JI = Math.min(II.width, Math.round(II.height * rI.g));
-       return {
-         canvas: II,
-         x: Math.round((II.width - JI) / 2),
-         width: JI,
-         y: 0,
-         height: II.height
-       }
-     }
- 
-     function cI(II, JI, iI, rI) {
-       return new Promise((mI => {
-         let gI = !1;
-         const uI = rI => {
-           (0, pI.e)((() => {
- ... (89 more removed lines; see GitHub link above)
+     function TD() {
+       return (0, LO.e)() || (0, zO.j)()
+     }
+ 
+     function SD() {
+       const OO = MD(),
+         DO = (0, kO.y)(OO);
+       return TD() ? function(OO, DO) {
+         const MO = ZD(OO, DO) + 1;
+         return OO.slice(MO < OO.length ? MO : 0)
+       }(DO, OO) : (0, gO.k)() ? (0, gO.g)(DO, OO) : null === (0, LO.i)() ? DO : DO.slice(ZD(DO, OO))
+     }
+     let HD = null;
+ 
+     function ID() {
+       if (null === HD) {
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L186-L187` → after: `L423-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L423-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L423-L445) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L186-L187)

```diff
-         uI(rI)
-       }))
+         else {
+           const TO = Number(OO),
+             SO = 1 === TO ? (0, vO.f)() ? MO : DO : TO > .5 && TO < 1 ? TO : 0;
+           0 !== TO && 0 === SO && console.warn(`?stepProbe=${OO} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), HD = {
+             share: SO,
+             byUrl: SO > 0
+           }
+         }
+       }
+       return HD
+     }
+ 
+     function uD() {
+       return ID().share
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L198-L199` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L450-L452) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L198-L199)

```diff
-         width: Math.max(1, Math.round(JI * pI)),
-         height: Math.max(1, Math.round(iI * pI))
+         untilEpochMs: Date.now() + (OO.untilMs - performance.now()),
+         backoffMs: OO.backoffMs,
+         fps: OO.fps
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L204-L217` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L457-L461) · [Before (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L204-L217)

```diff
-       const JI = nI(II);
-       if (null === JI) return null;
-       const {
-         canvas: iI,
-         x: pI,
-         width: rI,
-         y: EI,
-         height: gI
-       } = II, wI = document.createElement("canvas");
-       wI.width = JI.width, wI.height = JI.height;
-       const MI = wI.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return MI ? (MI.drawImage(iI, pI, EI, rI, gI, 0, 0, wI.width, wI.height), (0, mI.e)(MI.getImageData(0, 0, wI.width, wI.height).data) ? wI.toDataURL("image/webp", .85) : null) : null
+       return void 0 === OO || "number" !== typeof OO.fps ? null : {
+         untilMs: performance.now() + (OO.untilEpochMs - Date.now()),
+         backoffMs: OO.backoffMs,
+         fps: OO.fps
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L219-L224` → after: `L463-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L463-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L463-L470) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L219-L224)

```diff
-   },
-   41619: (II, JI, iI) => {
-     function pI(II) {
-       for (let JI = 3; JI < II.length; JI += 4)
-         if (0 !== II[JI]) return !0;
-       return !1
+     let gD = null;
+ 
+     function zD() {
+       if (null === gD) {
+         const OO = new URLSearchParams(window.location.search).get("msaa");
+         gD = SO.e.get("clientEscMenuOptions").antiAliasing && ("0" === OO || "1" !== OO && (!(0, uO.d)("antiAliasing") && (0, vO.f)() || !(0, uO.d)("antiAliasing") && (0, zO.j)()))
+       }
+       return gD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L240-L244` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L474-L475) · [Before (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L240-L244)

```diff
-       var JI;
-       return {
-         ...rI.e.store,
-         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
-       }
+       const DO = "number" === typeof OO ? Date.now() - OO : -1;
+       return DO >= 0 && DO < OD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L247-L250` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L479-L480) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L247-L250)

```diff
-     function gI(II, JI) {
-       II instanceof Promise ? II.then(JI).catch((II => {
-         console.error("Couldn't open the preview", II)
-       })) : JI(II)
+     function xD() {
+       return PD ??= (0, HO.getDeviceDefaultPixelScale)(), XD(PD)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L252-L272` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L482-L485) · [Before (L252-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L252-L272)

```diff
-     class wI {
-       constructor(II) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
-           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
-         }))
-       }
-       show(II) {
-         var JI;
-         this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
-       }
-       resize(II, JI) {
-         var iI;
-         this.size = {
-           width: II,
-           height: JI
-         }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function XD(OO) {
+       const DO = SO.e.get("clientEscMenuOptions");
+       return DO.pixelSmoothing && !(0, uO.d)("pixelScale") && DO.pixelScale === OO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L274-L346` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L487-L491) · [Before (L274-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L274-L346)

```diff
-     class MI {
-       constructor(II) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
-           if (this.closed) II.close();
-           else {
-             this.opened = II, null !== this.size && II.resize(...this.size);
-             for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
-             null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var II, JI;
- ... (57 more removed lines; see GitHub link above)
+     let pD = null,
+       wD = 0;
+ 
+     function CD() {
+       if (null === pD || wD !== MD()) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L348-L364` → after: `L493-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L493-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L493-L501) · [Before (L348-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L348-L364)

```diff
-         this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
-       }
-     }
-     const uI = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(II) {
-         this.host = II
-       }
-       setDefaultHost(II) {
-         this.makeDefault = II
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (1 more removed lines; see GitHub link above)
+         wD = MD();
+         const DO = Number(null !== (OO = new URLSearchParams(window.location.search).get(DD)) && void 0 !== OO ? OO : ""),
+           MO = SD();
+         if (DO > 0 && DO <= 1) pD = (0, kO.F)(MO, MO[0] / DO);
+         else {
+           const OO = aD(),
+             DO = ZD(MO, MD()),
+             TO = !(0, vO.o)() && ED(null === OO || void 0 === OO ? void 0 : OO.heldAt) && (null === OO || void 0 === OO ? void 0 : OO.heldTarget) === MD() ? null === OO || void 0 === OO ? void 0 : OO.heldN : void 0;
+           pD = "number" === typeof TO ? Math.min(DO, (0, kO.F)(MO, TO)) : DO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L406-L421` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L506-L508) · [Before (L406-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L406-L421)

```diff
-     class mI {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(3 … [truncated]
-       }
-       openMob(II) {
-         return this.mobScene.run((JI => JI.openMobPreview(II)))
-       }
-       openPet(II) {
-         return this.mobScene.run((JI => JI.openPetPreview(II)))
-       }
-       openMobLineup(II) {
-         return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
-       }
-       openCharacter(II, JI) {
-         return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
-       }
+ 
+     function ZD(OO, DO) {
+       return (0, kO.F)(OO, (0, kO.I)(DO))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L424-L425` → after: `L511-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L511-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L511-L521) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L424-L425)

```diff
-     function EI(II) {
-       return pI.f.openMobLineup(II)
+     function KD(OO, DO, MO) {
+       const TO = OO.length - 1,
+         SO = (0, kO.I)(DO),
+         IO = (0, kO.F)(OO, SO);
+       if (!(0, HO.isMobile)()) {
+         const DO = (0, kO.s)(SO);
+         let HO = IO;
+         for (; HO < TO && OO[HO + 1] < DO;) HO++;
+         return Math.max(MO, HO)
+       }
+       return uD() > 0 && ((0, vO.f)() || (0, QO.d)()) ? TO : Math.min(TO, Math.max(MO, IO + aO.c.pixels.mobileRungsBelowStart))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L427-L450` → after: `L523-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L523-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L523-L532) · [Before (L427-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L427-L450)

```diff
-     pI.f.setDefaultHost((() => new mI))
-   },
-   41604: (II, JI, iI) => {
-     iI.d(JI, {
-       A: () => KI,
-       B: () => XI,
-       C: () => qI,
-       e: () => yI,
-       h: () => PI,
-       j: () => hI,
-       n: () => LI,
-       r: () => HI,
-       t: () => DI,
-       u: () => cI,
-       w: () => ZI
-     });
- ... (8 more removed lines; see GitHub link above)
+ 
+     function UD(OO, DO) {
+       var MO;
+       const TO = DO.indexOf(null !== (MO = OO.failedUpN) && void 0 !== MO ? MO : -1);
+       return TO >= 0 && ED(OO.failedUpAt) ? {
+         step: TO,
+         untilMs: performance.now() + aO.c.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let sD = null,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L452-L453` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L534-L535) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L452-L453)

```diff
-       kI = Number.NEGATIVE_INFINITY,
-       eI = [];
+       RD = "";
+     const jD = new Set;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L456-L460` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L538) · [Before (L456-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L456-L460)

```diff
-       0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
-       let II = !1;
-       return () => {
-         II || (II = !0, EI--)
-       }
+       for (const OO of jD) OO()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L464-L472` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L542) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L464-L472)

```diff
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
-       EI + gI.length === 0 && (wI = !1);
-       const JI = {
-         fps: II
-       };
-       return gI.push(JI), () => {
-         const II = gI.indexOf(JI);
-         II >= 0 && gI.splice(II, 1)
-       }
+       return AD ? null : (mD(), null === sD ? (null !== PD || null !== (0, HO.peekGpuVendor)() ? xD() : XD(1)) ? CD() : null : xD() ? sD.currentStep() : null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L475-L476` → after: `L545-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L545-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L545-L550) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L475-L476)

```diff
-     function LI(II) {
-       II && !MI && (MI = !0, uI = performance.now())
+     function iD() {
+       const OO = yD();
+       if (null === OO) return null;
+       const DO = SD(),
+         MO = DO[Math.min(OO, DO.length - 1)];
+       return MO === YD() ? null : MO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L480` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L554) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L480)

```diff
-       return uI
+       return (0, kO.A)(SO.e.get("clientEscMenuOptions").pixelScale, (0, kO.J)())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L483-L484` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L557-L560) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L483-L484)

```diff
-     function HI(II) {
-       xI = II
+     function WD() {
+       if (!TD()) return YD();
+       const OO = SD();
+       return OO[ZD(OO, MD())]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L488` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L564-L565) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L488)

```diff
-       return xI
+       const OO = null === sD ? null : iD();
+       return null !== OO && OO !== WD()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L491-L492` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L568-L570) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L491-L492)

```diff
-     function hI(II) {
-       wI = II
+     function ND() {
+       const OO = null === sD ? null : iD();
+       return null !== OO && OO > WD()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L496` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L574) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L496)

```diff
-       return EI > 0
+       eD(), oD("chosen", tD())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L500` → after: `L578-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L578-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L578-L580) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L500)

```diff
-       return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
+       return jD.add(OO), () => {
+         jD.delete(OO)
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L504-L506` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L603) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L504-L506)

```diff
-       return eI.push(II), () => {
-         eI = eI.filter((JI => JI !== II))
-       }
+       cD && vD(OO)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L510-L516` → after: `L607-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L607-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L607-L688) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L510-L516)

```diff
-       if (0 === eI.length) return;
-       const II = eI;
-       eI = [];
-       for (const iI of II) try {
-         iI()
-       } catch (JI) {
-         console.warn("[bloxd-previews] an after-draw callback threw", JI)
+       var OO;
+       const DO = null !== (OO = aD()) && void 0 !== OO ? OO : {
+           gpu: RD
+         },
+         MO = SD();
+       hD = MD();
+       const TO = CD();
+       rD = MO[0] === (0, kO.y)(hD)[0] && null === (0, LO.i)(), cD = !(0, zO.j)(), sD = new dO({
+           changed: (OO, DO) => {
+             eD(), oD(DO.why, {
+               fps: "left" === DO.why ? null : DO.fps,
+               targetFps: DO.targetFps
+             })
+           },
+           LL: () => {
+             JD({
+ ... (66 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L519-L527` → after: `L691-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L691-L697) · [Before (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L519-L527)

```diff
-   },
-   41625: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => rI
-     });
-     const pI = {
-       wait: function(II) {
-         return new Promise((JI => {
-           setTimeout(JI, II)
+     const FD = new class {
+       constructor(OO, DO) {
+         this.send = OO, this.read = DO, this.last = null
+       }
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L529-L541` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L699-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L699-L726) · [Before (L529-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L529-L541)

```diff
-       },
-       stallMs: 2e4
-     };
-     class rI {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI;
-         this.url = II, this.options = JI, this.timing = iI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
-       }
-       ready() {
-         if (null === this.fetched) {
-           const II = new AbortController;
-           this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((JI => (this.fetchAbort === II && (this.fetchAbort = null), JI)))
+       }
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
+       }
+       note(OO, DO) {
+         const MO = this.last;
+         null !== MO && this.guarded((() => {
+           const TO = this.read();
+           if (TO.n !== MO.n || TO.target !== MO.target) {
+             const SO = "target" === OO && TO.pixelScale !== MO.pixelScale ? "chosen" : OO;
+             this.send({
+               fromN: MO.n,
+               toN: TO.n,
+               fromTarget: MO.target,
+               toTarget: TO.target,
+               pixelScale: TO.pixelScale,
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L545-L546` → after: `L729-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L729-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L729-L783) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L545-L546)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+     }((function(OO) {
+       try {
+         if (!tO.take(OO.why)) return;
+         const DO = function(OO) {
+             var DO;
+             return {
+               ...OO,
+               dpr: (0, kO.q)(),
+               displayScale: null !== (DO = (0, qO.d)()) && void 0 !== DO ? DO : null,
+               fullscreen: FO(),
+               iframe: (0, hO.f)(),
+               pageMs: performance.now()
+             }
+           }(OO),
+           TO = function(OO) {
+             const {
+ ... (39 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L548-L549` → after: `L785-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L785-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L785-L792) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L548-L549)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+     }), (() => {
+       var OO;
+       const DO = (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale);
+       return {
+         n: null !== (OO = iD()) && void 0 !== OO ? OO : YD(),
+         target: MD(),
+         pixelScale: DO,
+         auto: xD()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L551-L552` → after: `L794-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L794-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L794-L800) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L551-L552)

```diff
-       get href() {
-         return this.url.href
+     }));
+ 
+     function tD() {
+       var OO, DO, MO, TO, SO;
+       return {
+         fps: null !== (OO = null === (DO = sD) || void 0 === DO || null === (MO = DO.windows.at(-1)) || void 0 === MO ? void 0 : MO.fps) && void 0 !== OO ? OO : null,
+         targetFps: null !== (TO = null === (SO = sD) || void 0 === SO ? void 0 : SO.lastTarget()) && void 0 !== TO ? TO : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L554-L563` → after: `L802-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L802-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L802-L843) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L554-L563)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(II) {
-         for (let JI = 0;; JI++) {
-           const iI = new URL(this.url);
-           if (JI > 0 && iI.searchParams.set("cache-bust", `${Date.now()}-${JI}`), await this.fetchWhole(iI, II)) return this.scriptUrl = iI, !0;
-           if (JI >= 3 || II.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** JI), II.aborted) return !1
-         }
+     }
+ 
+     function oD(OO, DO) {
+       null !== sD && MD() !== hD || FD.note(OO, DO)
+     }
+ 
+     function vD(OO) {
+       EO.g.setItem(kD(), {
+         ...aD(),
+         ...OO,
+         gpu: RD
+       })
+     }
+     let VD = 0,
+       bD = 0,
+       GD = 0,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L565-L592` → after: `L845-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L845-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L845-L877) · [Before (L565-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L565-L592)

```diff
-       async fetchWhole(II, JI) {
-         const iI = new AbortController;
-         let pI;
-         const rI = () => {
-             clearTimeout(pI), pI = setTimeout((() => {
-               iI.abort()
-             }), this.timing.stallMs)
-           },
-           mI = () => {
-             iI.abort()
-           };
-         JI.addEventListener("abort", mI, {
-           once: !0
-         }), rI();
-         try {
-           var EI;
- ... (12 more removed lines; see GitHub link above)
+       oD("stopped", OO)
+     }
+ 
+     function TM() {
+       var OO;
+       null === (OO = sD) || void 0 === OO || OO.resized(performance.now())
+     }
+   },
+   38872: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(96),
+       SO = MO(732);
+ 
+     function HO(OO, DO, MO) {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L599` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/294.js#L880-L882) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/294.js#L599)

```diff
-       }
+         MO && (0, SO.D)(String(MO.getParameter(MO.VENDOR)), String(MO.getParameter(MO.RENDERER)))
+       } catch {}
+       return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   42162: (II, JI, iI) => {
+   41380: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L6)

```diff
-       d: () => mI
+       c: () => TO,
+       e: () => SO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L27` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L10) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L27)

```diff
-     var pI = iI(66),
-       rI = iI(5779);
- 
-     function mI(II, JI, iI) {
-       const mI = (0, pI.useRef)(null),
-         {
-           width: EI,
-           height: gI
-         } = (0, rI.c)(II);
-       (0, pI.useEffect)((() => {
-         const iI = JI(II.current);
-         return mI.current = iI, () => {
-           iI.close(), mI.current = null
-         }
-       }), [II, JI]), (0, pI.useEffect)((() => {
-         EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
- ... (4 more removed lines; see GitHub link above)
+     const TO = "renderer",
+       SO = "bloxdRenderer"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L29` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L12) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L29)

```diff
-   42143: (II, JI, iI) => {
+   41373: (OO, DO, MO) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L32-L33` → after: `L16-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L16-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L16-L52) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L32-L33)

```diff
-       f: () => xI,
-       j: () => wI
+       i: () => uD,
+       m: () => xM,
+       q: () => sD,
+       u: () => lD,
+       w: () => ND,
+       z: () => IM,
+       B: () => ZD,
+       D: () => CD,
+       E: () => QM,
+       F: () => MM,
+       G: () => TM,
+       K: () => aM,
+       O: () => kM,
+       R: () => PM,
+       S: () => hD,
+       T: () => WD,
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L35-L61` → after: `L54-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L54-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L54-L188) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L35-L61)

```diff
-     var pI = iI(42152),
-       rI = iI(42145);
- 
-     function mI(II, JI) {
-       let [iI, pI, rI] = II;
-       return [0, .5, 1].map((II => ({
-         timeFraction: II,
-         rotation: {
-           ci: "catmull-rom-spline",
-           point: [iI, pI, rI + (.5 === II ? JI : 0)]
-         }
-       })))
-     }
- 
-     function EI(II, JI, iI) {
-       return {
- ... (11 more removed lines; see GitHub link above)
+     var TO = MO(754),
+       SO = MO(383),
+       HO = MO(897),
+       IO = MO(901),
+       uO = MO(13),
+       kO = MO(1687),
+       aO = MO(1636),
+       QO = MO(6945),
+       LO = MO(41380),
+       gO = MO(5684),
+       zO = MO(96),
+       EO = MO(748),
+       PO = MO(761),
+       xO = MO(972),
+       XO = MO(27),
+       pO = MO(964),
+ ... (119 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L63-L70` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L190-L195) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L63-L70)

```diff
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((II => ({
-               timeFraction: II,
-               rotation: {
-                 ci: "catmull-rom-spline",
-                 point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
-               }
-             })))
+           fragment: {
+             module: TO,
+             entryPoint: "fs",
+             targets: [{
+               format: MO
+             }]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L72-L73` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L197-L198) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: mI(II, iI)
+           primitive: {
+             topology: "triangle-list"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L75-L76` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L200-L201) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: mI(JI, -iI)
+           multisample: {
+             count: 4
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L78` → after: `L203-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L203-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L203-L243) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L78)

```diff
-         }
+         }),
+         HO = (DO, MO) => {
+           const TO = OO.createBuffer({
+             size: MO.byteLength,
+             usage: DO | GPUBufferUsage.COPY_DST
+           });
+           return OO.queue.writeBuffer(TO, 0, MO), TO
+         },
+         IO = HO(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
+         uO = HO(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
+         kO = HO(GPUBufferUsage.VERTEX, new Uint8Array(mO.flatMap((OO => {
+           let {
+             color: DO
+           } = OO;
+           return [...DO]
+         })))),
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L81-L93` → after: `L283-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L283-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L283-L318) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L81-L93)

```diff
-     const gI = EI([0, 0, 0], [0, 0, 0], .07),
-       wI = (0, rI.b)((0, pI.h)(gI), "mobIdle"),
-       MI = EI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       uI = EI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       xI = (0, rI.b)((0, pI.h)(MI), "gunReady"),
-       kI = (0, rI.b)((0, pI.h)(uI), "gunAimed")
-   },
-   42145: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => rI,
-       e: () => mI
-     });
-     const pI = new WeakMap;
+     async function VO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hO,
+         TO = null,
+         SO = !1;
+       const HO = async () => {
+         const MO = await OO.requestAdapter({
+           powerPreference: RO.b
+         });
+         if (null === MO) return "error";
+         const HO = await MO.requestDevice();
+         if (SO) return HO.destroy(), "timeout";
+         TO = HO;
+         const IO = TO.lost.then((() => "error")),
+           uO = await Promise.race([vO(TO, DO), IO]);
+         return "error" === uO ? "error" : function(OO) {
+           return !(OO.length < JO * qO) && tO.every((DO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L95-L96` → after: `L320-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L320-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L320-L330) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L95-L96)

```diff
-     function rI(II, JI) {
-       return pI.set(II, JI), II
+     function GO() {
+       try {
+         return new URLSearchParams(window.location.search).has(bO)
+       } catch {
+         return !1
+       }
+     }
+     async function nO(OO, DO) {
+       const MO = navigator.gpu,
+         TO = void 0 === MO ? "error" : await VO(MO, DO);
+       return OO && (0, AO.v)(TO, DO), console.info(`Old Intel draw check: ${TO}.`), TO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L100-L101` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L338) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L100-L101)

```diff
-       var JI;
-       return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
+       return OO.includes("Web page caused context loss and was blocked")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L113-L117` → after: `L341-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L341-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L341-L351) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L113-L117)

```diff
-     function EI(II) {
-       var JI;
-       return {
-         ...rI.e.store,
-         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
+     function HD() {
+       const OO = document.createElement("canvas");
+       let DO = "";
+       OO.addEventListener("webglcontextcreationerror", (OO => {
+         DO = OO.statusMessage
+       }));
+       try {
+         var MO, TO;
+         null === (MO = OO.getContext("webgl")) || void 0 === MO || null === (TO = MO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
+       } catch (SO) {
+         return String(SO)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L121-L130` → after: `L356-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L356-L363) · [Before (L121-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L121-L130)

```diff
-     function gI(II, JI) {
-       II instanceof Promise ? II.then(JI).catch((II => {
-         console.error("Couldn't open the preview", II)
-       })) : JI(II)
-     }
-     class wI {
-       constructor(II) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
-           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
-         }))
+     function ID(OO) {
+       let DO;
+       try {
+         DO = OO.getContext("webgl", {
+           powerPreference: RO.b
+         })
+       } catch {
+         DO = null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L132-L134` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L365-L371) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L132-L134)

```diff
-       show(II) {
-         var JI;
-         this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
+       if (null === DO) return null;
+       let MO = null;
+       try {
+         const OO = DO.getParameter(DO.MAX_TEXTURE_SIZE);
+         MO = "number" === typeof OO && OO > 0 ? OO : null
+       } catch {
+         MO = null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L136` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L373) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L136)

```diff
-       resize(II, JI) {
+       try {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L138-L143` → after: `L375-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L375-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L375-L433) · [Before (L138-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L138-L143)

```diff
-         this.size = {
-           width: II,
-           height: JI
-         }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
-       }
-       close() {
+         null === (TO = DO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
+       } catch {}
+       return MO
+     }
+     const uD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       kD = "mali_valhall",
+       aD = "mali_bifrost",
+       QD = "adreno_6",
+       LD = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const gD = new Set(["nvidia_pre_turing"]),
+       zD = new Set(["intel_gen7_8"]),
+       ED = new Set(["intel_gen11"]);
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L145-L146` → after: `L435-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L435-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L435-L450) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L145-L146)

```diff
-         this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
-       }
+         const MO = function(OO, DO, MO) {
+           const TO = DO.architecture.toLowerCase(),
+             SO = OO => "" === TO || OO.includes(TO);
+           if ("windows" !== OO || "amd" !== (0, zO.normaliseGpuVendor)(DO.vendor) || ![...xD.values()].some(SO)) return !1;
+           const IO = MO(),
+             uO = null === IO ? void 0 : (0, HO.n)(IO.renderer),
+             kO = void 0 === uO ? void 0 : xD.get(uO);
+           return void 0 !== kO && SO(kO)
+         }(null !== (DO = (0, zO.pageOperatingSystem)()) && void 0 !== DO ? DO : "other", OO, (() => {
+           var OO;
+           return null !== (OO = (0, RO.n)()) && void 0 !== OO ? OO : (0, RO.y)()
+         }));
+         if (!MO) return null;
+         const SO = EO.b.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== SO && TO.tb.has(SO) ? "vega_webgl2" : SO
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L148-L155` → after: `L452-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L452-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L452-L463) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L148-L155)

```diff
-     class MI {
-       constructor(II) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
-           if (this.closed) II.close();
-           else {
-             this.opened = II, null !== this.size && II.resize(...this.size);
-             for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
-             null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
+ 
+     function sD() {
+       var OO;
+       return {
+         gpu: null !== (OO = navigator.gpu) && void 0 !== OO ? OO : null,
+         webgl2: dO.e,
+         webgl1: () => function(OO) {
+           let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO.c;
+           try {
+             DO = OO.getContext("webgl")
+           } catch {
+             DO = null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L157-L172` → after: `L465-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L465-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L465-L550) · [Before (L157-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L157-L172)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var II, JI;
-         return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
-       }
-       setCosmetic(II, JI) {
-         var iI;
-         this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
-       }
-       setNametag(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
+           if (null === DO) return [MD];
+           const TO = [];
+           try {
+             for (const SO of MO.extensions) null === DO.getExtension(SO) && TO.push(SO);
+             for (const [SO, HO] of Object.entries(MO.limits)) {
+               const OO = DO[SO],
+                 MO = "number" === typeof OO ? DO.getParameter(OO) : null;
+               ("number" !== typeof MO || MO < HO) && TO.push(`limit:${SO}`)
+             }
+             const OO = DO.getShaderPrecisionFormat(DO.VERTEX_SHADER, DO.HIGH_FLOAT);
+             (null === OO || OO.precision < MO.vertexHighFloatBits) && TO.push("precision:vertex_high_float")
+           } catch {
+             TO.push(TD)
+           }
+           try {
+             var SO;
+ ... (70 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L174-L176` → after: `L552-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L552-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L552-L586) · [Before (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L174-L176)

```diff
-       playEmote(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
+     }
+ 
+     function AD() {
+       var OO, DO;
+       return null !== (OO = null === (DO = eD(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === DO ? void 0 : DO.asked) && void 0 !== OO ? OO : null
+     }
+     let RD = null;
+ 
+     function jD() {
+       return RD
+     }
+ 
+     function eD() {
+       let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, kO.k)("render") && "webgl1" === (0, kO.i)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L178-L180` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L588-L595) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L178-L180)

```diff
-       setArmour(II) {
-         var JI;
-         this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
+       return null
+     }
+ 
+     function yD(OO) {
+       try {
+         return OO()
+       } catch {
+         return null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L182-L184` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L597-L603) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L182-L184)

```diff
-       setParked(II) {
-         var JI;
-         this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
+     }
+ 
+     function iD(OO) {
+       try {
+         return OO()
+       } catch {
+         return !1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L186-L188` → after: `L605-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L605-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L605-L708) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L186-L188)

```diff
-       setStill(II) {
-         var JI;
-         this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
+     }
+ 
+     function YD(OO) {
+       return "lite" === OO ? "webgpu" : "webgl2" === OO || "babylon" === OO ? "webgl" : null
+     }
+ 
+     function WD(OO) {
+       return "none" === OO || "compatibility_mode" === OO
+     }
+     async function fD() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD();
+       const DO = await async function(OO) {
+         var DO, MO, TO, SO, HO, uO, kO, aO, QO, LO;
+         const gO = dD(OO),
+           {
+             source: zO
+ ... (88 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L190-L192` → after: `L710-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L710-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L710-L767) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L190-L192)

```diff
-       setOrbit(II) {
-         var JI;
-         null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
+     }
+ 
+     function ND(OO, DO, MO) {
+       let {
+         intelGen9: TO,
+         webGlArm: SO,
+         webGlDefaultFamily: HO
+       } = DO;
+       return "default" !== OO ? null : TO && MO.intelGen9OnWebGl() ? "intel_gen9" : null !== SO && MO.gpuClassOnWebGl(SO) ? "gpu_class_webgl" : HO ? "gpu_wasm_arm" : null
+     }
+ 
+     function lD(OO, DO) {
+       let {
+         source: MO
+       } = DO;
+       return "pack" === MO || "claim" === MO ? void 0 : (0, lO.i)(MO, OO.defaultCompatibility)
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L194-L196` → after: `L769-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L769-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L769-L777) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L194-L196)

```diff
-       resetCamera() {
-         var II;
-         null === (II = this.opened) || void 0 === II || II.resetCamera()
+     }
+     let qD = !1;
+     async function hD(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD();
+       if (null === OO) return null;
+       const MO = await fD(DO);
+       return qD = !("missing" in MO) && "webgpu" === MO.backend && "claim" === MO.source, "missing" in MO ? MO : {
+         ...MO,
+         load: OO[MO.backend]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L198` → after: `L779-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L779-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L779-L795) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L198)

```diff
-       setZoom(II) {
+     }
+ 
+     function rD(OO, DO, MO) {
+       var TO;
+       return "webgpu" === OO.backend && (null !== (TO = DM(OO, DO, "indirectDraws", "off", "on")) && void 0 !== TO ? TO : cD(OO, MO))
+     }
+ 
+     function cD(OO, DO) {
+       return "vega_webgpu_no_indirect" === OO.vegaArm || (!(null === OO.adapter || !(0, wO.w)(OO.adapter, DO) || "gen9_no_indirect" !== EO.b.intel_gen9_indirect_v1) || (!(null === OO.adapter || !(0, wO.v)(OO.adapter, DO)) || null))
+     }
+     async function JD(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD().gpu,
+         TO = arguments.length > 3 ? arguments[3] : void 0;
+       const SO = rD(OO, DO, TO);
+       if (null !== SO) return SO;
+       if (null === MO) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L200` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L797-L802) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L200)

```diff
-         null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
+         const OO = await (0, iO.k)(MO.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async OO => (null !== OO && await (0, jO.e)(OO), OO))), zM, `the low-power requestAdapter didn't settle in ${zM/1e3} s`);
+         return (0, wO.v)(null !== (HO = null === OO || void 0 === OO ? void 0 : OO.info) && void 0 !== HO ? HO : {}, TO)
+       } catch (IO) {
+         return IO instanceof iO.e
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L202` → after: `L804-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L804-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L804-L842) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L202)

```diff
-       async untilDrawn(II) {
+     }
+ 
+     function BD(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, zO.pageOperatingSystem)();
+       if ("webgpu" !== OO.backend) return !1;
+       const SO = DM(OO, DO, "terrainFetch", "texture", "storage");
+       return null !== SO ? SO : null !== OO.adapter && ((0, wO.q)(OO.adapter, MO) || (0, wO.o)(OO.adapter, TO))
+     }
+ 
+     function mD(OO, DO) {
+       if ("webgpu" !== OO.backend) return !1;
+       const MO = DM(OO, DO, "skyOrder", "early", "last");
+       return null !== MO ? MO : null !== OO.adapter && (0, IO.h)(OO.adapter.vendor, OO.adapter.architecture) === kD
+     }
+     const FD = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L204-L210` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L844-L847) · [Before (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L204-L210)

```diff
-         await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
-       }
-       drawWaitState() {
-         var II, JI, iI;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
+         const TO = !0 === DM(OO, DO, "glFenceTrim", "on", "off"),
+           SO = !0 === DM(OO, DO, "constantArrays", "on", "off"),
+           HO = null !== (MO = DM(OO, DO, "particleRecords", "inst", "tex")) && void 0 !== MO ? MO : "inst" === EO.b.infernal_records_inst_v1;
+         return (TO ? NO.d : 0) | (SO ? NO.c : 0) | (HO ? NO.f : 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L212-L222` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L849-L850) · [Before (L212-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L212-L222)

```diff
-       cantDraw() {
-         var II, JI, iI;
-         return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
-       }
-       resize() {
-         for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
-         this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
-       }
-       close() {
-         var II;
-         this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
+       if ("webgpu" === OO.backend) {
+         return (!0 === DM(OO, DO, "gpuWorkDoneTrim", "on", "off") ? NO.e : 0) | ("vega_webgpu_pacing" === OO.vegaArm ? NO.j : 0)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L225-L238` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L854-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L854-L902) · [Before (L225-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L225-L238)

```diff
-     const uI = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(II) {
-         this.host = II
-       }
-       setDefaultHost(II) {
-         this.makeDefault = II
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+ 
+     function GD(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zO.pageOperatingSystem)();
+       if ("webgl" !== OO.backend) return 0;
+       const TO = DM(OO, DO, "vaoPool", "1", "0");
+       if (!(null !== TO && void 0 !== TO ? TO : "ios" === MO)) return 0;
+       const SO = !0 === DM(OO, DO, "vaoPoolSize", "256", "64");
+       return NO.p | (SO ? NO.l : 0)
+     }
+ 
+     function nD(OO, DO) {
+       return "webgpu" !== OO.backend || DO && (null === OO.adapter || !(0, pO.O)(OO.adapter))
+     }
+ 
+     function OM(OO, DO, MO, TO) {
+       const SO = new URLSearchParams(DO).get(MO),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L240` → after: `L904-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L904-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L904-L918) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L240)

```diff
-         return this.host
+       }(OO, uO.e, MO) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const HM = "framePacing";
+ 
+     function IM(OO, DO) {
+       const MO = OM("webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) ? DO : null, OO, HM, (OO => /^\d{1,9}$/.test(OO)));
+       return null !== MO ? Number(MO) : "webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) && "vega_webgpu_pacing" === DO.vegaArm ? XD : void 0
+     }
+ 
+     function uM() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
+       try {
+         return "webgpu" === YD(new URLSearchParams(OO).get(LO.c))
+       } catch {
+         return !1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L242-L243` → after: `L920-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L920-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L920-L962) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L242-L243)

```diff
-       openMob(II) {
-         return new wI(this.current().openMob(II))
+     }
+ 
+     function kM(OO) {
+       return !!aM(OO) || OO instanceof Error && !(OO instanceof WebAssembly.RuntimeError) && OO.message.startsWith(`${eO.j.RenderSurfaceUnusable}:`)
+     }
+ 
+     function aM(OO) {
+       const {
+         name: DO,
+         message: MO
+       } = null !== OO && void 0 !== OO ? OO : {};
+       return "InvalidStateError" === DO && "string" === typeof MO && MO.startsWith("GPUDevice.")
+     }
+ 
+     function QM(OO) {
+       const DO = OO;
+ ... (27 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L245-L246` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L964-L971) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L245-L246)

```diff
-       openPet(II) {
-         return new wI(this.current().openPet(II))
+     }
+     async function xM(OO, DO, MO, TO, SO, HO) {
+       if ("function" !== typeof OO.NOO) throw new Error("this core has no set_renderer");
+       const IO = await PM(DO, gM, MO, SO, TO, HO);
+       try {
+         OO.NOO(IO)
+       } catch (uO) {
+         throw XM(IO), uO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L248-L249` → after: `L973-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L973-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L973-L1040) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L248-L249)

```diff
-       openMobLineup(II) {
-         return new wI(this.current().openMobLineup(II))
+     }
+ 
+     function XM(OO) {
+       try {
+         OO.free()
+       } catch {}
+     }
+   },
+   41389: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+     });
+     const TO = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (52 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L251-L252` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1042-L1043) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L251-L252)

```diff
-       client() {
-         return this.current().client
+       Bp() {
+         return this.module.Bp()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L254-L255` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1045-L1046) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L254-L255)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       loaded(OO) {
+         return this.module.xDO(kO[OO])
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L257-L258` → after: `L1048-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1048-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1048-L1057) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L257-L258)

```diff
-       openCharacter(II, JI) {
-         return new MI(this.current().openCharacter(II, JI))
+       ensure(OO) {
+         if (this.loaded(OO)) return Promise.resolve();
+         const DO = this.loading[OO] ??= PO(OO).then((DO => {
+           var MO;
+           const SO = this.module.XDO(kO[OO], DO);
+           if (SO !== aO) throw SO === LO && (0, TO.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${OO} look's file was refused (${null!==(MO=zO[SO])&&void 0!==MO?MO:SO})`)
+         }));
+         return DO.catch((() => {
+           this.loading[OO] === DO && delete this.loading[OO]
+         })), DO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L261` → after: `L1059-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1059-L1064) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L260-L261)

```diff
-     };
-     (0, mI.e)((() => uI.client()))
+     }
+ 
+     function XO(OO) {
+       const DO = OO;
+       return "function" !== typeof DO.XDO || "function" !== typeof DO.xDO ? null : new xO(DO)
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L263` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1066) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L263)

```diff
-   39196: (II, JI, iI) => {
+   41400: (OO, DO, MO) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L265-L267` → after: `L1068-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1068-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1068-L1071) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L265-L267)

```diff
-       b: () => pI.c,
-       c: () => EI,
-       g: () => pI.f
+       e: () => TO,
+       f: () => IO,
+       j: () => SO,
+       n: () => HO
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L269` → after: `L1073-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1073-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1073-L1081) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L269)

```diff
-     var pI = iI(39205);
+     const TO = 1e4;
+ 
+     function SO(OO) {
+       return OO instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(OO.message)
+     }
+ 
+     function HO(OO) {
+       return OO instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(OO.message)
+     }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L272` → after: `L1084-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1084-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1084-L1093) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L272)

```diff
-         this.load = II, this.loaded = null, this.loading = null
+         var DO, MO;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = OO => {
+           var DO;
+           OO.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (DO = this.wake) || void 0 === DO || DO.call(this)
+         }, this.onRestored = () => {
+           var OO;
+           this.restoredSeen = !0, null === (OO = this.wake) || void 0 === OO || OO.call(this)
+         };
+         const TO = OO;
+         this.target = "function" === typeof(null === TO || void 0 === TO ? void 0 : TO.addEventListener) && "function" === typeof TO.removeEventListener ? TO : null, null === (DO = this.target) || void 0 === DO || DO.addEventListener("webglcontextlost", this.onLost), null === (MO … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L274-L277` → after: `L1095-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1095-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1095-L1115) · [Before (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L274-L277)

```diff
-       run(II) {
-         return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
-           throw this.loading = null, II
-         })), this.loading.then(II))
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const OO = Date.now();
+         return new Promise((DO => {
+           let MO = null;
+           const SO = OO => {
+               this.wake = null, null !== MO && clearTimeout(MO), DO(OO)
+             },
+             HO = () => {
+               if (this.restoredSeen) return void SO("restored");
+               null !== MO && clearTimeout(MO);
+               const DO = Date.now() - OO,
+                 IO = this.lossSeen ? TO : 1e3;
+               DO >= IO ? SO(this.lossSeen ? "not_restored" : "no_loss_event") : MO = setTimeout(HO, IO - DO)
+             };
+           this.wake = HO, HO()
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L280-L282` → after: `L1118-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1118-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1118-L1270) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L280-L282)

```diff
-     class mI {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(3 … [truncated]
+   },
+   41407: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => QO,
+       d: () => kO,
+       e: () => aO,
+       f: () => EO,
+       j: () => zO,
+       l: () => gO,
+       p: () => LO,
+       s: () => xO,
+       t: () => PO
+     });
+     var TO = MO(748),
+       SO = MO(96);
+     const HO = 1,
+ ... (137 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L284-L285` → after: `L1272-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1272-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1272-L1290) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L284-L285)

```diff
-       openMob(II) {
-         return this.mobScene.run((JI => JI.openMobPreview(II)))
+     }
+     var lO = MO(41484),
+       dO = MO(2218),
+       qO = MO(994);
+ 
+     function hO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (OO) {
+         case "override":
+           return `override:${null!==DO&&void 0!==DO?DO:"unknown"}`;
+         case "setting":
+           return `setting:${(0,qO.p)(!1,MO)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L287-L288` → after: `L1292-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1292-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1292-L1368) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L287-L288)

```diff
-       openPet(II) {
-         return this.mobScene.run((JI => JI.openPetPreview(II)))
+     }
+     var rO = MO(41409);
+     const cO = "wasmJoinBuild";
+     let JO = null,
+       BO = null,
+       mO = null;
+ 
+     function FO(OO) {
+       mO = OO
+     }
+     let tO = !1;
+ 
+     function oO() {
+       tO = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L290-L291` → after: `L1370-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1370-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1370-L1497) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L290-L291)

```diff
-       openMobLineup(II) {
-         return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
+       return JO
+     }
+ 
+     function kD() {
+       return BO
+     }
+ 
+     function aD(OO) {
+       return OO ? OO.load() : Promise.resolve().then((function() {
+         var OO = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw OO.code = "MODULE_NOT_FOUND", OO
+       })).then((OO => OO.bloxdWasmClient))
+     }
+ 
+     function QD(OO) {
+       QO.g.setItem(cO, OO)
+ ... (112 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L293-L294` → after: `L1499-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1499-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1499-L1523) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L293-L294)

```diff
-       openCharacter(II, JI) {
-         return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
+     }
+   },
+   41418: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => aO,
+       f: () => uO,
+       i: () => QO,
+       l: () => IO
+     });
+     var TO = MO(976),
+       SO = MO(990);
+     let HO;
+ 
+     function IO(OO) {
+       var DO;
+       const MO = HO;
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L299` → after: `L1528-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1528-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1528-L1541) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L299)

```diff
-       return pI.f.openMobLineup(II)
+       var DO;
+       const MO = null === OO || void 0 === OO || null === (DO = OO.N7) || void 0 === DO ? void 0 : DO.call(OO),
+         TO = null === OO || void 0 === OO ? void 0 : OO.R7();
+       if (void 0 === TO) return;
+       const SO = new Error(TO);
+       return void 0 !== MO && (SO.reason = MO), SO
+     }
+ 
+     function aO(OO) {
+       return OO instanceof Error ? OO : void 0
+     }
+ 
+     function QO(OO, DO) {
+       return "lost" !== OO && "frames_refused" !== OO ? {} : (0, TO.m)("frames_refused" === OO ? OO : null === DO || void 0 === DO ? void 0 : DO.reason, null === DO || void 0 === DO ? void 0 : DO.message)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L303-L305` → after: `L1544-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1544-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1544-L1547) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L303-L305)

```diff
-   69280: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       FrontlineMvpLineup: () => uI
+   41459: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO,
+       e: () => HO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L307-L330` → after: `L1549-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1549-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1549-L1569) · [Before (L307-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L307-L330)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(39196),
-       gI = iI(42143),
-       wI = iI(42162),
-       MI = iI(1453);
-     const uI = (0, pI.memo)((function(II) {
-       let {
-         players: JI,
-         className: iI
-       } = II;
-       const rI = (0, pI.useRef)(null),
-         uI = (0, pI.useMemo)((() => JI.map((II => {
-           let {
-             cosmetics: JI,
- ... (8 more removed lines; see GitHub link above)
+     var TO = MO(41468);
+     const SO = new WeakSet;
+     const HO = {
+         webgpu: async () => (function() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+           if (void 0 === OO || SO.has(OO.prototype)) return;
+           SO.add(OO.prototype);
+           const DO = OO.prototype.requestDevice;
+           OO.prototype.requestDevice = function(OO) {
+             var MO;
+             const SO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.requiredLimits) && void 0 !== MO ? MO : {},
+               HO = Object.keys(SO).filter((OO => !(OO in this.limits)));
+             if (0 === HO.length) return DO.call(this, OO);
+             const IO = Object.fromEntries(Object.entries(SO).filter((OO => {
+               let [DO] = OO;
+               return DO in this.limits
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L332-L358` → after: `L1571-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1571-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/295.js#L1571-L1696) · [Before (L332-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/295.js#L332-L358)

```diff
-         }))), [JI]),
-         xI = function(II) {
-           const [JI, iI] = (0, pI.useState)([]);
-           return (0, pI.useEffect)((() => {
-             iI(II.map((() => !1)));
-             const JI = II.map(((II, JI) => {
-               let {
-                 showAfterMs: pI
-               } = II;
-               return window.setTimeout((() => {
-                 iI((II => II.map(((II, iI) => II || iI === JI))))
-               }), pI)
-             }));
-             return () => {
-               for (const II of JI) window.clearTimeout(II)
-             }
- ... (11 more removed lines; see GitHub link above)
+         }(), (await MO.e(8).then((() => MO(46402)))).bloxdWasmWebgpu),
+         webgl: async () => (await MO.e(6).then((() => MO(46406)))).bloxdWasmWebgl,
+         webgl1: async () => (await MO.e(7).then((() => MO(46416)))).bloxdWasmWebgl1
+       },
+       IO = async () => (await MO.e(5).then((() => MO(46425)))).compileAnimationPackInWasm
+   },
+   41455: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO
+     });
+     var TO = MO(901),
+       SO = MO(96),
+       HO = MO(732);
+     const IO = new Set(["android", "ios"]);
+     let uO = null;
+ 
+ ... (110 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   69286: (II, JI, iI) => {
+   38979: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L6)

```diff
-       MobPreview: () => xI
+       MAX_BLOCK_ID: () => TO,
+       armourReductionOf: () => JO,
+       clipSizeOf: () => cO,
+       creativeAltNames: () => kD,
+       creativeCategoryOf: () => OD,
+       creativeItemCategories: () => uO,
+       creativeItemCategoryIcons: () => kO,
+       creativeItemIds: () => nO,
+       dashImpulseOf: () => BO,
+       descriptionOf: () => qO,
+       displayNameOf: () => dO,
+       dropsNothing: () => tO,
+       enchantmentPerksOf: () => bO,
+       gunTypeOf: () => FO,
+       harvestsNullLevelOf: () => oO,
+       isDevOnlyItem: () => SD,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L14` → after: `L32-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L32-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L32-L52) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L14)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(42162),
-       gI = iI(39196),
-       wI = iI(42143),
-       MI = iI(1453);
+     const TO = 8832,
+       SO = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       HO = "S-$SW$$R&$WX2$)$'$)$4$)$X*$I6$-$%$%$FU1$[U1$%%%$]5$b7$VY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$SP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%R_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$% … [truncated]
+       IO = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       uO = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       kO = {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L17` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L55-L59) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L17)

```diff
-       return gI.g.openMob(II)
+       let DO = null;
+       return MO => {
+         var TO;
+         return DO ??= (0, QO.C)(OO, 10405), null !== (TO = DO[MO]) && void 0 !== TO ? TO : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L46-L60` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L63-L69) · [Before (L46-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L46-L60)

```diff
-       const mI = (0, pI.useRef)(null),
-         {
-           width: EI,
-           height: gI
-         } = (0, rI.c)(II);
-       (0, pI.useEffect)((() => {
-         const iI = JI(II.current);
-         return mI.current = iI, () => {
-           iI.close(), mI.current = null
-         }
-       }), [II, JI]), (0, pI.useEffect)((() => {
-         EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
-       }), [EI, gI]), (0, pI.useEffect)((() => {
-         mI.current.show(iI)
-       }), [iI])
+       const TO = gO(OO);
+       let SO = null,
+         HO = [];
+       return OO => {
+         const IO = TO(OO);
+         if (0 !== IO) return null === SO && (SO = DO.split(QO.t), HO = new Array(SO.length)), HO[IO - 1] ??= MO(SO[IO - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L72-L80` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L72-L73) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L72-L80)

```diff
-     function mI(II, JI) {
-       let [iI, pI, rI] = II;
-       return [0, .5, 1].map((II => ({
-         timeFraction: II,
-         rotation: {
-           ci: "catmull-rom-spline",
-           point: [iI, pI, rI + (.5 === II ? JI : 0)]
-         }
-       })))
+     function EO(OO) {
+       return OO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L84-L113` → after: `L86-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L86-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L86-L165) · [Before (L84-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L84-L113)

```diff
-       return {
-         Hi: 3200,
-         loop: !0,
-         Zi: {
-           Root: {
-             timeline: [0, .5, 1].map((II => ({
-               timeFraction: II,
-               position: {
-                 ci: "catmull-rom-spline",
-                 point: [0, .5 === II ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((II => ({
-               timeFraction: II,
- ... (14 more removed lines; see GitHub link above)
+       CO !== (0, aO.l)() && (CO = (0, aO.l)(), pO.clear(), wO.clear());
+       let TO = OO.get(DO);
+       return void 0 === TO && (TO = MO(), void 0 !== TO && OO.set(DO, TO)), TO
+     }
+     const KO = zO("_$CW+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       UO = zO("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       sO = zO(".IE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       AO = zO("&cW+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       RO = zO("$TY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       jO = zO(">IE,#%#)$)%9$", "none|sniper", EO),
+       eO = zO("*IE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", EO),
+       yO = gO("]%__+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       iO = gO("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       YO = zO("$VW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (OO => "" === OO ? null : Number(OO))),
+       WO = zO("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       fO = zO(",CW+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L133-L136` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L170) · [Before (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L133-L136)

```diff
-       return {
-         ...rI.e.store,
-         yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
-       }
+       return null !== (DO = fO(OO)) && void 0 !== DO ? DO : LO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L139-L142` → after: `L174-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L174-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L174-L182) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L139-L142)

```diff
-     function gI(II, JI) {
-       II instanceof Promise ? II.then(JI).catch((II => {
-         console.error("Couldn't open the preview", II)
-       })) : JI(II)
+     function nO() {
+       if (null === GO) {
+         const OO = [],
+           DO = new QO.x(SO);
+         let MO = 0;
+         for (; !DO.done;) MO += (0, QO.K)(DO.next()), OO.push(MO);
+         GO = Object.freeze(OO)
+       }
+       return GO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L144-L164` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L184-L186) · [Before (L144-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L144-L164)

```diff
-     class wI {
-       constructor(II) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
-           this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
-         }))
-       }
-       show(II) {
-         var JI;
-         this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
-       }
-       resize(II, JI) {
-         var iI;
-         this.size = {
-           width: II,
-           height: JI
-         }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function OD(OO) {
+       return NO(OO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L166-L241` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L188-L191) · [Before (L166-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L166-L241)

```diff
-     class MI {
-       constructor(II) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
-           if (this.closed) II.close();
-           else {
-             this.opened = II, null !== this.size && II.resize(...this.size);
-             for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
-             null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var II, JI;
- ... (60 more removed lines; see GitHub link above)
+ 
+     function DD(OO, DO) {
+       var MO;
+       return 0 !== ((null !== (MO = lO(OO)) && void 0 !== MO ? MO : 0) & DO)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L243-L296` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L193-L195) · [Before (L243-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L243-L296)

```diff
-     const uI = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(II) {
-         this.host = II
-       }
-       setDefaultHost(II) {
-         this.makeDefault = II
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (38 more removed lines; see GitHub link above)
+ 
+     function MD(OO) {
+       return DD(OO, QO.d.OnlyInSearch)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L298-L313` → after: `L197-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L197-L203) · [Before (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L298-L313)

```diff
-     class mI {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(3 … [truncated]
-       }
-       openMob(II) {
-         return this.mobScene.run((JI => JI.openMobPreview(II)))
-       }
-       openPet(II) {
-         return this.mobScene.run((JI => JI.openPetPreview(II)))
-       }
-       openMobLineup(II) {
-         return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
-       }
-       openCharacter(II, JI) {
-         return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
-       }
+ 
+     function TD(OO) {
+       return DD(OO, QO.d.OnlyInCategory)
+     }
+ 
+     function SD(OO) {
+       return DD(OO, QO.d.DevOnly)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L317` → after: `L207-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L207-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/296.js#L207-L231) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/296.js#L317)

```diff
-       return pI.f.openMobLineup(II)
+       return !DD(OO, QO.d.HiddenByDefault) && void 0
+     }
+ 
+     function ID(OO, DO, MO, TO) {
+       var SO;
+       const HO = null !== (SO = lO(OO)) && void 0 !== SO ? SO : 0;
+       return 0 !== (HO & QO.d.DisabledInPublicLobbies) && DO || 0 !== (HO & QO.d.DisabledInProduction) && !0 || !MO || !TO && 0 !== (HO & QO.d.DevOnly)
+     }
+     let uD = null;
+ 
+     function kD() {
+       if (null === uD) {
+         const OO = IO.split(QO.t),
+           DO = new Map,
+           MO = new QO.x(HO);
+         let TO = 0,
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6)

```diff
-   42112: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => rJ
+   39163: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => KO,
+       c: () => sO,
+       e: () => UO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L12` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L10-L22) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L12)

```diff
-     var pI = iI(66);
-     const rI = "newPlayerDeal",
-       mI = 36e5,
-       EI = [4, 12, 20, 20, 30];
-     const gI = 12 * mI;
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(4238),
+       IO = MO(1564),
+       uO = MO(1940),
+       kO = MO(1844),
+       aO = MO(1489),
+       QO = MO(13),
+       LO = MO(1372),
+       gO = MO(39166),
+       zO = MO(39171),
+       EO = MO(39197);
+     const PO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14-L15` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L24-L36) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L14-L15)

```diff
-     function wI(II) {
-       return II - gI
+     function xO(OO, DO) {
+       const MO = 0 === OO.kills ? null : DO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : PO[Math.min(OO.kills, PO.length - 1)]);
+       if (0 === OO.beds) return null !== MO && void 0 !== MO ? MO : "";
+       if (null === MO) return 1 === OO.beds ? DO("postMatch:potgBedBreak") : DO("postMatch:potgBedBreaks", {
+         count: String(OO.beds)
+       });
+       const TO = 1 === OO.beds ? DO("postMatch:potgBedBreakJoined") : DO("postMatch:potgBedBreaks", {
+         count: String(OO.beds)
+       });
+       return DO("postMatch:potgKillsAndBeds", {
+         kills: MO,
+         beds: TO
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L18-L20` → after: `L43-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L43-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L43-L61) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L18-L20)

```diff
-     function MI(II, JI, iI) {
-       const pI = wI(iI);
-       return JI >= pI && JI < iI && (null === II.lastShownAt || II.lastShownAt < pI)
+     function ZO() {
+       const OO = UO(),
+         DO = function() {
+           const [OO, DO] = (0, TO.useState)(wO);
+           return (0, TO.useEffect)((() => {
+             const OO = () => {
+               DO(wO)
+             };
+             return CO.add(OO), OO(), () => {
+               CO.delete(OO)
+             }
+           }), []), OO
+         }(),
+         MO = (0, XO.l)(),
+         SO = (0, gO.d)(),
+         {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L23-L61` → after: `L64-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L64-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L64-L93) · [Before (L23-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L23-L61)

```diff
-     function uI(II, JI) {
-       const {
-         arrival: iI,
-         now: pI,
-         endsAt: rI,
-         playedOnDevice: gI
-       } = JI;
-       return !(pI >= rI || !gI) && (!(!MI(II, pI, rI) && 0 !== II.shownCount && null !== II.lastShownAt) || "open" === iI && pI - II.lastShownAt >= (wI = II.shownCount, EI[Math.min(Math.max(wI, 1), EI.length) - 1] * mI));
-       var wI
-     }
-     var xI = iI(453),
-       kI = iI(2048),
-       eI = iI(12),
-       PI = iI(2228),
-       DI = iI(2771),
-       LI = iI(4836),
- ... (23 more removed lines; see GitHub link above)
+     function KO() {
+       const OO = ZO(),
+         DO = function() {
+           const {
+             isTouchScreen: OO,
+             menuStack: DO
+           } = (0, QO.n)(["isTouchScreen", "menuStack"]);
+           return !OO && (0, LO.f)(DO) && !(0, LO.i)(DO, SO.s.SHOP) && !(0, LO.i)(DO, SO.s.WORLD_CODE)
+         }(),
+         {
+           crosshairGameView: MO
+         } = (0, QO.n)(["crosshairGameView"]);
+       return null === OO || !DO || MO ? null : (0, pO.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, pO.jsx)(sO, {
+           offer: OO,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L65-L67` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L97-L98) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L65-L67)

```diff
-         shownView: JI,
-         close: iI,
-         shownAt: rI
+         offer: DO,
+         close: MO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L71-L121` → after: `L102-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L102-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L102-L119) · [Before (L71-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L71-L121)

```diff
-       } = (0, WI.D)(), EI = (0, VI.J)(), {
-         purchaseUnderWay: gI,
-         notice: wI,
-         needsLogin: MI,
-         buyPack: uI
-       } = (0, tI.g)("popup", (() => {
-         iI(!1)
-       })), xI = null === EI;
-       (0, pI.useEffect)((() => {
-         xI && iI(!1)
-       }), [xI, iI]);
-       const kI = null !== EI && void 0 !== EI ? EI : JI;
-       (0, pI.useLayoutEffect)((() => {
-         rI.current = performance.now()
-       }), [rI]);
-       const eI = II => {
- ... (35 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       return (0, pO.jsxs)(IO.b, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== DO.play && (0, pO.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, pO.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: TO("postMatch:playOfTheGame", {
+               name: DO.play.name
+             })
+           }), (0, pO.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: xO(DO.play, TO)
+           })]
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L123-L125` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L121-L122) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L123-L125)

```diff
-             eI((() => {
-               iI(!0)
-             }))
+             var OO, MO;
+             (0, zO.k)(DO.key, null !== (OO = null === (MO = DO.play) || void 0 === MO ? void 0 : MO.playerEntityId) && void 0 !== OO ? OO : null).catch(EO.g)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L127` → after: `L124-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L124-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L124-L134) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L127)

```diff
-           children: mI("newPlayerDeal:noThanks")
+           analyticsClick: {
+             id: "post_match.watch_replay"
+           },
+           touchPressOn: "pointerup",
+           children: [(0, pO.jsx)(kO.b, {
+             name: "play"
+           }), " ", null !== DO.play ? TO("postMatch:watch") : TO("postMatch:watchMatch")]
+         }), void 0 !== MO && (0, pO.jsx)(uO.k, {
+           className: "MatchReplayCardClose",
+           onClick: MO,
+           touchPressOn: "pointerup"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L133-L139` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L148-L150) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L133-L139)

```diff
-       let {
-         arm: JI,
-         children: iI
-       } = II;
-       return (0, pI.useEffect)((() => {
-         (0, VI.B)(!0)
-       }), []), (0, VI.N)(JI, "popup"), iI
+       (0, SO.b)("shotDamageToShow", OO);
+       const DO = (0, TO.h)(OO);
+       (0, HO.f)("yourAttackHit", DO), (0, HO.f)("localGunHitmarker", OO), (0, HO.f)("damagedByOtherPlayer", DO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L143-L167` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L178) · [Before (L143-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L143-L167)

```diff
-       let JI = null;
-       const iI = {
-         current: 1 / 0
-       };
-       let pI = () => {};
-       ZI.NotificationProvider.showCustomPopup({
-         body: rI => (pI = rI, (0, SI.jsx)(dI, {
-           arm: II.arm,
-           children: (0, SI.jsx)(TI, {
-             shownView: II,
-             close: II => {
-               JI ??= II, rI()
-             },
-             shownAt: iI
-           })
-         })),
- ... (9 more removed lines; see GitHub link above)
+       return "CubeBlock" === OO || "SlabBlock" === OO || "StairsBlock" === OO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L175-L181` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L182) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L175-L181)

```diff
-       const JI = Date.now() + QI;
-       return new Promise((iI => {
-         const pI = () => {
-           II() ? (0, CI.e)() || ZI.NotificationProvider.hasPopup() || (0, nI.i)() || (0, VI.r)() || (0, PI.w)() ? Date.now() > JI ? iI(!1) : setTimeout(pI, RI) : iI(!0) : iI(!1)
-         };
-         pI()
-       }))
+       return TO(OO) || "TwoDBlock" === OO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L183-L185` → after: `L184-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L184-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L184-L222) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L183-L185)

```diff
-     const lI = "newPlayerDealPointerDeferred_";
-     let vI = !1,
-       zI = null;
+     MO.d(DO, {
+       e: () => TO,
+       f: () => SO
+     })
+   },
+   66482: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => nD
+     });
+     var TO = MO(63);
+     const SO = "bedwarsLobby";
+     var HO = MO(4260),
+       IO = MO(66484),
+       uO = MO(1348),
+       kO = MO.n(uO),
+       aO = MO(383),
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L188-L189` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L225) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L188-L189)

```diff
-       var iI;
-       return (null === (iI = zI) || void 0 === iI ? void 0 : iI.accountId) === JI && zI.shownCount === II.shownCount
+       return OO(jO["player" === DO ? "other" : DO])
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L192-L222` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L228-L234) · [Before (L192-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L192-L222)

```diff
-     function IJ(II, JI, iI) {
-       return !!BI(JI, iI) && (zI = null, (0, VI.v)(iI), aI(II), !0)
-     }
-     async function JJ(II, JI, iI, pI) {
-       if (vI) return !1;
-       let rI;
-       vI = !0;
-       try {
-         rI = await async function(II) {
-           const {
-             newPlayerDeal: JI,
-             counted: iI
-           } = await (0, hI.postJsonWithMetricsCookiesAndJsonResponse)(`${qI.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: II
-           }, {
-             retries: 1
- ... (15 more removed lines; see GitHub link above)
+     function yO(OO, DO) {
+       const [, MO, TO, SO, HO] = DO;
+       return "spectated" === MO ? "" === SO ? OO(`${RO}matchOver`) : OO(`${RO}teamWins`, {
+         team: (0, sO.l)(OO, SO)
+       }) : "win" === MO ? OO(`${RO}victory`) : 0 === TO || HO.length <= 2 ? OO(`${RO}defeat`) : OO(`${RO}placeTitle`, {
+         place: String(TO)
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L226` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L237) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L226)

```diff
-     function pJ(II, JI, iI, rI, mI) {
+     function iO(OO) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L228-L302` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L239-L245) · [Before (L228-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L228-L302)

```diff
-       const {
-         gameState: gI
-       } = (0, eI.o)(["gameState"]), kI = "landingPage" === gI, {
-         pointing: PI
-       } = (0, cI.f)(), DI = (0, pI.useRef)(PI);
-       DI.current = PI;
-       const LI = (0, pI.useRef)(II);
-       LI.current = II;
-       const XI = (0, pI.useRef)(JI);
-       XI.current = JI;
-       const qI = (0, pI.useRef)(iI);
-       qI.current = iI;
-       const [hI, ZI] = (0, pI.useState)(null), nI = (0, pI.useRef)(0), CI = (0, pI.useRef)(0), FI = (0, pI.useRef)(!1), NI = (0, pI.useCallback)((II => {
-         "open" === function(II) {
-           const JI = II ? (0, yI.getVisitSessionId)() : (0, yI.peekVisitSessionId)(),
-             iI = null !== JI && JI === iJ ? "return" : "open";
- ... (59 more removed lines; see GitHub link above)
+       const MO = null === (DO = (0, UO.e)(OO, "hud").wire) || void 0 === DO ? void 0 : DO[0],
+         {
+           wire: TO,
+           lobbyAt: SO
+         } = (0, UO.e)(OO, "roundEnd"),
+         HO = (0, KO.i)(SO) > 0;
+       return "ended" === MO && "roundEnd" === TO[0] && "spectated" !== TO[1] && HO ? TO : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L305` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L248-L251) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L305)

```diff
-     function rJ() {
+     function YO(OO) {
+       let {
+         result: DO
+       } = OO;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L307-L394` → after: `L253-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L253-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L253-L269) · [Before (L307-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L307-L394)

```diff
-         userContext: II
-       } = (0, NI.b)(), JI = (0, DI.usePurchasesAllowed)(), [iI, mI] = (0, pI.useState)(bI.h);
-       (0, pI.useEffect)((() => (mI((0, bI.h)()), (0, bI.j)(mI))), []);
-       const EI = (0, VI.b)(II);
-       ! function(II, JI, iI) {
-         const [mI, EI] = (0, pI.useState)(0);
-         (0, pI.useEffect)((() => {
-           if (!JI || null === II) return;
-           if (null !== iI) return void(0, VI.A)(II, (0, bI.d)());
-           if (null !== (0, VI.e)(II)) return;
-           let pI, mI = !1;
-           return (0, XI.getBillingClient)().getOfferings(rI).then((JI => {
-             let {
-               offering: iI
-             } = JI;
-             (0, VI.A)(II, null === iI ? [] : iI.packages.filter(LI.isPricedPackage))
- ... (72 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, pO.E)(), TO = DO[3];
+       return (0, AO.jsxs)("div", {
+         className: kO()("BedwarsResultHeading", {
+           Won: "win" === DO[1]
+         }),
+         children: [(0, AO.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: yO(MO, DO)
+         }), "" !== TO && (0, AO.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, sO.m)(TO),
+           children: MO(`${RO}teamWins`, {
+             team: (0, sO.l)(MO, TO)
+           })
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L418-L420` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L274-L275) · [Before (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L418-L420)

```diff
-         endsAt: JI,
-         className: iI,
-         children: pI
+         team: DO,
+         gone: MO = !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L422-L430` → after: `L277-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L277-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L277-L284) · [Before (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L422-L430)

```diff
-       return (0, PI.jsxs)(gI.d, {
-         level: 2,
-         as: "span",
-         className: mI()("NewPlayerDealClock", iI),
-         children: [(0, PI.jsx)(uI.d, {
-           name: "hourglass"
-         }), (0, PI.jsx)(MI.i, {
-           toTime: JI
-         }), pI]
+       return (0, AO.jsx)("span", {
+         className: kO()("BedwarsBedIcon", {
+           Gone: MO
+         }),
+         children: (0, AO.jsx)(ZO.e, {
+           itemName: (0, sO.e)(DO),
+           amount: 0
+         })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L436-L441` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L291-L292) · [Before (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L436-L441)

```diff
-         offered: JI,
-         needsLogin: iI,
-         busy: pI,
-         highlight: rI,
-         lit: MI,
-         onBuy: uI
+         store: MO,
+         titleKey: TO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L445-L454` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L296-L301) · [Before (L445-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L445-L454)

```diff
-       } = (0, EI.D)(), {
-         pack: LI
-       } = JI, XI = (0, kI.e)(JI.package), HI = DI("newPlayerDeal:split", {
-         usual: LI.usualGems.toLocaleString(),
-         bonus: (LI.gems - LI.usualGems).toLocaleString()
-       });
-       return (0, PI.jsxs)(gI.d, {
-         level: 2,
-         className: mI()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: rI
+       } = (0, pO.E)(), IO = (0, UO.e)(MO, "leaderboard"), uO = (0, UO.e)(MO, "spectators"), QO = (0, CO.n)(), [, LO = "", EO = "", xO = "", , ZO = []] = null !== (DO = (0, UO.e)(MO, "hud").wire) && void 0 !== DO ? DO : [], KO = ZO.filter((OO => OO[3] > 0)), jO = (0, sO.C)(KO, xO) … [truncated]
+       return (0, AO.jsx)(wO.j, {
+         titleId: "bedwarsBoardTitle",
+         title: SO(`${RO}${TO}`),
+         className: kO()("BedwarsBoard", {
+           BedwarsBoardCols3: lO(ZO.length)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L456-L481` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L303-L307) · [Before (L456-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L456-L481)

```diff
-         children: [(0, PI.jsxs)("div", {
-           className: "NewPlayerDealPackArt",
-           children: [MI && (0, PI.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
-             children: [(0, PI.jsx)("span", {
-               className: "NewPlayerDealPackRays"
-             }), (0, PI.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, PI.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, PI.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             })]
-           }), (0, PI.jsx)("img", {
-             src: eI.b[JI.tier],
- ... (10 more removed lines; see GitHub link above)
+         leading: (0, AO.jsxs)(XO.R, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, zO.b)()
+           },
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L483-L488` → after: `L309-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L309-L313) · [Before (L483-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L483-L488)

```diff
-             className: "NewPlayerDealPackAmount",
-             amount: LI.gems
-           }), MI && (0, PI.jsx)(gI.d, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealSplit",
+             name: "arrow-left"
+           }), " ", SO(`${RO}leave`)]
+         }),
+         meta: (0, AO.jsxs)(AO.Fragment, {
+           children: [LO && (0, AO.jsx)("span", {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L490-L491` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L315-L316) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L490-L491)

```diff
-           }), !MI && (0, PI.jsx)("span", {
-             className: "NewPlayerDealSplit",
+           }), EO && (0, AO.jsx)("span", {
+             className: "BedwarsBoardMutation",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L494-L505` → after: `L319-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L319-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L319-L344) · [Before (L494-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L494-L505)

```diff
-         }), (0, PI.jsx)(wI.p, {
-           className: "NewPlayerDealBuy",
-           loading: pI,
-           onClick: uI,
-           ariaLabel: DI("newPlayerDeal:buyLabel", {
-             amount: LI.gems.toLocaleString(),
-             price: XI
-           }),
-           children: DI(iI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
-             price: XI
-           })
-         })]
+         }),
+         footer: (0, AO.jsxs)(AO.Fragment, {
+           children: [(0, AO.jsx)("span", {
+             className: "BedwarsBoardWatching",
+             children: uO.length > 0 && (0, AO.jsxs)(AO.Fragment, {
+               children: [(0, AO.jsx)(PO.b, {
+                 name: "eye"
+               }), " ", SO(`${RO}watching`, {
+                 count: uO.length
+               }), " ", (0, AO.jsx)("span", {
+                 className: "BedwarsBoardWatchingNames",
+                 children: uO.map(QO).join(", ")
+               })]
+             })
+           }), (0, AO.jsx)(XO.f, {
+             onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L511-L517` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L350-L352) · [Before (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L511-L517)

```diff
-         view: JI,
-         needsLogin: iI,
-         busy: rI,
-         highlight: wI,
-         lit: MI = !1,
-         limitBelow: uI = !0,
-         onBuy: xI
+         team: [DO, MO, TO, , SO],
+         mine: HO,
+         rows: IO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L521-L537` → after: `L356-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L356-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L356-L377) · [Before (L521-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L521-L537)

```diff
-       } = (0, EI.D)();
-       return (0, PI.jsxs)("div", {
-         className: mI()("NewPlayerDealPacks", JI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [JI.packs.map(((II, JI) => (0, PI.jsxs)(pI.Fragment, {
-           children: [JI > 0 && (0, PI.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, PI.jsx)("i", {})
-           }), (0, PI.jsx)(LI, {
-             offered: II,
-             needsLogin: iI,
-             busy: rI,
-             highlight: wI === II.pack.packageId,
-             lit: MI,
-             onBuy: () => {
-               xI(II)
- ... (1 more removed lines; see GitHub link above)
+       } = (0, pO.E)(), aO = (0, CO.n)(), QO = (0, CO.i)(), LO = (0, EO.i)("lobbyLeaderboardRows"), gO = (0, EO.i)("players"), zO = [{
+         key: "name",
+         header: (0, AO.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, AO.jsxs)("span", {
+             className: "BedwarsBoardTeamName",
+             children: [(0, AO.jsx)(WO, {
+               team: DO,
+               gone: "gone" === MO
+             }), (0, sO.l)(uO, DO), HO && (0, AO.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", uO(`${RO}you`)]
+             })]
+           }), (0, AO.jsxs)("span", {
+             className: "BedwarsBoardBed",
+             children: ["gone" !== MO && (0, AO.jsxs)(AO.Fragment, {
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L539-L545` → after: `L379-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L379-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L379-L416) · [Before (L539-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L539-L545)

```diff
-         }, II.pack.packageId))), uI && (0, PI.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PI.jsx)(gI.d, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: kI("newPlayerDeal:limit")
+         })
+       }, {
+         key: "kills",
+         header: (0, AO.jsx)("abbr", {
+           title: uO(`${RO}kills`),
+           children: uO(`${RO}killsShort`)
+         })
+       }, {
+         key: "finalKills",
+         header: (0, AO.jsx)("abbr", {
+           title: uO(`${RO}finalKills`),
+           children: uO(`${RO}finalKillsShort`)
+         })
+       }, {
+         key: "beds",
+         header: (0, AO.jsx)("abbr", {
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L547` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L418) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L547)

```diff
-         })]
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L550-L575` → after: `L421-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L421-L424) · [Before (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L550-L575)

```diff
-   },
-   39306: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => yI,
-       g: () => nI
-     });
-     iI(39300);
-     var pI = iI(4824),
-       rI = iI(2048),
-       mI = iI(4811),
-       EI = iI(4861),
-       gI = iI(4897),
-       wI = iI(4841),
-       MI = iI(1566),
-       uI = iI(1857),
-       xI = iI(1481),
- ... (10 more removed lines; see GitHub link above)
+ 
+     function lO(OO) {
+       return 3 === OO || 5 === OO || 6 === OO
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L581` → after: `L427-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L427-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L427-L558) · [Before (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L578-L581)

```diff
-       return (null === II || !(0, XI.n)(II)) && ((0, rI.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${JI.pack.packageId}`
-       }), null !== II && (0, XI.s)(II), (0, LI.w)() || yI(JI.pack.gems), !0)
+       var MO;
+       if ((null === OO || void 0 === OO ? void 0 : OO.name) !== DO) return DO;
+       const TO = null === (MO = OO.cosmetics) || void 0 === MO ? void 0 : MO.nameColour;
+       return (0, AO.jsx)(xO.d, {
+         text: (0, QO.s)(OO.ranks, DO, TO === LO.c ? void 0 : TO)
+       })
+     }
+ 
+     function qO(OO) {
+       var DO, MO;
+       const TO = null === OO || void 0 === OO || null === (DO = OO.values) || void 0 === DO ? void 0 : DO.rank,
+         SO = null === OO || void 0 === OO || null === (MO = OO.values) || void 0 === MO ? void 0 : MO.mmrDisplay;
+       return void 0 === TO || void 0 === SO ? null : (0, AO.jsxs)(AO.Fragment, {
+         children: [(0, AO.jsx)(xO.d, {
+           text: TO
+         }), " \xb7 ", (0, AO.jsx)(xO.d, {
+ ... (116 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L585-L588` → after: `L565-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L565-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L565-L576) · [Before (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L585-L588)

```diff
-       uI.NotificationProvider.showCustomPopup({
-         body: JI => (0, hI.jsx)(cI, {
-           gems: II,
-           close: JI
+       let {
+         store: DO,
+         votes: MO,
+         mode: TO
+       } = OO;
+       const SO = (0, UO.e)(DO, "lobby");
+       if ("lobby" !== SO.wire[0]) return null;
+       const HO = SO.wire;
+       return (0, AO.jsx)(BO.e, {
+         status: (0, AO.jsx)(oO, {
+           wire: HO,
+           startsAt: SO.startsAt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L590-L591` → after: `L578-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L578-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L578-L668) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L590-L591)

```diff
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+         cards: HO[7].length > 0 && (0, AO.jsx)(FO.c, {
+           maps: HO[7],
+           myVoteWeight: HO[8],
+           mapAdd: HO[9],
+           votes: MO,
+           imageDir: TO.mapImageDir,
+           className: "BedwarsVoteStrip",
+           mutationLabel: OO => "" === OO ? null : OO
+         })
+       })
+     }
+     const oO = (0, TO.memo)((function(OO) {
+       let {
+         wire: DO,
+         startsAt: MO
+       } = OO;
+ ... (75 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L597-L598` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/297.js#L674) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/297.js#L597-L598)

```diff
-         gems: JI,
-         close: iI
+         myTeam: DO
```
