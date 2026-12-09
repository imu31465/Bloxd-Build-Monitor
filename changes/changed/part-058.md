# Changed — Bundle Modifications Report (Part 058 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `58 / 127` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L29-L58` → after: `L324-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L324-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/235.js#L324-L472) · [Before (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/235.js#L29-L58)

```diff
-       const Ye = await (0, ne.withCurrentPreset)(ee, je);
-       let re = null;
-       const oe = () => re ??= je.Wk((0, Me.storedShaderPackFiles)(Ye), (0, ae.shaderPackTextures)()),
-         Ke = await (0, Re.f)(Ye, je, oe),
-         ie = (0, Me.storedPackOutcome)(Ke, je);
-       if ("none" === ie.kind || void 0 !== (null === (Qe = ee.validation) || void 0 === Qe ? void 0 : Qe.failedInGame)) return {
-         status: "none"
-       };
-       const Ae = oe();
-       if ("blocked" === ie.kind) return {
-         status: "blocked",
-         messageKey: ie.messageKey,
-         variants: 0 === Ae.errors.length ? Ae.variants : null
-       };
-       if (Ae.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Ae.errors), {
-         status: "none"
- ... (14 more removed lines; see GitHub link above)
+       return (0, Kt.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, Kt.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: bt("general:name")
+         }), (0, Kt.jsx)(It.b, {
+           className: et()("SaveSchematicName", {
+             Error: ft
+           }),
+           forcedText: ht,
+           onValueChange: tt => {
+             Gt(tt), Bt(tt)
+           },
+           placeholderText: bt("worldBuilder:schematicNamePlaceholder"),
+           maxLength: Yt.ib
+         }), (0, Kt.jsx)("h2", {
+ ... (133 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L60` → after: `L474-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L474-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/235.js#L474-L542) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/235.js#L60)

```diff
-         }
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === tt) ! function(tt) {
+           let {
+             ownedSchematics: pt,
+             onChosenFile: ht,
+             onChosenPreset: Lt,
+             onClose: Rt
+           } = tt;
+           mt.NotificationProvider.showCustomPopup({
+             body: tt => (0, Kt.jsx)(qt, {
+               ownedSchematics: pt,
+               onChosenFile: ht,
+               onChosenPreset: Lt,
+               onClose: tt
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+ ... (53 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/236.js#L4)

```diff
-   36857: (ee, Qe, je) => {
+   37135: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/236.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/236.js#L6)

```diff
-       PRESET_SOURCES: () => le
+       getLatestPublishedUpdateLog: () => Ut,
+       updateLogsData: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L8-L38` → after: `L9-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L9-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/236.js#L9-L2875) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/236.js#L8-L38)

```diff
-     const le = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (15 more removed lines; see GitHub link above)
+     var Lt = ht(192),
+       Rt = ht(424);
+     const At = "\xa0\xa0\xa0\xa0",
+       bt = [{
+         author: ["AnxietreeDev", "Harry", "Oliver"],
+         date: new Date("2026-12-04T17:00:00Z"),
+         title: "\u27289 new characters in the Store!\u2728",
+         description: "Nine new characters have just landed in the Store!\n\n\ud83d\ude08 Infernal: a Mythic character with animated bat wings, glowing eyes and the Rising Embers aura\n\ud83e\udd95 Bubbles: a two-tone dino suit\n\u2744\ufe0f Yeti and C Snorkleson\n\u2b50 Edgar, Sa … [truncated]
+         image: "new_characters_december.jpg",
+         onClickImage: {
+           type: "openMenu",
+           menu: Rt.q.COSMETIC_SHOP
+         },
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+ ... (2851 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4-L27` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/237.js#L4-L11892) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/237.js#L4-L27)

```diff
-   36864: (ee, Qe, je) => {
-     je.d(Qe, {
-       parseShaderPack: () => le
-     });
- 
-     function le(ee) {
-       var Qe, je;
-       const le = ee.get("shaderPackUrl"),
-         Me = null !== (Qe = ee.get("shaderPackMode")) && void 0 !== Qe ? Qe : "strict";
-       if (null === le) {
-         if (ee.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ee.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(ee) {
-           return "strict" === ee || "allow" === ee
- ... (8 more removed lines; see GitHub link above)
+   37138: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(tt, pt, ht) {
+               tt.exports = ht(7588)
+             },
+             5036: function(tt, pt, ht) {
+               ht(1719), ht(5677), ht(6394), ht(5334), ht(6969), ht(2021), ht(8328), ht(2129);
+               var Lt = ht(1287);
+               tt.exports = Lt.Promise
+             },
+             2582: function(tt, pt, ht) {
+               ht(1646), ht(6394), ht(2004), ht(462), ht(8407), ht(2429), ht(1172), ht(8288), ht(1274), ht(8201), ht(6626), ht(3211), ht(9952), ht(15), ht(9831), ht(7521), ht(2972), ht(6956), ht(5222), ht(2257);
+               var Lt = ht(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/238.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/238.js#L2)

```diff
- export const ids = [238, 239];
+ export const ids = [238];
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/238.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/238.js#L4-L7)

```diff
-   36893: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       reportJsMainStall: () => ne,
-       resetJsMainStallReport: () => Ye
+   37146: (tt, pt, ht) => {
+     ht.d(pt, {
+       encode: () => Pt
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L80` → after: `L8-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L8-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/238.js#L8-L423) · [Before (L9-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/238.js#L9-L80)

```diff
-     var le = je(36900),
-       Me = je(2174),
-       ae = je(36908);
-     let Re = !1;
- 
-     function ne(ee, Qe, je, ne) {
-       Re || (Re = !0, (0, Me.reportClientError)("wasm_load", (0, ae.d)(ee, Qe, je, ne, (0, ae.g)()), "JS-mainStall", !0, le.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function Ye() {
-       Re = !1
-     }
-   },
-   36908: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ne,
- ... (56 more removed lines; see GitHub link above)
+     var Lt = (tt => (tt[tt.Border = -1] = "Border", tt[tt.Data = 0] = "Data", tt[tt.Function = 1] = "Function", tt[tt.Position = 2] = "Position", tt[tt.Timing = 3] = "Timing", tt[tt.Alignment = 4] = "Alignment", tt))(Lt || {});
+     const Rt = [1, 0],
+       At = [2, 3],
+       bt = [3, 2],
+       Ut = {
+         L: [0, 1],
+         M: Rt,
+         Q: At,
+         H: bt
+       },
+       Gt = /^\d*$/,
+       et = /^[A-Z0-9 $%*+./:-]*$/,
+       kt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       mt = 1,
+       Tt = 40,
+       Ot = [
+ ... (400 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [239];
+ export const ids = [238, 239];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   36900: (ee, Qe, je) => {
+   37300: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Gt
+     });
+     var Lt = ht(4871),
+       Rt = ht(1418),
+       At = ht(4913),
+       bt = ht(1762),
+       Ut = ht(1504);
+ 
+     function Gt(tt) {
+       let {
+         text: pt,
+         shareLabel: ht
+       } = tt;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L6-L10` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L47) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => ae,
-       reportCappedWasmFailure: () => Ye,
-       reportUncappedWasmFailure: () => ne,
-       reportWasmCrash: () => Me,
-       reportWasmFailure: () => Re
+       DevPhoneTestOverlay: () => Kt
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L12-L21` → after: `L49-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L49-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L49-L111) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L12-L21)

```diff
-     var le = je(2174);
- 
-     function Me(ee) {
-       (0, le.reportClientError)("wasm_load", ee.message, ee.code)
-     }
-     const ae = le.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Re(ee, Qe, je, Me) {
-       (0, le.reportClientError)(ee, Qe, je, !1, le.MAX_ERRORS_PER_VISIT, {
-         context: Me
+     var Lt = ht(64),
+       Rt = ht(37146),
+       At = ht(814),
+       bt = ht(388),
+       Ut = ht(37300),
+       Gt = ht(5507),
+       et = ht(1516),
+       kt = ht(5526),
+       mt = ht(5535),
+       Tt = ht(1504);
+     const Ot = "DevPhoneTest";
+ 
+     function rt() {
+       const [tt, pt] = (0, Lt.useState)((() => (0, mt.k)(window.location.hostname, (0, kt.m)()) ? window.location.href : void 0));
+       return (0, Lt.useEffect)((() => {
+         if (void 0 !== tt) return;
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L25-L27` → after: `L115-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L115-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L115-L156) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L25-L27)

```diff
-     function ne(ee, Qe, je, Me) {
-       (0, le.reportClientError)(ee, Qe, je, !1, 1 / 0, {
-         context: Me
+     function Kt(tt) {
+       let {
+         onDismiss: pt
+       } = tt;
+       const ht = rt(),
+         Rt = (0, Lt.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, Gt.e)("skipped"), (0, Lt.useEffect)((() => ((0, et.x)(Ot, {
+         overridesPause: !0
+       }), () => {
+         (0, et.u)(Ot)
+       })), []);
+       return (0, Tt.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L34` → after: `L159-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L159-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/239.js#L159-L578) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/239.js#L30-L34)

```diff
- 
-     function Ye(ee, Qe, je, Me) {
-       (0, le.reportClientError)(ee, Qe, je, !1, ae, {
-         context: Me
-       })
+   },
+   37146: (tt, pt, ht) => {
+     ht.d(pt, {
+       encode: () => Pt
+     });
+     var Lt = (tt => (tt[tt.Border = -1] = "Border", tt[tt.Data = 0] = "Data", tt[tt.Function = 1] = "Function", tt[tt.Position = 2] = "Position", tt[tt.Timing = 3] = "Timing", tt[tt.Alignment = 4] = "Alignment", tt))(Lt || {});
+     const Rt = [1, 0],
+       At = [2, 3],
+       bt = [3, 2],
+       Ut = {
+         L: [0, 1],
+         M: Rt,
+         Q: At,
+         H: bt
+       },
+       Gt = /^\d*$/,
+ ... (404 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L2)

```diff
- export const ids = [239, 240];
+ export const ids = [240];
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4-L165` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L4-L8) · [Before (L4-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L4-L165)

```diff
-   36900: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       CAPPED_COUNTS_VISIT_CAP: () => ae,
-       reportCappedWasmFailure: () => Ye,
-       reportUncappedWasmFailure: () => ne,
-       reportWasmCrash: () => Me,
-       reportWasmFailure: () => Re
-     });
-     var le = je(2174);
- 
-     function Me(ee) {
-       (0, le.reportClientError)("wasm_load", ee.message, ee.code)
-     }
-     const ae = le.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Re(ee, Qe, je, Me) {
- ... (146 more removed lines; see GitHub link above)
+   37153: function(tt) {
+     var pt;
+     "undefined" !== typeof self && self, pt = function() {
+       return function(tt) {
+         var pt = {};
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L167-L351` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L10-L17) · [Before (L167-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L167-L351)

```diff
-     function Ke(ee) {
-       let Qe = "[object Object]";
-       try {
-         Qe = String(ee)
-       } catch {}
-       if ("[object Object]" !== Qe) return Qe;
-       try {
-         var je, le;
-         return null !== (je = null === (le = JSON.stringify(ee)) || void 0 === le ? void 0 : le.slice(0, oe)) && void 0 !== je ? je : Qe
-       } catch {
-         return Qe
-       }
-     }
-   },
-   39390: (ee, Qe, je) => {
-     ee.exports = je.p + "static/media/bloxd_wasm_bg.5f8c972450ecfb7d4d0f.wasm"
- ... (169 more removed lines; see GitHub link above)
+         function ht(Lt) {
+           if (pt[Lt]) return pt[Lt].exports;
+           var Rt = pt[Lt] = {
+             i: Lt,
+             l: !1,
+             exports: {}
+           };
+           return tt[Lt].call(Rt.exports, Rt, Rt.exports, ht), Rt.l = !0, Rt.exports
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L353-L1011` → after: `L19-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L19-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L19-L158) · [Before (L353-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L353-L1011)

```diff
-       }
-     }
-     Symbol.dispose && (ae.prototype[Symbol.dispose] = ae.prototype.free);
-     class Re {
-       __destroy_into_raw() {
-         const ee = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, We.unregister(this), ee
-       }
-       free() {
-         const ee = this.__destroy_into_raw();
-         pQ.nXKn(ee, 0)
-       }
-       Wi(ee, Qe) {
-         de(Qe, le);
-         const je = pQ.Hyyy(this.__wbg_ptr, ee, Qe.__wbg_ptr);
-         if (je[2]) throw iQ(je[1]);
- ... (643 more removed lines; see GitHub link above)
+         return ht.m = tt, ht.c = pt, ht.d = function(tt, pt, Lt) {
+           ht.o(tt, pt) || Object.defineProperty(tt, pt, {
+             configurable: !1,
+             enumerable: !0,
+             get: Lt
+           })
+         }, ht.n = function(tt) {
+           var pt = tt && tt.__esModule ? function() {
+             return tt.default
+           } : function() {
+             return tt
+           };
+           return ht.d(pt, "a", pt), pt
+         }, ht.o = function(tt, pt) {
+           return Object.prototype.hasOwnProperty.call(tt, pt)
+         }, ht.p = "", ht(ht.s = 3)
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1013-L1034` → after: `L160-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L160-L182) · [Before (L1013-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1013-L1034)

```diff
-     function Ue() {
-       return {
-         __proto__: null,
-         yqR7: {
-           __proto__: null,
-           kHWM: function(ee, Qe) {
-             return be(Error(ue(ee, Qe)))
-           },
-           XKJH: function(ee, Qe) {
-             throw new Error(ue(ee, Qe))
-           },
-           TB4u: function(ee) {
-             lQ(ee).call()
-           },
-           kLWu: function(ee, Qe) {
-             console.error(ue(ee, Qe))
- ... (6 more removed lines; see GitHub link above)
+         function Ut(tt) {
+           var pt = bt.locate(tt);
+           if (!pt) return null;
+           for (var ht = 0, Lt = pt; ht < Lt.length; ht++) {
+             var Ut = Lt[ht],
+               Gt = At.extract(tt, Ut),
+               et = Rt.decode(Gt.matrix);
+             if (et) return {
+               binaryData: et.bytes,
+               data: et.text,
+               chunks: et.chunks,
+               version: et.version,
+               location: {
+                 topRightCorner: Gt.mappingFunction(Ut.dimension, 0),
+                 topLeftCorner: Gt.mappingFunction(0, 0),
+                 bottomRightCorner: Gt.mappingFunction(Ut.dimension, Ut.dimension),
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1037-L1077` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L186-L188) · [Before (L1037-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1037-L1077)

```diff
-       }
-     }
-     Symbol.dispose && (Ke.prototype[Symbol.dispose] = Ke.prototype.free);
-     const qe = "undefined" === typeof FinalizationRegistry ? {
-         register: () => {},
-         unregister: () => {}
-       } : new FinalizationRegistry((ee => pQ.IXXM(ee, 1))),
-       Je = "undefined" === typeof FinalizationRegistry ? {
-         register: () => {},
-         unregister: () => {}
-       } : new FinalizationRegistry((ee => pQ.RDC6(ee, 1))),
-       We = "undefined" === typeof FinalizationRegistry ? {
-         register: () => {},
-         unregister: () => {}
-       } : new FinalizationRegistry((ee => pQ.nXKn(ee, 1))),
-       Ce = "undefined" === typeof FinalizationRegistry ? {
- ... (25 more removed lines; see GitHub link above)
+         var Gt = {
+           inversionAttempts: "attemptBoth"
+         };
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1079-L1081` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L190-L209) · [Before (L1079-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1079-L1081)

```diff
-     function de(ee, Qe) {
-       if (!(ee instanceof Qe)) throw new Error(`expected instance of ${Qe.name}`)
-     }
+         function et(tt, pt, ht, Rt) {
+           void 0 === Rt && (Rt = {});
+           var At = Gt;
+           Object.keys(At || {}).forEach((function(tt) {
+             At[tt] = Rt[tt] || At[tt]
+           }));
+           var bt = "attemptBoth" === At.inversionAttempts || "invertFirst" === At.inversionAttempts,
+             et = "onlyInvert" === At.inversionAttempts || "invertFirst" === At.inversionAttempts,
+             kt = Lt.binarize(tt, pt, ht, bt),
+             mt = kt.binarized,
+             Tt = kt.inverted,
+             Ot = Ut(et ? Tt : mt);
+           return Ot || "attemptBoth" !== At.inversionAttempts && "invertFirst" !== At.inversionAttempts || (Ot = Ut(et ? mt : Tt)), Ot
+         }
+         et.default = et, pt.default = et
+       }, function(tt, pt, ht) {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1083-L1085` → after: `L211-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L211-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L211-L278) · [Before (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1083-L1085)

```diff
-     function ke(ee, Qe) {
-       return ee >>>= 0, Ee().subarray(ee / 8, ee / 8 + Qe)
-     }
+         function Rt(tt, pt, ht) {
+           return tt < pt ? pt : tt > ht ? ht : tt
+         }
+         var At = function() {
+           function tt(tt, pt) {
+             this.width = tt, this.data = new Uint8ClampedArray(tt * pt)
+           }
+           return tt.prototype.get = function(tt, pt) {
+             return this.data[pt * this.width + tt]
+           }, tt.prototype.set = function(tt, pt, ht) {
+             this.data[pt * this.width + tt] = ht
+           }, tt
+         }();
+         pt.binarize = function(tt, pt, ht, bt) {
+           if (tt.length !== pt * ht * 4) throw new Error("Malformed data passed to binarizer.");
+           for (var Ut = new At(pt, ht), Gt = 0; Gt < pt; Gt++)
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1087-L1089` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L280-L283) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1087-L1089)

```diff
-     function Oe(ee, Qe) {
-       return ee >>>= 0, eQ().subarray(ee / 4, ee / 4 + Qe)
-     }
+         function Ut(tt, pt) {
+           for (var ht = tt ^ pt, Lt = 0; ht;) Lt++, ht &= ht - 1;
+           return Lt
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1091-L1094` → after: `L285-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L285-L497) · [Before (L1091-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1091-L1094)

```diff
-     function Xe(ee, Qe) {
-       return ee >>>= 0, jQ().subarray(ee / 1, ee / 1 + Qe)
-     }
-     let xe = null;
+         function Gt(tt, pt) {
+           return pt << 1 | tt
+         }
+         var et = [{
+             bits: 21522,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 0
+             }
+           }, {
+             bits: 20773,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 1
+             }
+           }, {
+ ... (197 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1096-L1099` → after: `L499-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L499-L527) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1096-L1099)

```diff
-     function Ee() {
-       return null !== xe && 0 !== xe.byteLength || (xe = new Float64Array(pQ.memory.buffer)), xe
-     }
-     let Ve = null;
+         function mt(tt, pt, ht) {
+           for (var Rt = kt[ht.dataMask], At = tt.height, bt = function(tt) {
+               var pt = 17 + 4 * tt.versionNumber,
+                 ht = Lt.BitMatrix.createEmpty(pt, pt);
+               ht.setRegion(0, 0, 9, 9, !0), ht.setRegion(pt - 8, 0, 8, 9, !0), ht.setRegion(0, pt - 8, 9, 8, !0);
+               for (var Rt = 0, At = tt.alignmentPatternCenters; Rt < At.length; Rt++)
+                 for (var bt = At[Rt], Ut = 0, Gt = tt.alignmentPatternCenters; Ut < Gt.length; Ut++) {
+                   var et = Gt[Ut];
+                   6 === bt && 6 === et || 6 === bt && et === pt - 7 || bt === pt - 7 && 6 === et || ht.setRegion(bt - 2, et - 2, 5, 5, !0)
+                 }
+               return ht.setRegion(6, 9, 1, pt - 17, !0), ht.setRegion(9, 6, pt - 17, 1, !0), tt.versionNumber > 6 && (ht.setRegion(pt - 11, 0, 3, 6, !0), ht.setRegion(0, pt - 11, 6, 3, !0)), ht
+             }(pt), Ut = [], et = 0, mt = 0, Tt = !0, Ot = At - 1; Ot > 0; Ot -= 2) {
+             6 === Ot && Ot--;
+             for (var rt = 0; rt < At; rt++)
+               for (var ft = Tt ? At - 1 - rt : rt, Kt = 0; Kt < 2; Kt++) {
+                 var it = Ot - Kt;
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1101-L1111` → after: `L529-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L529-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L529-L616) · [Before (L1101-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1101-L1111)

```diff
-     function ue(ee, Qe) {
-       return function(ee, Qe) {
-         fQ += Qe, fQ >= wQ && (AQ = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), AQ.decode(), fQ = Qe);
-         return AQ.decode(jQ().subarray(ee, ee + Qe))
-       }(ee >>> 0, Qe)
-     }
-     let Ze = null;
-     let De = null;
+         function Tt(tt) {
+           var pt = function(tt) {
+             var pt = tt.height,
+               ht = Math.floor((pt - 17) / 4);
+             if (ht <= 6) return bt.VERSIONS[ht - 1];
+             for (var Lt = 0, Rt = 5; Rt >= 0; Rt--)
+               for (var At = pt - 9; At >= pt - 11; At--) Lt = Gt(tt.get(At, Rt), Lt);
+             var et = 0;
+             for (At = 5; At >= 0; At--)
+               for (Rt = pt - 9; Rt >= pt - 11; Rt--) et = Gt(tt.get(At, Rt), et);
+             for (var kt, mt = 1 / 0, Tt = 0, Ot = bt.VERSIONS; Tt < Ot.length; Tt++) {
+               var rt = Ot[Tt];
+               if (rt.infoBits === Lt || rt.infoBits === et) return rt;
+               var ft = Ut(Lt, rt.infoBits);
+               ft < mt && (kt = rt, mt = ft), (ft = Ut(et, rt.infoBits)) < mt && (kt = rt, mt = ft)
+             }
+ ... (72 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1113-L1116` → after: `L618-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L618-L644) · [Before (L1113-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1113-L1116)

```diff
-     function eQ() {
-       return null !== De && 0 !== De.byteLength || (De = new Uint32Array(pQ.memory.buffer)), De
-     }
-     let QQ = null;
+         function Ut(tt, pt) {
+           for (var ht = [], Lt = "", Rt = [10, 12, 14][pt], At = tt.readBits(Rt); At >= 3;) {
+             if ((et = tt.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
+             var bt = Math.floor(et / 100),
+               Ut = Math.floor(et / 10) % 10,
+               Gt = et % 10;
+             ht.push(48 + bt, 48 + Ut, 48 + Gt), Lt += bt.toString() + Ut.toString() + Gt.toString(), At -= 3
+           }
+           if (2 === At) {
+             if ((et = tt.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
+             bt = Math.floor(et / 10), Ut = et % 10, ht.push(48 + bt, 48 + Ut), Lt += bt.toString() + Ut.toString()
+           } else if (1 === At) {
+             var et;
+             if ((et = tt.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
+             ht.push(48 + et), Lt += et.toString()
+           }
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1118-L1120` → after: `L646-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L646-L657) · [Before (L1118-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1118-L1120)

```diff
-     function jQ() {
-       return null !== QQ && 0 !== QQ.byteLength || (QQ = new Uint8Array(pQ.memory.buffer)), QQ
-     }
+         function et(tt, pt) {
+           for (var ht = [], Lt = "", Rt = [9, 11, 13][pt], At = tt.readBits(Rt); At >= 2;) {
+             var bt = tt.readBits(11),
+               Ut = Math.floor(bt / 45),
+               et = bt % 45;
+             ht.push(Gt[Ut].charCodeAt(0), Gt[et].charCodeAt(0)), Lt += Gt[Ut] + Gt[et], At -= 2
+           }
+           return 1 === At && (Ut = tt.readBits(6), ht.push(Gt[Ut].charCodeAt(0)), Lt += Gt[Ut]), {
+             bytes: ht,
+             text: Lt
+           }
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1122-L1127` → after: `L659-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L659-L673) · [Before (L1122-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1122-L1127)

```diff
-     function lQ(ee) {
-       return MQ[ee]
-     }
-     let MQ = new Array(1024).fill(void 0);
-     MQ.push(void 0, null, !0, !1);
-     let aQ = MQ.length;
+         function kt(tt, pt) {
+           for (var ht = [], Lt = "", Rt = [8, 16, 16][pt], At = tt.readBits(Rt), bt = 0; bt < At; bt++) {
+             var Ut = tt.readBits(8);
+             ht.push(Ut)
+           }
+           try {
+             Lt += decodeURIComponent(ht.map((function(tt) {
+               return "%" + ("0" + tt.toString(16)).substr(-2)
+             })).join(""))
+           } catch (Gt) {}
+           return {
+             bytes: ht,
+             text: Lt
+           }
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1129-L1131` → after: `L675-L9416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L675-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L675-L9416) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1129-L1131)

```diff
-     function RQ(ee) {
-       return void 0 === ee || null === ee
-     }
+         function mt(tt, pt) {
+           for (var ht = [], Lt = "", Rt = [8, 10, 12][pt], At = tt.readBits(Rt), Ut = 0; Ut < At; Ut++) {
+             var Gt = tt.readBits(13),
+               et = Math.floor(Gt / 192) << 8 | Gt % 192;
+             et += et < 7936 ? 33088 : 49472, ht.push(et >> 8, 255 & et), Lt += String.fromCharCode(bt.shiftJISTable[et])
+           }
+           return {
+             bytes: ht,
+             text: Lt
+           }
+         }
+         pt.decode = function(tt, pt) {
+           for (var ht, bt, Gt, Tt, Ot = new At.BitStream(tt), rt = pt <= 9 ? 0 : pt <= 26 ? 1 : 2, ft = {
+               text: "",
+               bytes: [],
+               chunks: [],
+ ... (8726 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1133-L1136` → after: `L9418-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9418-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9418-L9509) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1133-L1136)

```diff
-     function nQ(ee, Qe) {
-       const je = Qe(2 * ee.length, 2) >>> 0;
-       return (null !== Ze && 0 !== Ze.byteLength || (Ze = new Uint16Array(pQ.memory.buffer)), Ze).set(ee, je / 2), cQ = ee.length, je
-     }
+         function Rt(tt, pt, ht, Lt) {
+           var Rt = tt.x - pt.x + ht.x - Lt.x,
+             At = tt.y - pt.y + ht.y - Lt.y;
+           if (0 === Rt && 0 === At) return {
+             a11: pt.x - tt.x,
+             a12: pt.y - tt.y,
+             a13: 0,
+             a21: ht.x - pt.x,
+             a22: ht.y - pt.y,
+             a23: 0,
+             a31: tt.x,
+             a32: tt.y,
+             a33: 1
+           };
+           var bt = pt.x - ht.x,
+             Ut = Lt.x - ht.x,
+ ... (76 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1138-L1141` → after: `L9511-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9511-L9515) · [Before (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1138-L1141)

```diff
-     function YQ(ee, Qe) {
-       const je = Qe(4 * ee.length, 4) >>> 0;
-       return eQ().set(ee, je / 4), cQ = ee.length, je
-     }
+         function Rt(tt) {
+           return tt.reduce((function(tt, pt) {
+             return tt + pt
+           }))
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1143-L1146` → after: `L9517-L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9517-L9538) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1143-L1146)

```diff
-     function rQ(ee, Qe) {
-       const je = Qe(1 * ee.length, 1) >>> 0;
-       return jQ().set(ee, je / 1), cQ = ee.length, je
-     }
+         function At(tt, pt, ht, Rt) {
+           var At, bt, Ut, Gt, et = [{
+               x: Math.floor(tt.x),
+               y: Math.floor(tt.y)
+             }],
+             kt = Math.abs(pt.y - tt.y) > Math.abs(pt.x - tt.x);
+           kt ? (At = Math.floor(tt.y), bt = Math.floor(tt.x), Ut = Math.floor(pt.y), Gt = Math.floor(pt.x)) : (At = Math.floor(tt.x), bt = Math.floor(tt.y), Ut = Math.floor(pt.x), Gt = Math.floor(pt.y));
+           for (var mt = Math.abs(Ut - At), Tt = Math.abs(Gt - bt), Ot = Math.floor(-mt / 2), rt = At < Ut ? 1 : -1, ft = bt < Gt ? 1 : -1, Kt = !0, it = At, qt = bt; it !== Ut + rt; it += rt) {
+             var ot = kt ? qt : it,
+               It = kt ? it : qt;
+             if (ht.get(ot, It) !== Kt && (Kt = !Kt, et.push({
+                 x: ot,
+                 y: It
+               }), et.length === Rt + 1)) break;
+             if ((Ot += Tt) > 0) {
+               if (qt === Gt) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1148-L1151` → after: `L9540-L9550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9540-L9550) · [Before (L1148-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1148-L1151)

```diff
-     function oQ(ee, Qe) {
-       const je = Qe(8 * ee.length, 8) >>> 0;
-       return Ee().set(ee, je / 8), cQ = ee.length, je
-     }
+         function bt(tt, pt, ht, Lt) {
+           var Rt, bt = pt.y - tt.y,
+             Ut = pt.x - tt.x,
+             Gt = At(tt, pt, ht, Math.ceil(Lt / 2)),
+             et = At(tt, {
+               x: tt.x - Ut,
+               y: tt.y - bt
+             }, ht, Math.ceil(Lt / 2)),
+             kt = Gt.shift() + et.shift() - 1;
+           return (Rt = et.concat(kt)).concat.apply(Rt, Gt)
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1153-L1174` → after: `L9552-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9552-L9561) · [Before (L1153-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1153-L1174)

```diff
-     function KQ(ee, Qe, je) {
-       if (void 0 === je) {
-         const je = NQ.encode(ee),
-           le = Qe(je.length, 1) >>> 0;
-         return jQ().subarray(le, le + je.length).set(je), cQ = je.length, le
-       }
-       let le = ee.length,
-         Me = Qe(le, 1) >>> 0;
-       const ae = jQ();
-       let Re = 0;
-       for (; Re < le; Re++) {
-         const Qe = ee.charCodeAt(Re);
-         if (Qe > 127) break;
-         ae[Me + Re] = Qe
-       }
-       if (Re !== le) {
- ... (6 more removed lines; see GitHub link above)
+         function Ut(tt, pt) {
+           var ht = Rt(tt) / Rt(pt),
+             Lt = 0;
+           return pt.forEach((function(pt, Rt) {
+             Lt += Math.pow(tt[Rt] - pt * ht, 2)
+           })), {
+             averageSize: ht,
+             error: Lt
+           }
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1176-L1197` → after: `L9563-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9563-L9591) · [Before (L1176-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1176-L1197)

```diff
-     function iQ(ee) {
-       const Qe = lQ(ee);
-       return function(ee) {
-         ee < 1028 || (MQ[ee] = aQ, aQ = ee)
-       }(ee), Qe
-     }
-     let AQ = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     AQ.decode();
-     const wQ = 2146435072;
-     let fQ = 0;
-     const NQ = new TextEncoder;
-     "encodeInto" in NQ || (NQ.encodeInto = function(ee, Qe) {
-       const je = NQ.encode(ee);
- ... (6 more removed lines; see GitHub link above)
+         function Gt(tt, pt, ht) {
+           try {
+             var Lt = bt(tt, {
+                 x: -1,
+                 y: tt.y
+               }, ht, pt.length),
+               Rt = bt(tt, {
+                 x: tt.x,
+                 y: -1
+               }, ht, pt.length),
+               At = bt(tt, {
+                 x: Math.max(0, tt.x - tt.y) - 1,
+                 y: Math.max(0, tt.y - tt.x) - 1
+               }, ht, pt.length),
+               Gt = bt(tt, {
+                 x: Math.min(ht.width, tt.x + tt.y) + 1,
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1199-L1201` → after: `L9593-L9602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9593-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9593-L9602) · [Before (L1199-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1199-L1201)

```diff
-     function vQ(ee, Qe) {
-       return mQ = ee, pQ = ee.exports, PQ = Qe, xe = null, Ve = null, Ze = null, De = null, QQ = null, pQ.yV4Q(), pQ
-     }
+         function et(tt, pt) {
+           for (var ht = Math.round(pt.x); tt.get(ht, Math.round(pt.y));) ht--;
+           for (var Lt = Math.round(pt.x); tt.get(Lt, Math.round(pt.y));) Lt++;
+           for (var Rt = (ht + Lt) / 2, At = Math.round(pt.y); tt.get(Math.round(Rt), At);) At--;
+           for (var bt = Math.round(pt.y); tt.get(Math.round(Rt), bt);) bt++;
+           return {
+             x: Rt,
+             y: (At + bt) / 2
+           }
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1203-L1226` → after: `L9604-L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9604-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9604-L9624) · [Before (L1203-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1203-L1226)

```diff
-     function SQ(ee) {
-       if (void 0 !== pQ) return pQ;
-       void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
-         module: ee
-       } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const Qe = Ue();
-       ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
-       return vQ(new WebAssembly.Instance(ee, Qe), ee)
-     }
-     async function hQ(ee) {
-       if (void 0 !== pQ) return pQ;
-       void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
-         module_or_path: ee
-       } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const Qe = Ue();
-       ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
- ... (8 more removed lines; see GitHub link above)
+         function kt(tt, pt, ht, At, Ut) {
+           var et, kt, mt;
+           try {
+             et = function(tt, pt, ht, At) {
+               var Ut = (Rt(bt(tt, ht, At, 5)) / 7 + Rt(bt(tt, pt, At, 5)) / 7 + Rt(bt(ht, tt, At, 5)) / 7 + Rt(bt(pt, tt, At, 5)) / 7) / 4;
+               if (Ut < 1) throw new Error("Invalid module size");
+               var Gt = Math.round(Lt(tt, pt) / Ut),
+                 et = Math.round(Lt(tt, ht) / Ut),
+                 kt = Math.floor((Gt + et) / 2) + 7;
+               switch (kt % 4) {
+                 case 0:
+                   kt++;
+                   break;
+                 case 2:
+                   kt--
+               }
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1228-L1233` → after: `L9626-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9626-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9626-L9650) · [Before (L1228-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1228-L1233)

```diff
-             if (! function(ee) {
-                 switch (ee) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
+             return null
+           }
+           var Tt = ht.x - At.x + Ut.x,
+             Ot = ht.y - At.y + Ut.y,
+             rt = (Lt(At, Ut) + Lt(At, ht)) / 2 / mt,
+             ft = 1 - 3 / rt,
+             Kt = {
+               x: At.x + ft * (Tt - At.x),
+               y: At.y + ft * (Ot - At.y)
+             },
+             it = pt.map((function(pt) {
+               var ht = (pt.top.startX + pt.top.endX + pt.bottom.startX + pt.bottom.endX) / 4,
+                 At = (pt.top.y + pt.bottom.y + 1) / 2;
+               if (tt.get(Math.floor(ht), Math.floor(At))) {
+                 var bt = [pt.top.endX - pt.top.startX, pt.bottom.endX - pt.bottom.startX, pt.bottom.y - pt.top.y + 1];
+                 return Rt(bt), {
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1235-L1237` → after: `L9652-L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9652-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9652-L9660) · [Before (L1235-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1235-L1237)

```diff
-                 return !1
-               }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw je;
-             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", je)
+               }
+             })).filter((function(tt) {
+               return !!tt
+             })).sort((function(tt, pt) {
+               return tt.score - pt.score
+             }));
+           return {
+             alignmentPattern: rt >= 15 && it.length ? it[0] : Kt,
+             dimension: kt
```

#### 27. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1248-L1349` → after: `L9663-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9663-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/240.js#L9663-L9825) · [Before (L1248-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/240.js#L1248-L1349)

```diff
-       }(await ee, Qe);
-       return vQ(je, le)
-     }
-   },
-   39360: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re,
-       f: () => ne,
-       h: () => Ye
-     });
-     var le = je(39368),
-       Me = je(2999),
-       ae = je(39373);
-     const Re = {
-       name: Me.e,
-       url: () => new je.U(je(39390)),
- ... (86 more removed lines; see GitHub link above)
+         pt.locate = function(tt) {
+           for (var pt = [], ht = [], At = [], bt = [], Ut = function(Lt) {
+               for (var Ut = 0, Gt = !1, et = [0, 0, 0, 0, 0], kt = function(pt) {
+                   var At = tt.get(pt, Lt);
+                   if (At === Gt) Ut++;
+                   else {
+                     et = [et[1], et[2], et[3], et[4], Ut], Ut = 1, Gt = At;
+                     var kt = Rt(et) / 7,
+                       mt = Math.abs(et[0] - kt) < kt && Math.abs(et[1] - kt) < kt && Math.abs(et[2] - 3 * kt) < 3 * kt && Math.abs(et[3] - kt) < kt && Math.abs(et[4] - kt) < kt && !At,
+                       Tt = Rt(et.slice(-3)) / 3,
+                       Ot = Math.abs(et[2] - Tt) < Tt && Math.abs(et[3] - Tt) < Tt && Math.abs(et[4] - Tt) < Tt && At;
+                     if (mt) {
+                       var rt = pt - et[3] - et[4],
+                         ft = rt - et[2],
+                         Kt = {
+                           startX: ft,
+ ... (147 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/241.js#L4)

```diff
-   36955: (ee, Qe, je) => {
+   37161: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/241.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/241.js#L6-L8)

```diff
-       ALL_DEV_TOOLS: () => Re,
-       coreDevTools: () => re,
-       devTools: () => Ye
+       compilePagePack: () => kt,
+       prefetchCompiler: () => Gt,
+       reconcileHint: () => et
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L10-L13` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/241.js#L10-L18) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/241.js#L10-L13)

```diff
-     var le = je(1019),
-       Me = je(1532),
-       ae = je(36959);
-     const Re = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     var Lt = ht(8993),
+       Rt = ht(9026),
+       At = ht(5227),
+       bt = ht(9016),
+       Ut = ht(9023);
+ 
+     function Gt() {
+       (0, Lt.loadPageShaderPackCompiler)()
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L16-L18` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/241.js#L47-L61) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/241.js#L16-L18)

```diff
-         noaDevTools: ee
-       } = await je.e(304).then((() => je(45481)));
-       return ee
+         name: rt,
+         keepCircleShadows: ft
+       } = mt.manifest, Kt = (0, Ut.isShaderPackPreset)(mt.preset) ? mt.preset : void 0;
+       return {
+         status: "active",
+         pack: {
+           name: rt,
+           variants: Ot.variants,
+           keepCircleShadows: !0 === ft,
+           ...Kt && {
+             preset: Kt,
+             presetCopy: mt
+           }
+         }
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [241, 242];
+ export const ids = [242];
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/242.js#L4-L10)

```diff
-   36959: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => le
-     });
-     const le = new Set(["chunkBorders"])
-   },
-   36955: (ee, Qe, je) => {
+   37170: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L12-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/242.js#L6) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/242.js#L12-L14)

```diff
-       ALL_DEV_TOOLS: () => Re,
-       coreDevTools: () => re,
-       devTools: () => Ye
+       PRESET_SOURCES: () => Lt
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L16-L49` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/242.js#L8-L15) · [Before (L16-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/242.js#L16-L49)

```diff
-     var le = je(1019),
-       Me = je(1532),
-       ae = je(36959);
-     const Re = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
-     async function ne() {
-       const {
-         noaDevTools: ee
-       } = await je.e(304).then((() => je(45481)));
-       return ee
-     }
-     const Ye = new class {
-         constructor() {
-           this.loadHost = ne, this.tools = Re
-         }
-         setHost(ee) {
-           this.tools = null === ee ? Re : ee.tools, this.loadHost = null === ee ? ne : async () => ee
- ... (18 more removed lines; see GitHub link above)
+     const Lt = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L51-L68` → after: `L17-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L17-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/242.js#L17-L39) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/242.js#L51-L68)

```diff
-       re = {
-         tools: ae.d,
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
-         }
-       };
-     le.t && Ye.setHost(re), (0, Me.W)((() => {
- ... (2 more removed lines; see GitHub link above)
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       },
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/243.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/243.js#L4-L8)

```diff
-   39949: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       isMoreOptionsInFooter: () => Xe,
-       isOnboardingShort: () => xe,
-       showOnboardingPopup: () => Ee
+   37178: (tt, pt, ht) => {
+     ht.d(pt, {
+       parseShaderPack: () => Lt
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L34-L407` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/243.js#L10-L22) · [Before (L34-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/243.js#L34-L407)

```diff
-       let {
-         open: Qe,
-         onToggle: je
-       } = ee;
-       const {
-         t: le
-       } = (0, Re.F)();
-       return (0, he.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": Qe,
-         "aria-controls": Qe ? Ge : void 0,
-         onClick: () => {
-           Qe || (0, ie.g)("more"), je()
-         },
-         children: [le("homePage:onboardingMoreOptions"), (0, he.jsx)(Se.e, {
- ... (358 more removed lines; see GitHub link above)
+       var pt, ht;
+       const Lt = tt.get("shaderPackUrl"),
+         Rt = null !== (pt = tt.get("shaderPackMode")) && void 0 !== pt ? pt : "strict";
+       if (null === Lt) {
+         if (tt.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== tt.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(tt) {
+           return "strict" === tt || "allow" === tt
+         }(Rt)) throw new Error(`Unknown shaderPackMode "${Rt}" - use strict or allow`);
+       const At = (null !== (ht = tt.get("variants")) && void 0 !== ht ? ht : "").split(",").find((tt => tt.trim().startsWith("liteShaderPack")));
+       if (void 0 !== At) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${At.trim()}`);
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L409-L765` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/243.js#L24-L25) · [Before (L409-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/243.js#L409-L765)

```diff
-         field: (0, he.jsxs)("div", {
-           className: "OnboardingNameField",
-           ref: Te,
-           onFocus: ee => {
-             ee.target === ne.current && fe(!0)
-           },
-           children: [(0, he.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: Qe("general:name")
-           }), null === te && (0, he.jsx)(de.d, {}), null !== te && (0, he.jsxs)("div", {
-             className: "OnboardingNameRow",
-             children: [(0, he.jsx)(ke.b, {
-               className: "OnboardingNameInput",
-               ariaLabel: Qe("general:name"),
-               maxLength: He.l,
-               defaultValue: te,
- ... (341 more removed lines; see GitHub link above)
+         url: Lt,
+         mode: Rt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244];
+ export const ids = [244, 245];
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   36980: (ee, Qe, je) => {
+   37199: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       reportJsMainStall: () => Ut,
+       resetJsMainStallReport: () => Gt
+     });
+     var Lt = ht(37208),
+       Rt = ht(2215),
+       At = ht(37216);
+     let bt = !1;
+ 
+     function Ut(tt, pt, ht, Ut) {
+       bt || (bt = !0, (0, Rt.reportClientError)("wasm_load", (0, At.c)(tt, pt, ht, Ut, (0, At.d)()), "JS-mainStall", !0, Lt.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function Gt() {
+       bt = !1
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L12` → after: `L27-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L27-L49) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L8-L12)

```diff
-     var le = je(5899),
-       Me = je(1412),
-       ae = je(4811),
-       Re = je(1768),
-       ne = je(1515);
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
+       return `frames stalled, ${ht}, gpu ${(0,At.d)(Rt)}, blocking ${bt}, drawn ${Math.round(tt)} ms apart, timers ${Lt.timers}, timer gap ${Math.round(Lt.longestGapMs)} ms`
+     }
+   },
+   37208: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L15-L41` → after: `L52-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L52-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L52-L70) · [Before (L15-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L15-L41)

```diff
-       let {
-         text: Qe,
-         shareLabel: je
-       } = ee;
-       const {
-         t: Ye
-       } = (0, Me.F)(), [re, oe] = (0, ae.g)(), Ke = void 0 !== je && (0, ae.d)();
-       return (0, ne.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, ne.jsx)("div", {
-           className: "CopyTextRowText",
-           children: Qe
-         }), (0, ne.jsx)(Re.i, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             Ke ? (0, ae.f)(Qe, {
- ... (11 more removed lines; see GitHub link above)
+       (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
+     }
+     const At = Lt.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function bt(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
+         context: Rt
+       })
+     }
+ 
+     function Ut(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
+         context: Rt
+       })
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L45-L283` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L74-L76) · [Before (L45-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L45-L283)

```diff
-   37300: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       DevPhoneTestOverlay: () => Ee
-     });
-     var le = je(69),
-       Me = (ee => (ee[ee.Border = -1] = "Border", ee[ee.Data = 0] = "Data", ee[ee.Function = 1] = "Function", ee[ee.Position = 2] = "Position", ee[ee.Timing = 3] = "Timing", ee[ee.Alignment = 4] = "Alignment", ee))(Me || {});
-     const ae = [1, 0],
-       Re = [2, 3],
-       ne = [3, 2],
-       Ye = {
-         L: [0, 1],
-         M: ae,
-         Q: Re,
-         H: ne
-       },
-       re = /^\d*$/,
- ... (223 more removed lines; see GitHub link above)
+   37222: (tt, pt, ht) => {
+     function Lt(tt) {
+       return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L285-L573` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/244.js#L78-L80) · [Before (L285-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/244.js#L285-L573)

```diff
- 
-     function Pe(ee, Qe, je) {
-       if (Qe < 0 || Qe > 31 || ee >>> Qe !== 0) throw new RangeError("Value out of range");
-       for (let le = Qe - 1; le >= 0; le--) je.push(ee >>> le & 1)
-     }
- 
-     function me(ee, Qe) {
-       return 0 !== (ee >>> Qe & 1)
-     }
-     class pe {
-       constructor(ee, Qe, je) {
-         if (this.mode = ee, this.numChars = Qe, this.bitData = je, Qe < 0) throw new RangeError("Invalid argument");
-         this.bitData = je.slice()
-       }
-       getData() {
-         return this.bitData.slice()
- ... (273 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       d: () => Lt
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L16` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/245.js#L4-L10) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/245.js#L4-L16)

```diff
-   37012: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => QQ,
-       f: () => hQ,
-       g: () => CQ,
-       k: () => WQ,
-       m: () => IQ,
-       o: () => mQ,
-       q: () => vQ,
-       s: () => SQ,
-       v: () => FQ,
-       x: () => yQ,
-       B: () => GQ
+   37208: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       CAPPED_COUNTS_VISIT_CAP: () => At,
+       reportCappedWasmFailure: () => Gt,
+       reportUncappedWasmFailure: () => Ut,
+       reportWasmCrash: () => Rt,
+       reportWasmFailure: () => bt
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L18-L53` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/245.js#L12-L22) · [Before (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/245.js#L18-L53)

```diff
-     var le = je(909),
-       Me = je(20),
-       ae = je(117),
-       Re = je(1974),
-       ne = je(6028),
-       Ye = je(5110),
-       re = je(5116),
-       oe = je(5204),
-       Ke = je(5201),
-       ie = je(42);
-     const {
-       windows: Ae,
-       target: we,
-       stepDown: fe,
-       stepUp: Ne,
-       noGain: Pe,
- ... (20 more removed lines; see GitHub link above)
+     var Lt = ht(2215);
+ 
+     function Rt(tt) {
+       (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
+     }
+     const At = Lt.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function bt(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
+         context: Rt
+       })
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L56-L342` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/245.js#L25-L28) · [Before (L56-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/245.js#L56-L342)

```diff
-     function Fe(ee, Qe, je) {
-       const {
-         fast: le,
-         masked: Me,
-         longFrame: ae,
-         paced: Re
-       } = ee;
-       return !ae && (le && !Re || Qe) ? Me && !je ? "hold" : "rise" : Me ? ee.dropping ? "break" : "hold" : (ae ? le || Qe : le && !je) ? "hold" : "break"
-     }
-     const ge = Ae.windowMs,
-       te = Ae.settleMs,
-       Be = Ae.graceMs,
-       ze = Ae.minIntervals,
-       Le = 1e3 * ze / ge,
-       Te = Math.floor(1e4 / ge),
-       Ue = Pe.backoffMs,
- ... (271 more removed lines; see GitHub link above)
+     function Ut(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
+         context: Rt
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L345-L618` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/245.js#L31-L33) · [Before (L345-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/245.js#L345-L618)

```diff
-     function Oe() {
-       const ee = ke(),
-         Qe = (0, Ye.u)(ee);
-       return (0, Ke.b)() ? function(ee, Qe) {
-         const je = rQ(ee, Qe) + 1;
-         return ee.slice(je < ee.length ? je : 0)
-       }(Qe, ee) : null === (0, Ke.g)() ? Qe : Qe.slice(rQ(Qe, ee))
-     }
-     let Xe = null;
- 
-     function xe() {
-       if (null === Xe) {
-         const ee = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: Qe,
-             weakKeepShare: je
- ... (258 more removed lines; see GitHub link above)
+     function Gt(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, At, {
+         context: Rt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L2)

```diff
- export const ids = [246];
+ export const ids = [245, 246];
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   37130: (ee, Qe, je) => {
+   37208: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L6-L29` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L6-L10) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => le,
-       armourReductionOf: () => se,
-       clipSizeOf: () => He,
-       creativeAltNames: () => RQ,
-       creativeCategoryOf: () => Ze,
-       creativeItemCategories: () => ne,
-       creativeItemCategoryIcons: () => Ye,
-       creativeItemIds: () => ue,
-       descriptionOf: () => Ce,
-       displayNameOf: () => We,
-       dropsNothing: () => ke,
-       enchantmentPerksOf: () => Ee,
-       gunTypeOf: () => de,
-       harvestsNullLevelOf: () => Oe,
-       isDevOnlyItem: () => jQ,
-       itemIsDisabled: () => MQ,
- ... (8 more removed lines; see GitHub link above)
+       CAPPED_COUNTS_VISIT_CAP: () => At,
+       reportCappedWasmFailure: () => Gt,
+       reportUncappedWasmFailure: () => Ut,
+       reportWasmCrash: () => Rt,
+       reportWasmFailure: () => bt
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L31-L51` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L12) · [Before (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L31-L51)

```diff
-     const le = 8646,
-       Me = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       ae = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       Re = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       ne = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       Ye = {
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
- ... (5 more removed lines; see GitHub link above)
+     var Lt = ht(2215);
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L54-L58` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L15) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L54-L58)

```diff
-       let Qe = null;
-       return je => {
-         var le;
-         return Qe ??= (0, oe.y)(ee, 10218), null !== (le = Qe[je]) && void 0 !== le ? le : 0
-       }
+       (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L61-L68` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L19-L22) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L61-L68)

```diff
-     function Ae(ee, Qe, je) {
-       const le = ie(ee);
-       let Me = null,
-         ae = [];
-       return ee => {
-         const Re = le(ee);
-         if (0 !== Re) return null === Me && (Me = Qe.split(oe.t), ae = new Array(Me.length)), ae[Re - 1] ??= je(Me[Re - 1])
-       }
+     function bt(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
+         context: Rt
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L71-L72` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L25-L28) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L71-L72)

```diff
-     function we(ee) {
-       return ee
+     function Ut(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
+         context: Rt
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L75-L76` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L31-L34) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L75-L76)

```diff
-     function fe(ee) {
-       return ee === oe.g ? null : (0, oe.C)(ee)
+     function Gt(tt, pt, ht, Rt) {
+       (0, Lt.reportClientError)(tt, pt, ht, !1, At, {
+         context: Rt
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L78-L82` → after: `L36-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L36-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L36-L62) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L78-L82)

```diff
-     const Ne = Ae("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       Pe = Ae("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
-       me = new Map,
-       pe = new Map;
-     let ce = -1;
+   },
+   39658: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Bt,
+       h: () => Ct,
+       k: () => jt,
+       n: () => Dt
+     });
+     var Lt = ht(39680),
+       Rt = ht(3042),
+       At = ht(39708),
+       bt = ht(3050),
+       Ut = ht(37208),
+       Gt = ht(2230),
+       et = ht(5371),
+       kt = ht(5624),
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L84-L101` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L64-L66) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L84-L101)

```diff
-     function ve(ee, Qe, je) {
-       ce !== (0, re.g)() && (ce = (0, re.g)(), me.clear(), pe.clear());
-       let le = ee.get(Qe);
-       return void 0 === le && (le = je(), void 0 !== le && ee.set(Qe, le)), le
-     }
-     const Se = Ae("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       he = Ae("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       Ge = Ae(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       Fe = Ae("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       ge = Ae(">O`+#%#)$)%9$", "none|sniper", we),
-       te = Ae("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", we),
-       Be = ie("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       ze = ie("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
-       Le = Ae("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (ee => "" === ee ? null : Number(ee))),
-       Te = Ae("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       Ue = Ae(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+     function Yt() {
+       return "undefined" === typeof WebAssembly
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L103-L107` → after: `L68-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L68-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L68-L83) · [Before (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L103-L107)

```diff
-     function We(ee) {
-       const Qe = Ne(ee);
-       return null !== Qe ? Qe : ve(me, ee, (() => {
-         const Qe = (0, re.f)(ee);
-         return void 0 === Qe ? void 0 : (0, oe.G)(Qe)
+     function Bt() {
+       return (0, Lt.e)()
+     }
+ 
+     function Dt() {
+       if (Yt()) return "this browser has no WebAssembly";
+       const tt = (0, Rt.k)();
+       return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,Rt.h)()})` : null
+     }
+     async function Mt(tt) {
+       return await (0, ot.j)(), await (0, At.f)(At.e, void 0, tt)
+     }
+ 
+     function Ct() {
+       Yt() || (0, It.g)((() => {
+         Mt()
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L111-L113` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L87-L92) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L111-L113)

```diff
-     function Ce(ee) {
-       const Qe = Pe(ee);
-       return null !== Qe ? Qe : ve(pe, ee, (() => {
+     function jt() {
+       if (Yt()) return async () => ((0, et.f)("unsupported", 0), lt("unsupported", "This browser has no WebAssembly"), !1);
+       const tt = {
+         reloadFailedDownload: !0
+       };
+       return Mt(tt), async () => {
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L115-L116` → after: `L94-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L94-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L94-L119) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L115-L116)

```diff
-         return null !== (Qe = (0, oe.E)(We(ee))) && void 0 !== Qe ? Qe : void 0
-       }))
+         const ht = performance.now();
+         await Mt(tt);
+         const Lt = (performance.now() - ht) / 1e3;
+         if ((0, Rt.R)()) return (0, et.f)("ready", Lt), it || (it = !0, (0, Rt.V)((() => {
+           if ("call" !== (0, Rt.k)()) return;
+           const tt = (0, Rt.j)(),
+             pt = (0, Tt.o)(tt, Rt.A, Rt._),
+             ht = (0, Rt.o)().buffer.byteLength,
+             Lt = (0, Tt.h)(pt.kind, pt.refusedBytes),
+             At = Lt ? "alloc_failed" : pt.kind,
+             bt = (0, rt.h)(ht),
+             Ut = Lt ? `_r${Math.floor(Math.log2(pt.refusedBytes))}` : "",
+             Gt = (0, Kt.c)();
+           null === Gt && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
+           const et = new Error((0, ft.b)(tt, ht, pt));
+           if (tt instanceof Error && void 0 !== tt.stack) {
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L119-L120` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L122-L123) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L119-L120)

```diff
-     function ye(ee) {
-       return Se(ee)
+     function lt(tt, pt) {
+       (0, mt.f)(Qt, `Bloxd wasm ${tt}, so the game can't start: ${pt}`, pt, tt)
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L124` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L138-L140) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L124)

```diff
-       return he(ee)
+       if (tt instanceof WebAssembly.RuntimeError) return !0;
+       const pt = tt instanceof Error ? tt.stack : void 0;
+       return "string" === typeof pt && At.test(pt)
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L127-L128` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L143-L150) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L127-L128)

```diff
-     function He(ee) {
-       return Ge(ee)
+     function Ut(tt, pt, ht) {
+       var Rt;
+       const bt = tt instanceof Error ? tt.name : "thrown",
+         Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
+         Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
+         et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
+         kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
+       return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L132` → after: `L155-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L155-L163) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L132)

```diff
-       return Fe(ee)
+       var pt;
+       let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(tt instanceof Error) || !Gt.test(tt.message)) return {};
+       if (!("detached" in ht)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L136` → after: `L168-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L168-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L168-L901) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L136)

```diff
-       return ge(ee)
+       let pt = "[object Object]";
+       try {
+         pt = String(tt)
+       } catch {}
+       if ("[object Object]" !== pt) return pt;
+       try {
+         var ht, Lt;
+         return null !== (ht = null === (Lt = JSON.stringify(tt)) || void 0 === Lt ? void 0 : Lt.slice(0, kt)) && void 0 !== ht ? ht : pt
+       } catch {
+         return pt
+       }
+     }
+   },
+   39739: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_bg.4d33b17341ed45975e7b.wasm"
+   },
+ ... (718 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L139-L140` → after: `L904-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L904-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L904-L927) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L139-L140)

```diff
-     function de(ee) {
-       return te(ee)
+     function Tt() {
+       const tt = Ip.zRyR();
+       var pt = Ht(tt[0], tt[1]).slice();
+       return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
+     }
+ 
+     function Ot(tt, pt) {
+       let ht, Lt;
+       try {
+         const Rt = Gp(tt, Ip.PgOQ),
+           At = Qp,
+           bt = Tp(pt, Ip.PgOQ, Ip.hHSO),
+           Ut = Qp,
+           Gt = Ip.ihW5(Rt, At, bt, Ut);
+         return ht = Gt[0], Lt = Gt[1], St(Gt[0], Gt[1])
+       } finally {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L144` → after: `L931-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L931-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L931-L946) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L144)

```diff
-       return 0 !== ze(ee)
+       return 0 !== Ip.QcyN(tt)
+     }
+ 
+     function Kt(tt, pt) {
+       const ht = Tp(tt, Ip.PgOQ, Ip.hHSO),
+         Lt = Qp,
+         Rt = Ip.FVmG(ht, Lt, pt);
+       if (Rt[1]) throw Op(Rt[0])
+     }
+ 
+     function it() {
+       Ip.JrCG()
+     }
+ 
+     function qt() {
+       return Ip.JdEM() >>> 0
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L148` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L950) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L148)

```diff
-       return Le(ee)
+       return 0 !== Ip.Ahrv(tt)
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L152` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L954) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L152)

```diff
-       return 0 !== Be(ee)
+       return 0 !== Ip.BE8v(tt)
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L156-L159` → after: `L958-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L958-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L958-L1006) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L156-L159)

```diff
-       const Qe = Te(ee);
-       if (void 0 === Qe || Qe.startsWith(oe.s)) return null === Qe || void 0 === Qe ? void 0 : Qe.slice(oe.s.length);
-       const je = (0, re.f)(ee);
-       return void 0 === je ? void 0 : `${je}${oe.t}${Qe}`
+       Ip.rQvs(tt)
+     }
+ 
+     function Yt() {
+       return Ip.oHlO() >>> 0
+     }
+ 
+     function Bt() {
+       return Ip.aTgO() >>> 0
+     }
+ 
+     function Dt() {
+       return 0 !== Ip.mXzr()
+     }
+ 
+     function Mt() {
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L163-L164` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1010) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L163-L164)

```diff
-       var Qe;
-       return null !== (Qe = Ue(ee)) && void 0 !== Qe ? Qe : Ke
+       Ip.zjhA(Nt(tt))
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L169-L174` → after: `L1014-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1014-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1014-L1036) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L169-L174)

```diff
-       if (null === Ve) {
-         const ee = [],
-           Qe = new oe.w(Me);
-         let je = 0;
-         for (; !Qe.done;) je += (0, oe.I)(Qe.next()), ee.push(je);
-         Ve = Object.freeze(ee)
+       return {
+         __proto__: null,
+         OOG2: {
+           __proto__: null,
+           fPuz: function(tt, pt) {
+             return Nt(Error(St(tt, pt)))
+           },
+           xeu2: function(tt, pt) {
+             throw new Error(St(tt, pt))
+           },
+           ZpQA: function(tt) {
+             Rp(tt).call()
+           },
+           aow8: function(tt, pt) {
+             console.error(St(tt, pt))
+           },
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L180` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1074-L1076) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L180)

```diff
-       return qe(ee)
+       bp === Ap.length && Ap.push(Ap.length + 1);
+       const pt = bp;
+       return bp = Ap[pt], Ap[pt] = tt, pt
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L184-L185` → after: `L1080-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1080-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1080-L1119) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L184-L185)

```diff
-       var je;
-       return 0 !== ((null !== (je = Je(ee)) && void 0 !== je ? je : 0) & Qe)
+       if (!(tt instanceof pt)) throw new Error(`expected instance of ${pt.name}`)
+     }
+ 
+     function xt(tt, pt) {
+       return tt >>>= 0, zt().subarray(tt / 8, tt / 8 + pt)
+     }
+ 
+     function Ht(tt, pt) {
+       return tt >>>= 0, pp().subarray(tt / 4, tt / 4 + pt)
+     }
+ 
+     function Vt(tt, pt) {
+       return tt >>>= 0, Lp().subarray(tt / 1, tt / 1 + pt)
+     }
+     let ct = null;
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L189` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1123) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L189)

```diff
-       return De(ee, oe.e.OnlyInSearch)
+       return Ap[tt]
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L193` → after: `L1130-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1130-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1130-L1173) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L193)

```diff
-       return De(ee, oe.e.OnlyInCategory)
+       return void 0 === tt || null === tt
+     }
+ 
+     function Gp(tt, pt) {
+       const ht = pt(2 * tt.length, 2) >>> 0;
+       return (null !== Jt && 0 !== Jt.byteLength || (Jt = new Uint16Array(Ip.memory.buffer)), Jt).set(tt, ht / 2), Qp = tt.length, ht
+     }
+ 
+     function ep(tt, pt) {
+       const ht = pt(4 * tt.length, 4) >>> 0;
+       return pp().set(tt, ht / 4), Qp = tt.length, ht
+     }
+ 
+     function kp(tt, pt) {
+       const ht = pt(1 * tt.length, 1) >>> 0;
+       return Lp().set(tt, ht / 1), Qp = tt.length, ht
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L197` → after: `L1177-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1177-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1177-L1200) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L197)

```diff
-       return De(ee, oe.e.DevOnly)
+       const pt = Rp(tt);
+       return function(tt) {
+         tt < 1028 || (Ap[tt] = bp, bp = tt)
+       }(tt), pt
+     }
+     let rp = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     rp.decode();
+     const fp = 2146435072;
+     let Kp = 0;
+     const ip = new TextEncoder;
+     "encodeInto" in ip || (ip.encodeInto = function(tt, pt) {
+       const ht = ip.encode(tt);
+       return pt.set(ht), {
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L201` → after: `L1204-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1204-L1210) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L201)

```diff
-       return !De(ee, oe.e.HiddenByDefault) && void 0
+       if (void 0 !== Ip) return Ip;
+       void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
+         module: tt
+       } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const pt = Wt();
+       tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
+       return Yp(new WebAssembly.Instance(tt, pt), tt)
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L204-L207` → after: `L1268-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1268-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1268-L1300) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L204-L207)

```diff
-     function MQ(ee, Qe, je, le) {
-       var Me;
-       const ae = null !== (Me = Je(ee)) && void 0 !== Me ? Me : 0;
-       return 0 !== (ae & oe.e.DisabledInPublicLobbies) && Qe || 0 !== (ae & oe.e.DisabledInProduction) && !0 || !je || !le && 0 !== (ae & oe.e.DevOnly)
+     function Ut() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt,
+         pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt,
+         ht = arguments.length > 2 ? arguments[2] : void 0;
+       return (0, At.n)(tt, pt, ht)
+     }
+ 
+     function Gt(tt) {
+       return (0, Rt.I)((() => tt), Lt, bt)
+     }
+   },
+   39690: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       return new Error(`${tt}: ${pt instanceof Error?`${pt.name}: ${pt.message}`:String(pt)}`, {
+         cause: pt
+       })
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L212-L223` → after: `L1305-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1305-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1305-L1342) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L212-L223)

```diff
-       if (null === aQ) {
-         const ee = Re.split(oe.t),
-           Qe = new Map,
-           je = new oe.w(ae);
-         let le = 0,
-           Me = 0;
-         for (; !je.done;) {
-           le += (0, oe.I)(je.next());
-           const ae = je.next();
-           Qe.set(le, Object.freeze(ee.slice(Me, Me + ae))), Me += ae
-         }
-         aQ = Qe
+       return Gt ??= (async () => (0, Rt.b)((() => (0, Lt.H)(new URL(Ut()), (0, At.c)("bloxd_wasm_textures", "optional")))))().catch((tt => {
+         throw (0, bt.c)((0, Lt.L)(tt), tt)
+       })), Gt
+     }
+   },
+   39662: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       h: () => At,
+       l: () => Gt,
+       o: () => bt,
+       q: () => Rt
+     });
+     const Lt = /^alloc_failed (\d+) bytes$/;
+ 
+     function Rt(tt, pt) {
+ ... (22 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L225` → after: `L1344-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1344-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/246.js#L1344-L1348) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/246.js#L225)

```diff
-       return aQ
+     }
+     const Ut = 300;
+ 
+     function Gt(tt) {
+       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L29` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L4-L29)

```diff
-   37153: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => Re
-     });
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(1515);
- 
-     function Re(ee) {
-       let {
-         owned: Qe,
-         total: je
-       } = ee;
-       return je <= 1 ? null : (0, ae.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
- ... (10 more removed lines; see GitHub link above)
+   37269: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L31` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L6-L8) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L31)

```diff
-       default: () => oj
+       ALL_DEV_TOOLS: () => bt,
+       coreDevTools: () => et,
+       devTools: () => Gt
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L33-L196` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L10-L22) · [Before (L33-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L33-L196)

```diff
-     var le = je(69);
-     var Me = je(20),
-       ae = je(2511),
-       Re = je(28),
-       ne = je(3916),
-       Ye = je(1315),
-       re = je.n(Ye),
-       oe = je(1765),
-       Ke = je(1412),
-       ie = je(6152),
-       Ae = je(1788),
-       we = je(1768),
-       fe = je(2516),
-       Ne = je(1652),
-       Pe = je(2320),
-       me = je(2434),
- ... (148 more removed lines; see GitHub link above)
+     var Lt = ht(1026),
+       Rt = ht(1526),
+       At = ht(37272);
+     const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Ut() {
+       const {
+         noaDevTools: tt
+       } = await ht.e(309).then((() => ht(45848)));
+       return tt
+     }
+     const Gt = new class {
+         constructor() {
+           this.loadHost = Ut, this.tools = bt
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L198-L319` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L24-L25) · [Before (L198-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L198-L319)

```diff
-       }(null === Re || void 0 === Re ? void 0 : Re.description);
-       return (0, Ge.jsxs)("div", {
-         className: "BoardChipTooltip",
-         children: [(0, Ge.jsxs)("div", {
-           className: "BoardChipTooltipHeader",
-           children: [(0, Ge.jsx)("span", {
-             className: "BoardChipTooltipIcon",
-             children: (0, Ge.jsx)(Be, {
-               itemName: je
-             })
-           }), (0, Ge.jsx)(Pe.e, {
-             text: null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.displayName) && void 0 !== Qe ? Qe : je,
-             className: "BoardChipTooltipName"
-           })]
-         }), (void 0 !== ne || null !== Ye) && (0, Ge.jsxs)("div", {
-           className: "BoardChipTooltipBody",
- ... (106 more removed lines; see GitHub link above)
+         setHost(tt) {
+           this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L321-L329` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L27-L28) · [Before (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L321-L329)

```diff
-       }
-       WK(ee) {
-         this.entries = ee.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
+         supports(tt) {
+           return this.tools.has(tt)
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L331-L640` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L30-L32) · [Before (L331-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L331-L640)

```diff
-       }
-     }
-     const He = {
-         codexAnyDifficulty: `${Fe}:codexNeedsAny`,
-         codexNormalOnly: `${Fe}:codexNeedsNormal`,
-         codexHardOnly: `${Fe}:codexNeedsHard`
-       },
-       se = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       be = {
-         codexContained: `${Fe}:codexContainedBadge`,
-         codexEncountered: `${Fe}:codexEncounteredBadge`,
-         codexUnidentified: `${Fe}:codexUnidentifiedBadge`
- ... (294 more removed lines; see GitHub link above)
+         async downloadScene(tt, pt) {
+           const ht = await this.loadHost();
+           await ht.downloadScene(tt, pt)
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L642-L648` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L34-L36) · [Before (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L642-L648)

```diff
-         if ("loadoutUpgrade" === je || !le || "loadoutEquip" === je === Me || !Me && Re) return null;
-         return {
-           board: oQ(ee, {
-             ...Qe,
-             loadoutPerkEquipped: !Me
-           }),
-           notice: iQ(Me ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", ae)
+         async setAmbientLightIntensity(tt) {
+           const pt = await this.loadHost();
+           await pt.setAmbientLightIntensity(tt)
```

#### 8. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L650-L743` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L38-L39) · [Before (L650-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L650-L743)

```diff
-       }(ee, le, Qe) : null
-     }
- 
-     function nQ(ee, Qe, je, le) {
-       const Me = je.loadoutOptionOwnedTier,
-         ae = je.loadoutOptionName;
-       if ("loadoutEquip" === le) return 0 === Me ? null : {
-         board: rQ(ee, Qe, je.loadoutOptionId, null),
-         notice: iQ("loadoutNoticeEquipped", ae)
-       };
-       const Re = "loadoutUnlock" === le;
-       if (Re && 0 !== Me || "loadoutUpgrade" === le && (0 === Me || Me >= je.loadoutOptionTiers.length) || "loadoutUnequip" === le) return null;
-       const ne = je.loadoutOptionTiers[Me].loadoutTierCost;
-       if (!jQ(ee, ne)) return null;
-       const Ye = {
-           ...je,
- ... (78 more removed lines; see GitHub link above)
+         async capturePhoto(tt, pt, ht) {
+           return (await this.loadHost()).capturePhoto(tt, pt, ht)
```

#### 9. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L745-L762` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L41-L42) · [Before (L745-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L745-L762)

```diff
-       }
-       messageOpens(ee) {
-         return ee.loadoutMessageOpens
-       }
-       messageNotice(ee) {
-         return ee.loadoutNotice
-       }
-       openingSelection(ee) {
-         return fQ(ee, this.slot)
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           loadout: this.board,
-           slot: this.slot,
-           selectedId: this.selectedId,
- ... (2 more removed lines; see GitHub link above)
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
```

#### 10. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L787-L884` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L46-L48) · [Before (L787-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L787-L884)

```diff
-         section: "right",
-         UA: "bottom",
-         act: "top"
-       },
-       vQ = (0, le.createContext)({
-         step: null,
-         targetRef: () => {}
-       });
- 
-     function SQ() {
-       const {
-         step: ee,
-         targetRef: Qe
-       } = (0, le.useContext)(vQ);
-       return (je, le) => (null === ee || void 0 === ee ? void 0 : ee.kind) === je && ee.id === le ? Qe : void 0
-     }
- ... (82 more removed lines; see GitHub link above)
+         tools: At.b,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
```

#### 11. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L886-L1267` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L50-L51) · [Before (L886-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L886-L1267)

```diff
-         children: [Me, null !== Ye && null !== fe && (0, Ge.jsx)(gQ, {
-           target: fe,
-           placement: cQ[Ye.kind],
-           onDismiss: je,
-           children: re
-         }, oe)]
-       })
-     }
- 
-     function gQ(ee) {
-       let {
-         target: Qe,
-         placement: je,
-         onDismiss: Me,
-         children: ae
-       } = ee;
- ... (366 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
```

#### 12. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1269-L1468` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L53-L54) · [Before (L1269-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L1269-L1468)

```diff
-         children: [(0, Ge.jsxs)("span", {
-           className: "LoadoutKitTop",
-           children: [(0, Ge.jsx)("span", {
-             className: "LoadoutKitLabel",
-             children: le(pQ.loadoutPerks)
-           }), (0, Ge.jsx)("span", {
-             className: "LoadoutPerkCount",
-             children: le(`${Fe}:loadoutPerkCount`, {
-               equipped: String(ae.length),
-               max: String(Me.loadoutMaxPerks)
-             })
-           })]
-         }), (0, Ge.jsx)("span", {
-           className: "LoadoutSockets",
-           children: Array.from({
-             length: Me.loadoutMaxPerks
- ... (184 more removed lines; see GitHub link above)
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 13. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1470-L1522` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L56-L57) · [Before (L1470-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L1470-L1522)

```diff
-         notice: OQ("locatorNoticeBought", Me)
-       }
-     }
- 
-     function kQ(ee, Qe) {
-       return {
-         ...ee,
-         locatorEntries: ee.locatorEntries.map((ee => {
-           const je = ee.locatorEntryId === Qe;
-           return ee.locatorEntryArmed === je ? ee : {
-             ...ee,
-             locatorEntryArmed: je
-           }
-         }))
-       }
-     }
- ... (37 more removed lines; see GitHub link above)
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 14. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1536-L1957` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/247.js#L60-L62) · [Before (L1536-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/247.js#L1536-L1957)

```diff
- 
-     function uQ() {
-       return (0, Ge.jsx)(Ge.Fragment, {
-         children: Array.from({
-           length: 5
-         }, ((ee, Qe) => (0, Ge.jsx)("span", {
-           className: "LocatorFly",
-           children: (0, Ge.jsx)("img", {
-             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
-             alt: "",
-             draggable: !1
-           })
-         }, Qe)))
-       })
-     }
- 
- ... (406 more removed lines; see GitHub link above)
+     Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
+       Gt.setHost(et)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [247, 248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L64` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L4) · [Before (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L4-L64)

```diff
-   37159: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me,
-       h: () => Re,
-       i: () => ae
-     });
-     var le = je(69);
-     const Me = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(ee) {
-         var Qe;
-         return null !== (Qe = this.inFlight.get(ee)) && void 0 !== Qe ? Qe : 0
-       }
-       setInFlight(ee, Qe) {
- ... (45 more removed lines; see GitHub link above)
+   37272: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L68-L184` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L8) · [Before (L68-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L68-L184)

```diff
-     var le = je(43612);
-     async function Me() {
-       const {
-         averageColors: ee
-       } = await je.e(263).then((() => je(37348)));
-       return new le.c(ee)
-     }
-   },
-   43571: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Ye
-     });
-     var le = je(40508),
-       Me = je(1412),
-       ae = je(1474),
-       Re = je(42391),
- ... (101 more removed lines; see GitHub link above)
+     const Lt = new Set(["chunkBorders"])
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L186` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L10) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L186)

```diff
-   43582: (ee, Qe, je) => {
+   37269: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L188` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L12-L14) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L188)

```diff
-       default: () => xR
+       ALL_DEV_TOOLS: () => bt,
+       coreDevTools: () => et,
+       devTools: () => Gt
```

#### 6. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L190-L6159` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L16-L20) · [Before (L190-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L190-L6159)

```diff
-     const le = ["market", "demolition", "mining", "woodcutting", "farming"];
-     var Me = je(69),
-       ae = je(28),
-       Re = je(42631),
-       ne = je(3923),
-       Ye = je(3916),
-       re = je(43571),
-       oe = je(4476);
-     const Ke = "greenvilleBackpackView";
-     class ie {
-       constructor(ee, Qe) {
-         this.iK = ee, this.onCentredBurst = Qe, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
-       }
-       getView() {
-         return this.view
-       }
- ... (5954 more removed lines; see GitHub link above)
+     var Lt = ht(1026),
+       Rt = ht(1526),
+       At = ht(37272);
+     const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Ut() {
```

#### 7. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6161-L6282` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L22-L24) · [Before (L6161-L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L6161-L6282)

```diff
-         t: Me
-       } = (0, Ue.F)(), ae = Qe.selected, Re = Qe.deals[ae], [ne, , Ye, re] = Re, oe = Ha(Qe, ae), Ke = Ye > je;
-       return (0, ve.jsxs)(UQ, {
-         icon: (0, ve.jsx)(tQ, {
-           item: ne
-         }),
-         name: (0, ve.jsx)(Ia, {
-           deal: Re
-         }),
-         badges: (0, ve.jsx)(ba, {
-           state: oe,
-           deal: Re
-         }),
-         children: [(0, ve.jsx)("dl", {
-           className: "GreenvilleBoardFacts",
-           children: (0, ve.jsxs)("div", {
- ... (106 more removed lines; see GitHub link above)
+         noaDevTools: tt
+       } = await ht.e(309).then((() => ht(45848)));
+       return tt
```

#### 8. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6284-L6500` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L26-L28) · [Before (L6284-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L6284-L6500)

```diff
- 
-     function ua(ee) {
-       let {
-         address: Qe,
-         large: je,
-         rootRef: le
-       } = ee;
-       const ae = function(ee) {
-           switch (ee.kind) {
-             case "junction":
-               return [{
-                 street: ee.along,
-                 number: null
-               }, {
-                 street: ee.cross,
-                 number: null
- ... (201 more removed lines; see GitHub link above)
+     const Gt = new class {
+         constructor() {
+           this.loadHost = Ut, this.tools = bt
```

#### 9. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6502-L6855` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L30-L31) · [Before (L6502-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L6502-L6855)

```diff
-       }(ae, Ge, Fe, ge, we), Be = te ? te.key : null;
-       (0, Me.useLayoutEffect)((() => {
-         var ee, Qe, je, le;
-         if (null === Be) return null === (je = Ke.current) || void 0 === je || je.cancel(), void(null === (le = ie.current) || void 0 === le || le.cancel());
-         if (ne.current === Be) return;
-         if (ne.current = Be, Re) return;
-         const Me = (0, oe.b)();
-         null === (ee = Ke.current) || void 0 === ee || ee.cancel(), Ke.current = Ye.current.animate(Me ? jR : QR, {
-           duration: Me ? 400 : 2200
-         }), null === (Qe = ie.current) || void 0 === Qe || Qe.cancel(), !Me && re.current && (ie.current = re.current.animate(function(ee) {
-           const Qe = `0 calc(${Da} + ${(1.4-1)*ee}px)`;
-           return [{
-             translate: "0 0",
-             easing: "ease-out"
-           }, {
-             translate: Qe,
- ... (338 more removed lines; see GitHub link above)
+         setHost(tt) {
+           this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
```

#### 10. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6857-L7061` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L33-L34) · [Before (L6857-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L6857-L7061)

```diff
-       }
-       getTarget() {
-         const ee = this.view.card;
-         return "step" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.target : null
-       }
-       getShownHome() {
-         if (!this.view.homeMarker) return null;
-         const ee = this.nav.getHomeGate(),
-           Qe = this.getTarget();
-         return null === ee || Qe && Math.hypot(Qe.x - ee[0], Qe.z - ee[1]) < 12 ? null : ee
-       }
-       frame(ee, Qe) {
-         if (this.markers.setRender(ee), !this.markers.hasMarkers()) return;
-         const je = this.getTarget();
-         je && this.markers.update(rR, je.x, je.y + 1, je.z, Qe);
-         const le = Qe && this.getShownHome();
- ... (189 more removed lines; see GitHub link above)
+         supports(tt) {
+           return this.tools.has(tt)
```

#### 11. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7063-L7317` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L36-L38) · [Before (L7063-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7063-L7317)

```diff
-       }), [Re, ne]);
-       const Ye = Qe.getView().card;
-       return Re && (0, ze.createPortal)((0, ve.jsxs)(ve.Fragment, {
-         children: ["step" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)(zR, {
-           card: Ye,
-           controller: Qe,
-           wide: !je
-         }), "jobs" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)(LR, {
-           card: Ye,
-           controller: Qe,
-           wide: !je
-         })]
-       }), ne)
-     }
- 
-     function zR(ee) {
- ... (239 more removed lines; see GitHub link above)
+         async downloadScene(tt, pt) {
+           const ht = await this.loadHost();
+           await ht.downloadScene(tt, pt)
```

#### 12. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7319-L7350` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L40-L42) · [Before (L7319-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7319-L7350)

```diff
-         const Re = setTimeout((() => {
-           this.thunders.delete(Re), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Me / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
-         }), Me / 60 * 1e3);
-         this.thunders.add(Re)
-       }
-       dispose() {
-         var ee;
-         null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flash.remove();
-         for (const Qe of this.thunders) clearTimeout(Qe);
-         this.thunders.clear()
-       }
-     }
-     const IR = {
-         rain: {
-           style: CR.d,
-           rate: .6
- ... (16 more removed lines; see GitHub link above)
+         async setAmbientLightIntensity(tt) {
+           const pt = await this.loadHost();
+           await pt.setAmbientLightIntensity(tt)
```

#### 13. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7352-L7389` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L44-L45) · [Before (L7352-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7352-L7389)

```diff
-       },
-       HR = "greenvilleWeatherView";
-     class sR {
-       constructor(ee, Qe, je) {
-         this.api = ee, this.localPlayerId = Qe, this.name = je, this.sound = null, ee.preloadSounds([je])
-       }
-       set(ee, Qe) {
-         0 === ee ? this.stop() : this.sound ? this.sound.setRelativeVolume(ee).setMuffle(Qe) : this.sound = this.api.playSound(this.localPlayerId, this.name, ee, 1, void 0, !0).setMuffle(Qe)
-       }
-       stop() {
-         var ee;
-         null === (ee = this.sound) || void 0 === ee || ee.stop(), this.sound = null
-       }
-     }
-     class bR {
-       constructor(ee, Qe, je) {
- ... (22 more removed lines; see GitHub link above)
+         async capturePhoto(tt, pt, ht) {
+           return (await this.loadHost()).capturePhoto(tt, pt, ht)
```

#### 14. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7391-L7432` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L47-L48) · [Before (L7391-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7391-L7432)

```diff
-         const ne = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
-         this.strength = ne > this.strength ? Math.min(ne, this.strength + le / 2e4) : Math.max(ne, this.strength - le / 2e4);
-         const Ye = IR[this.shown];
-         Ye && this.precipitation.onAfterRender(ee, this.strength * Ye.rate);
-         const re = (null === Ye || void 0 === Ye ? void 0 : Ye.style) === CR.d ? this.strength * Ye.rate : 0;
-         this.rain.set(.35 * re, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * re : 0, null)
-       }
-       dispose() {
-         var ee;
-         null === (ee = this.precipitation) || void 0 === ee || ee.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
-       }
-       muffle() {
-         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
-       }
-     }
-     const dR = {
- ... (26 more removed lines; see GitHub link above)
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
```

#### 15. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7436-L7441` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L52-L54) · [Before (L7436-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7436-L7441)

```diff
-         rain: {
-           modifier: "Rain",
-           icon: "cloud-rain",
-           nameKey: "greenvilleGame:weatherRain",
-           perkKey: "greenvilleGame:weatherPerkRain",
-           perk: "farmGold"
+         tools: At.b,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
```

#### 16. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7443-L7448` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L56-L57) · [Before (L7443-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7443-L7448)

```diff
-         storm: {
-           modifier: "Storm",
-           icon: "cloud-bolt",
-           nameKey: "greenvilleGame:weatherStorm",
-           perkKey: "greenvilleGame:weatherPerkStorm",
-           perk: "deliveryGold"
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
```

#### 17. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7450-L7455` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L59-L60) · [Before (L7450-L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7450-L7455)

```diff
-         snow: {
-           modifier: "Snow",
-           icon: "cloud-snow",
-           nameKey: "greenvilleGame:weatherSnow",
-           perkKey: "greenvilleGame:weatherPerkSnow",
-           perk: "oreGold"
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 18. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7457-L7462` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L62-L63) · [Before (L7457-L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7457-L7462)

```diff
-         fog: {
-           modifier: "Fog",
-           icon: "cloud-fog",
-           nameKey: "greenvilleGame:weatherFog",
-           perkKey: "greenvilleGame:weatherPerkFog",
-           perk: "smugglerPrice"
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 19. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L7465-L7892` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/248.js#L66-L68) · [Before (L7465-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/248.js#L7465-L7892)

```diff
- 
-     function XR(ee) {
-       let {
-         controller: Qe
-       } = ee;
-       (0, me.f)(HR, null);
-       const {
-         t: je
-       } = (0, Ue.F)(), le = Qe ? Qe.getWeather() : "clear";
-       if ("clear" === le) return null;
-       const {
-         modifier: Me,
-         icon: ae,
-         nameKey: Re,
-         perkKey: ne,
-         perk: Ye
- ... (412 more removed lines; see GitHub link above)
+     Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
+       Gt.setHost(et)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249, 273];
+ export const ids = [249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L4-L7)

```diff
-   39435: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => re,
-       h: () => Ye
+   40286: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       isMoreOptionsInFooter: () => Vt,
+       isOnboardingShort: () => ct,
+       showOnboardingPopup: () => zt
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9-L13` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L10-L31) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L9-L13)

```diff
-     var le = je(39422),
-       Me = je(39420);
-     const ae = 16,
-       Re = 40;
-     let ne = null;
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(1418),
+       Ut = ht(1492),
+       Gt = ht(1631),
+       et = ht(2623),
+       kt = ht(1762),
+       mt = ht(1188),
+       Tt = ht(6106),
+       Ot = ht(1901),
+       rt = ht(432),
+       ft = ht(1894),
+       Kt = ht(2945),
+       it = ht(1348),
+       qt = ht(37536),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L16-L28` → after: `L34-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L34-L52) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L16-L28)

```diff
-       const Qe = oe({
-         canvas: ee,
-         x: 0,
-         width: ee.width
-       }, Re);
-       if (null === Qe || !(0, le.d)(Qe.pixels)) return null;
-       const je = new Uint8Array(Qe.cols * Qe.rows);
-       for (let le = 0; le < je.length; le++) je[le] = 0 !== Qe.pixels[4 * le + 3] ? 1 : 0;
-       return {
-         cols: Qe.cols,
-         rows: Qe.rows,
-         drawn: je
-       }
+       let {
+         open: pt,
+         onToggle: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": pt,
+         "aria-controls": pt ? Dt : void 0,
+         onClick: () => {
+           pt || (0, Tt.l)("more"), ht()
+         },
+         children: [Lt("homePage:onboardingMoreOptions"), (0, Bt.jsx)(Yt.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L32-L33` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L60-L70) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L32-L33)

```diff
-       const Qe = oe((0, Me.c)(ee), ae);
-       return null !== Qe && (0, le.d)(Qe.pixels)
+       return ft.c.default.colourGroups[tt].colours.map(((tt, pt) => {
+         let {
+           rbg: ht,
+           order: Lt
+         } = tt;
+         return {
+           rbg: ht,
+           order: Lt,
+           index: pt
+         }
+       })).sort(((tt, pt) => tt.order - pt.order))
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L91-L112` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L77-L79) · [Before (L91-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L91-L112)

```diff
-       await ae.h.load();
-       const je = {
-           name: ee.name,
-           info: null,
-           colour: null !== (Qe = ee.nameColour) && void 0 !== Qe ? Qe : "default",
-           ranks: ee.ranks,
-           effects: [],
-           health: null,
-           gR: null,
-           hideNameSeed: null,
-           player: !ee.isYou && void 0 === ee.relation
-         },
-         Re = document.createElement("canvas");
-       Re.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (6 more removed lines; see GitHub link above)
+       if (void 0 === pt || "default" !== (null === (ht = (0, Kt.j)(tt, pt)) || void 0 === ht ? void 0 : ht.cosmeticPack)) return null;
+       const Lt = (0, Kt.f)(pt);
+       return Lt && [Lt[0], Number(Lt[1])]
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L140-L141` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L82-L83) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L140-L141)

```diff
-     function Pe() {
-       return !Ae && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, re.isWebKit)()
+     function dt(tt, pt, ht) {
+       return `${tt}_${pt}_${ht}`
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L145-L159` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L87-L105) · [Before (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L145-L159)

```diff
-       var Qe;
-       Ae || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ee}`), Ae = !0, null === (Qe = ie) || void 0 === Qe || Qe.then((ee => {
-         ee.terminate()
-       }), (() => {})), ie = null;
-       for (const je of fe.values()) je("failed");
-       fe.clear()
-     }
- 
-     function pe() {
-       return ie ??= (async () => {
-         const ee = await async function() {
-           return await ne.ready(), ne.start()
-         }(), Qe = new Promise(((Qe, je) => {
-           ee.onmessage = je => {
-             var le;
+       let {
+         label: pt,
+         colours: ht,
+         picked: Lt,
+         onPick: Rt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Bt.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: pt
+         }), (0, Bt.jsx)("div", {
+           className: "OnboardingSwatches",
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L161` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L107-L108) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L161)

```diff
-               data: Me
+               rbg: ht,
+               index: bt
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L163-L189` → after: `L110-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L110-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L110-L129) · [Before (L163-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L163-L189)

```diff
-             "started" !== Me.type ? "failed" !== Me.type ? (null === (le = fe.get(Me.id)) || void 0 === le || le(Me.url), fe.delete(Me.id)) : me(`failed a picture (${Me.message})`) : Qe(ee)
-           }, ee.onerror = ee => {
-             ee.preventDefault();
-             const Qe = ee.message || "its script did not load or run";
-             me(`stopped (${Qe})`), je(new Error(Qe))
-           }
-         }));
-         return (0, Ye.i)(Qe, oe, `did not start in ${oe/1e3} s`).catch((Qe => {
-           throw ee.terminate(), Qe
-         }))
-       })(), ie
-     }
-     const ce = 480,
-       ve = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
- ... (11 more removed lines; see GitHub link above)
+             return (0, Bt.jsx)("button", {
+               type: "button",
+               className: At()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: bt === Lt
+               }),
+               style: {
+                 backgroundColor: `rgb(${ht.join(",")})`
+               },
+               role: "radio",
+               "aria-checked": bt === Lt,
+               "aria-label": Ut("homePage:onboardingColour", {
+                 number: pt + 1
+               }),
+               onClick: () => {
+                 Rt(bt)
+               }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L193-L220` → after: `L133-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L133-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L133-L213) · [Before (L193-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L193-L220)

```diff
-       const Qe = Math.min(ee.width, Math.round(ee.height * Me.f));
-       return {
-         canvas: ee,
-         x: Math.round((ee.width - Qe) / 2),
-         width: Qe
-       }
-     }
- 
-     function Ge(ee, Qe, je, Me) {
-       return new Promise((ae => {
-         let ne = !1;
-         const oe = Me => {
-           (0, le.c)((() => {
-             if (!Qe() || !ee.isConnected) return void ae();
-             const le = he(ee),
-               ie = Fe(le);
- ... (12 more removed lines; see GitHub link above)
+       let {
+         moreOptions: pt,
+         onToggleMoreOptions: ht,
+         moreOptionsBelowPresets: Rt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, bt.A)(), {
+         userContext: Gt,
+         isUserContextUpdating: et
+       } = (0, Qt.d)(), [, kt] = (0, Lt.useReducer)((tt => tt + 1), 0), mt = (0, Lt.useRef)({}), Ot = (0, Lt.useRef)(null), ft = (0, Lt.useRef)({}), Kt = (0, It.d)(), Yt = {
+         ...Gt.getPlayerCosmetics(),
+         ...Ot.current
+       }, jt = (0, Lt.useRef)(null);
+       (0, Lt.useEffect)((() => {
+         var tt;
+ ... (65 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L222-L239` → after: `L215-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L215-L224) · [Before (L222-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L222-L239)

```diff
-                   canvas: je,
-                   x: le,
-                   width: Me
-                 } = ee;
-                 try {
-                   if ((0, re.isBlink)()) {
-                     const ee = {
-                       resizeWidth: Qe.width,
-                       resizeHeight: Qe.height,
-                       resizeQuality: "low"
-                     };
-                     return createImageBitmap(je, le, 0, Me, je.height, ee).then((ee => ({
-                       bitmap: ee,
-                       crop: {
-                         x: 0,
-                         width: ee.width
- ... (2 more removed lines; see GitHub link above)
+                   eyes: tt,
+                   skin: pt
+                 } = mt.current;
+                 Pt({
+                   ...Lt,
+                   ...void 0 !== tt && {
+                     eyes: dt("eyes", st("eyes", Lt.eyes)[0], tt)
+                   },
+                   ...void 0 !== pt && {
+                     skin: dt("skin", "0", pt)
```

#### 13. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L241-L287` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L226-L231) · [Before (L241-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L241-L287)

```diff
-                   return createImageBitmap(je).then((ee => ({
-                     bitmap: ee,
-                     crop: {
-                       x: le,
-                       width: Me
-                     }
-                   })))
-                 } catch {
-                   return null
-                 }
-               }(le, ie) : null;
-             if (null === ze) {
-               const ee = ge(le);
-               return Se(ve.page, Be), null === ee ? void Ge() : (te(ee), void ae())
-             }
-             Se(ve.snapshot, Be);
- ... (31 more removed lines; see GitHub link above)
+                 })
+               },
+               children: (0, Bt.jsx)("div", {
+                 className: "OnboardingPresetImage",
+                 style: {
+                   backgroundImage: `url(/textures/charSkins/previews/character_${ht}_preview.png)`
```

#### 14. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L289-L293` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L233-L234) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L289-L293)

```diff
-                 const re = `did not answer in ${Ke/1e3} s`;
-                 return (0, Ye.i)(Re, Ke, re).catch((() => (me(re), "failed")))
-               }(ee.bitmap, ee.crop, ie.width, ie.height).catch((() => "failed"));
-               Se(ve.worker, Be), null !== Qe && "failed" !== Qe ? (te(Qe), ae()) : Ge()
-             })()
+               })
+             }, ht)
```

#### 15. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L295-L297` → after: `L236-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L236-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L236-L272) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L295-L297)

```diff
-         };
-         oe(Me)
-       }))
+         }), Rt && (0, Bt.jsx)(Mt, {
+           open: pt,
+           onToggle: ht
+         }), pt && (0, Bt.jsxs)("div", {
+           ref: jt,
+           id: Dt,
+           className: "OnboardingMore",
+           children: [(0, Bt.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, Bt.jsx)(ot.d, {
+               cosmetics: Yt
+             })
+           }), (0, Bt.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, Bt.jsx)(Wt, {
+               label: Ut("homePage:onboardingEyeColour"),
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L302-L303` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L280-L283) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L302-L303)

```diff
-         canvas: Qe,
-         width: je
+         disabled: pt,
+         loading: ht,
+         onPress: Lt,
+         withIcon: Rt
```

#### 17. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L305-L310` → after: `L285-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L285-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L285-L296) · [Before (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L305-L310)

```diff
-       if (0 === je || 0 === Qe.height) return null;
-       const le = Math.min(1, ce / Qe.height);
-       return {
-         width: Math.max(1, Math.round(je * le)),
-         height: Math.max(1, Math.round(Qe.height * le))
-       }
+       const {
+         t: At
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)(kt.e, {
+         className: "OnboardingSignInButton",
+         disabled: pt,
+         loading: ht,
+         onClick: Lt,
+         children: [Rt && (0, Bt.jsx)(Yt.e, {
+           name: "user"
+         }), At("appPrompts:signInAction")]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L317-L356` → after: `L301-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L301-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L301-L316) · [Before (L317-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L317-L356)

```diff
-         canvas: je,
-         x: le,
-         width: Me
-       } = ee, Re = document.createElement("canvas");
-       Re.width = Qe.width, Re.height = Qe.height;
-       const ne = Re.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return ne ? (ne.drawImage(je, le, 0, Me, je.height, 0, 0, Re.width, Re.height), (0, ae.d)(ne.getImageData(0, 0, Re.width, Re.height).data) ? Re.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   39422: (ee, Qe, je) => {
-     function le(ee) {
-       for (let Qe = 3; Qe < ee.length; Qe += 4)
-         if (0 !== ee[Qe]) return !0;
-       return !1
- ... (24 more removed lines; see GitHub link above)
+         t: pt
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, Bt.jsx)(Yt.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, Bt.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, Bt.jsx)("span", {
+             children: pt("appPrompts:signInTitle")
+           }), (0, Bt.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: pt("appPrompts:optional")
+           })]
+         }), (0, Bt.jsx)(nt, {
```

#### 19. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L358-L368` → after: `L318-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L318-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L318-L326) · [Before (L358-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L358-L368)

```diff
-           target: [0, 1.9, 0]
-         }
-       }
-   },
-   37182: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae,
-       f: () => re
-     });
-     var le = je(1902),
-       Me = je(37185);
+           withIcon: !1
+         })]
+       })
+     }
+     var Zt = ht(1479),
+       yt = ht(22),
+       Nt = ht(37277),
+       wt = ht(1771),
+       xt = ht(2084);
```

#### 20. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L371` → after: `L329-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L329-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L329-L407) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L371)

```diff
-       var Qe;
+       const {
+         t: pt
+       } = (0, bt.A)(), {
+         userContext: ht,
+         isUserContextUpdating: Rt
+       } = (0, Qt.d)(), At = Rt ? null : ht.getPlayerName(), Ut = (0, Lt.useRef)(null), [Gt, et] = (0, Lt.useState)((() => null === At ? (0, Zt.c)() : null)), [mt, Ot] = (0, Lt.useState)(null), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1), qt = (0, Lt.useRef)(" … [truncated]
+         Ut.current && (Ut.current.value = tt), et(tt)
+       }, st = (0, Lt.useRef)(!1);
+       (0, Lt.useEffect)((() => {
+         var tt, pt;
+         !Kt && st.current && (st.current = !1, null === (tt = Ut.current) || void 0 === tt || tt.focus(), null === (pt = Ut.current) || void 0 === pt || pt.select())
+       }), [Kt]);
+       const dt = (0, Lt.useRef)(null);
+       (0, Lt.useEffect)((() => {
+         var tt;
+         null !== mt && (null === (tt = dt.current) || void 0 === tt || tt.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L373-L374` → after: `L409-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L409-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L409-L484) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L373-L374)

```diff
-         ...Me.d.store,
-         yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
+         field: (0, Bt.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: dt,
+           onFocus: tt => {
+             tt.target === Ut.current && ft(!0)
+           },
+           children: [(0, Bt.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: pt("general:name")
+           }), null === jt && (0, Bt.jsx)(wt.b, {}), null !== jt && (0, Bt.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, Bt.jsx)(xt.b, {
+               className: "OnboardingNameInput",
+               ariaLabel: pt("general:name"),
+               maxLength: Zt.d,
+               defaultValue: jt,
+ ... (60 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L378-L403` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L488-L489) · [Before (L378-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L378-L403)

```diff
-     function Re(ee, Qe) {
-       ee instanceof Promise ? ee.then(Qe).catch((ee => {
-         console.error("Couldn't open the preview", ee)
-       })) : Qe(ee)
-     }
-     class ne {
-       constructor(ee) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
-           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
-         }))
-       }
-       show(ee) {
-         var Qe;
-         this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
-       }
-       resize(ee, Qe) {
- ... (10 more removed lines; see GitHub link above)
+     function Vt(tt) {
+       return tt < 500
```

#### 23. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L405-L466` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L491-L493) · [Before (L405-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L405-L466)

```diff
-     class Ye {
-       constructor(ee) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
-           if (this.closed) ee.close();
-           else {
-             this.opened = ee, null !== this.size && ee.resize(...this.size);
-             for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
-             null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ee, Qe;
- ... (46 more removed lines; see GitHub link above)
+ 
+     function ct(tt) {
+       return tt < 320
```

#### 24. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L468-L481` → after: `L495-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L495-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L495-L520) · [Before (L468-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L468-L481)

```diff
-     const re = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ee) {
-         this.host = ee
-       }
-       setDefaultHost(ee) {
-         this.makeDefault = ee
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+ 
+     function zt() {
+       const tt = {
+           finished: !1,
+           signIn: !1
+         },
+         pt = {
+           press: null
+         };
+       return Gt.NotificationProvider.showCustomPopup({
+         body: ht => (0, Bt.jsx)(Et, {
+           onFinish: pt => {
+             tt.finished || ((0, Tt.i)(), pt && (0, Tt.w)(), tt.finished = !0, tt.signIn = pt, ht())
+           },
+           doneRef: pt
+         }),
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L483-L502` → after: `L522-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L522-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L522-L633) · [Before (L483-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L483-L502)

```diff
-         return this.host
-       }
-       openMob(ee) {
-         return new ne(this.current().openMob(ee))
-       }
-       openPet(ee) {
-         return new ne(this.current().openPet(ee))
-       }
-       openMobLineup(ee) {
-         return new ne(this.current().openMobLineup(ee))
-       }
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
- ... (4 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function Et(tt) {
+       let {
+         onFinish: pt,
+         doneRef: ht
+       } = tt;
+       const {
+         t: Rt
+       } = (0, bt.A)(), [Gt, et] = (0, Lt.useState)(!1), Ot = (0, Lt.useRef)(!1), rt = Ht((() => {
+         pt(Ot.current)
+       })), ft = tt => {
+         Ot.current = tt, et(tt), rt.submit()
+       };
+       (0, Lt.useEffect)((() => {
+ ... (96 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L505` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L636) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L505)

```diff
-   37179: (ee, Qe, je) => {
+   37536: (tt, pt, ht) => {
```

#### 27. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L507-L508` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L638) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L507-L508)

```diff
-       b: () => le.c,
-       f: () => le.f
+       c: () => bt
```

#### 28. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L510-L521` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L640-L642) · [Before (L510-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L510-L521)

```diff
-     var le = je(37182);
-     class Me {
-       constructor(ee) {
-         this.load = ee, this.loaded = null, this.loading = null
-       }
-       run(ee) {
-         return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
-           throw this.loading = null, ee
-         })), this.loading.then(ee))
-       }
-     }
-     class ae {
+     var Lt = ht(2391),
+       Rt = ht(1823);
+     const At = new class {
```

#### 29. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L523-L535` → after: `L644-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L644-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L644-L670) · [Before (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L523-L535)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), j … [truncated]
-       }
-       openMob(ee) {
-         return this.mobScene.run((Qe => Qe.openMobPreview(ee)))
-       }
-       openPet(ee) {
-         return this.mobScene.run((Qe => Qe.openPetPreview(ee)))
-       }
-       openMobLineup(ee) {
-         return this.mobScene.run((Qe => Qe.openMobLineupPreview(ee)))
-       }
-       openCharacter(ee, Qe) {
-         return this.characterScene.run((je => je.openCharacterPreview(ee, Qe)))
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(tt, pt) {
+         tt !== this.userContext && this.sendHeld(), this.userContext = tt;
+         for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
+         if (null !== this.timer) return;
+         const ht = this.lastSentAt + 1100 - Date.now();
+         ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L540` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L684) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L540)

```diff
-   39413: (ee, Qe, je) => {
+   37277: (tt, pt, ht) => {
```

#### 31. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L542-L550` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L686-L689) · [Before (L542-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L542-L550)

```diff
-       c: () => me,
-       g: () => Ke,
-       j: () => fe,
-       n: () => Ae,
-       o: () => ie,
-       r: () => pe,
-       s: () => Ne,
-       t: () => Pe,
-       u: () => we
+       b: () => qt,
+       d: () => et,
+       e: () => ft,
+       f: () => rt
```

#### 32. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L552-L579` → after: `L691-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L691-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L691-L701) · [Before (L552-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L552-L579)

```diff
-     const le = 30,
-       Me = 4;
-     let ae = 0,
-       Re = [],
-       ne = !1,
-       Ye = !1,
-       re = Number.NEGATIVE_INFINITY,
-       oe = [];
- 
-     function Ke() {
-       0 === ae && (ne = !1, Ye = !1), ae++;
-       let ee = !1;
-       return () => {
-         ee || (ee = !0, ae--)
-       }
-     }
- ... (12 more removed lines; see GitHub link above)
+     var Lt = ht(707),
+       Rt = ht(1479),
+       At = ht(1429),
+       bt = ht(1348),
+       Ut = ht(2165);
+     const Gt = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 33. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L582-L586` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L704) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L582-L586)

```diff
-       ee && (Ye = !0)
-     }
- 
-     function we() {
-       return Ye
+       return Gt[tt]
```

#### 34. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L590` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L708) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L590)

```diff
-       ne = ee
+       return (0, Ut.d)(tt) ? "outdated" : tt instanceof Lt.b ? 429 === tt.httpCode ? "busy" : "server" : "offline"
```

#### 35. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L593-L594` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L711-L717) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L593-L594)

```diff
-     function Ne() {
-       return ae > 0
+     function mt(tt, pt, ht) {
+       return (0, bt.postJsonWithMetricsCookiesAndJsonResponse)(`${At.clientSideServerUrls.indexUrl}${pt}`, ht, {
+         retries: 3
+       }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", pt, tt), {
+         outcome: "failed",
+         failure: kt(tt)
+       })))
```

#### 36. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L598` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L721) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L598)

```diff
-       return !(ae + Re.length > 0 && (ne || ee - re < 1e3 / Math.min(ae > 0 ? le : 1 / 0, ...Re.map((ee => ee.fps))) - Me)) && (re = ee, !0)
+       return "outcome" in tt && "failed" === tt.outcome
```

#### 37. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L602-L603` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L725-L727) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L602-L603)

```diff
-       return oe.push(ee), () => {
-         oe = oe.filter((Qe => Qe !== ee))
+       return console.error("Error when trying to get with new name from DB", tt), {
+         outcome: "refused",
+         message: tt
```

#### 38. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L607-L615` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L749-L753) · [Before (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L607-L615)

```diff
-     function pe() {
-       if (0 === oe.length) return;
-       const ee = oe;
-       oe = [];
-       for (const je of ee) try {
-         je()
-       } catch (Qe) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Qe)
-       }
+     function Kt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Lt = 1 === pt ? 1 : 10 ** (pt - 1),
+         At = String(Lt + Math.floor(ht() * (10 ** pt - Lt)));
+       return `${tt.slice(0,Rt.d-pt)}${At}`
```

#### 39. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L617-L653` → after: `L755-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L755-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L755-L762) · [Before (L617-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L617-L653)

```diff
-   },
-   39426: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me
-     });
-     const le = {
-       wait: function(ee) {
-         return new Promise((Qe => {
-           setTimeout(Qe, ee)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class Me {
-       constructor(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (21 more removed lines; see GitHub link above)
+     const it = [1, 2, 3, 4];
+     async function qt(tt, pt) {
+       const ht = await ft(tt, pt);
+       if ("taken" !== ht.outcome) return ht;
+       for (const Lt of it) {
+         const ht = Kt(pt, Lt),
+           Rt = await ft(tt, ht);
+         if ("taken" !== Rt.outcome) return Rt
```

#### 40. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L655-L696` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/249.js#L764-L765) · [Before (L655-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/249.js#L655-L696)

```diff
-       async fetchWithRetries(ee) {
-         for (let Qe = 0;; Qe++) {
-           const je = new URL(this.url);
-           if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
-           if (Qe >= 3 || ee.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
-         }
-       }
-       async fetchWhole(ee, Qe) {
-         const je = new AbortController;
-         let le;
-         const Me = () => {
-             clearTimeout(le), le = setTimeout((() => {
-               je.abort()
-             }), this.timing.stallMs)
-           },
- ... (26 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/250.js#L4-L653) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   56931: (ee, Qe, je) => {
+   37345: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => hp,
+       e: () => Dp,
+       i: () => vp,
+       m: () => np,
+       p: () => yp,
+       t: () => op,
+       x: () => Yp,
+       A: () => Bp,
+       C: () => Cp,
+       D: () => Zp,
+       G: () => Mp
+     });
+     var Lt = ht(900),
+       Rt = ht(22),
+ ... (634 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L9` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/250.js#L657-L658) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/250.js#L8-L9)

```diff
-     var le = je(69),
-       Me = je(4941);
+     var Lt = ht(97),
+       Rt = ht(776);
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L12-L76` → after: `L661-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L661-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/250.js#L661-L677) · [Before (L12-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/250.js#L12-L76)

```diff
-       const ae = (0, le.useRef)(null),
-         {
-           width: Re,
-           height: ne
-         } = (0, Me.e)(ee);
-       (0, le.useEffect)((() => {
-         const je = Qe(ee.current);
-         return ae.current = je, () => {
-           je.close(), ae.current = null
-         }
-       }), [ee, Qe]), (0, le.useEffect)((() => {
-         Re <= 0 || ne <= 0 || ae.current.resize(Re, ne)
-       }), [Re, ne]), (0, le.useEffect)((() => {
-         ae.current.show(je)
-       }), [je])
-     }
- ... (49 more removed lines; see GitHub link above)
+       if ("webgpu" === tt) return ht ? ((0, Lt.seedGpuVendor)(ht), {
+         vendor: ht,
+         renderer: ""
+       }) : null;
+       try {
+         const ht = function(tt, pt) {
+           if ("transferControlToOffscreen" in pt) return "webgl" === tt ? pt.getContext("webgl2") : pt.getContext("webgl");
+           return pt.getContext("webgl2")
+         }(tt, pt);
+         "webgl" === tt && ht && (0, Rt.D)(ht);
+         const At = null === ht || void 0 === ht ? void 0 : ht.getExtension("WEBGL_debug_renderer_info");
+         if (ht && At) {
+           const tt = String(ht.getParameter(At.UNMASKED_VENDOR_WEBGL)),
+             pt = String(ht.getParameter(At.UNMASKED_RENDERER_WEBGL));
+           return (0, Lt.seedGpuVendor)(tt), (0, Rt.H)(tt, pt), {
+             vendor: tt,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L79-L365` → after: `L680-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/250.js#L680-L683) · [Before (L79-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/250.js#L79-L365)

```diff
-       }
-     }
-     const ne = Re([0, 0, 0], [0, 0, 0], .07),
-       Ye = (0, Me.c)((0, le.d)(ne), "mobIdle"),
-       re = Re([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       oe = Re([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Ke = (0, Me.c)((0, le.d)(re), "gunReady"),
-       ie = (0, Me.c)((0, le.d)(oe), "gunAimed")
-   },
-   37185: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ae
-     });
-     const le = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
- ... (271 more removed lines; see GitHub link above)
+         ht && (0, Rt.H)(String(ht.getParameter(ht.VENDOR)), String(ht.getParameter(ht.RENDERER)))
+       } catch {}
+       return null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   57368: (ee, Qe, je) => {
+   37457: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L6)

```diff
-       MobPreview: () => Ke
+       MAX_BLOCK_ID: () => Lt,
+       armourReductionOf: () => yt,
+       clipSizeOf: () => Zt,
+       creativeAltNames: () => Up,
+       creativeCategoryOf: () => Jt,
+       creativeItemCategories: () => Ut,
+       creativeItemCategoryIcons: () => Gt,
+       creativeItemIds: () => St,
+       descriptionOf: () => Ft,
+       displayNameOf: () => gt,
+       dropsNothing: () => xt,
+       enchantmentPerksOf: () => zt,
+       gunTypeOf: () => wt,
+       harvestsNullLevelOf: () => Ht,
+       isDevOnlyItem: () => Lp,
+       itemIsDisabled: () => Ap,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L14` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L31-L51) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L8-L14)

```diff
-     var le = je(69),
-       Me = je(1315),
-       ae = je.n(Me),
-       Re = je(56931),
-       ne = je(37179),
-       Ye = je(56928),
-       re = je(1515);
+     const Lt = 8646,
+       Rt = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       At = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       bt = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       Ut = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Gt = {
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

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L17` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L54-L58) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L17)

```diff
-       return ne.f.openMob(ee)
+       let pt = null;
+       return ht => {
+         var Lt;
+         return pt ??= (0, kt.q)(tt, 10218), null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : 0
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L46-L60` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L62-L68) · [Before (L46-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L46-L60)

```diff
-       const ae = (0, le.useRef)(null),
-         {
-           width: Re,
-           height: ne
-         } = (0, Me.e)(ee);
-       (0, le.useEffect)((() => {
-         const je = Qe(ee.current);
-         return ae.current = je, () => {
-           je.close(), ae.current = null
-         }
-       }), [ee, Qe]), (0, le.useEffect)((() => {
-         Re <= 0 || ne <= 0 || ae.current.resize(Re, ne)
-       }), [Re, ne]), (0, le.useEffect)((() => {
-         ae.current.show(je)
-       }), [je])
+       const Lt = Tt(tt);
+       let Rt = null,
+         At = [];
+       return tt => {
+         const bt = Lt(tt);
+         if (0 !== bt) return null === Rt && (Rt = pt.split(kt.m), At = new Array(Rt.length)), At[bt - 1] ??= ht(Rt[bt - 1])
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L72-L80` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L71-L76) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L72-L80)

```diff
-     function ae(ee, Qe) {
-       let [je, le, Me] = ee;
-       return [0, .5, 1].map((ee => ({
-         timeFraction: ee,
-         rotation: {
-           Le: "catmull-rom-spline",
-           point: [je, le, Me + (.5 === ee ? Qe : 0)]
-         }
-       })))
+     function rt(tt) {
+       return tt
+     }
+ 
+     function ft(tt) {
+       return tt === kt.c ? null : (0, kt.s)(tt)
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L84-L113` → after: `L85-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L85-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L85-L159) · [Before (L84-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L84-L113)

```diff
-       return {
-         Fe: 3200,
-         loop: !0,
-         te: {
-           Root: {
-             timeline: [0, .5, 1].map((ee => ({
-               timeFraction: ee,
-               position: {
-                 Le: "catmull-rom-spline",
-                 point: [0, .5 === ee ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ee => ({
-               timeFraction: ee,
- ... (14 more removed lines; see GitHub link above)
+       It !== (0, et.h)() && (It = (0, et.h)(), qt.clear(), ot.clear());
+       let Lt = tt.get(pt);
+       return void 0 === Lt && (Lt = ht(), void 0 !== Lt && tt.set(pt, Lt)), Lt
+     }
+     const Yt = Ot("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Bt = Ot("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Dt = Ot(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Mt = Ot("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Ct = Ot(">O`+#%#)$)%9$", "none|sniper", rt),
+       jt = Ot("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", rt),
+       lt = Tt("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       Xt = Tt("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       st = Ot("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (tt => "" === tt ? null : Number(tt))),
+       dt = Ot("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Wt = Ot(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       ut = Ot(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L156-L159` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L164-L180) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L156-L159)

```diff
-       return {
-         ...Me.d.store,
-         yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
-       }
+       return null !== (pt = Wt(tt)) && void 0 !== pt ? pt : mt
+     }
+     let Et = null;
+ 
+     function St() {
+       if (null === Et) {
+         const tt = [],
+           pt = new kt.n(Rt);
+         let ht = 0;
+         for (; !pt.done;) ht += (0, kt.w)(pt.next()), tt.push(ht);
+         Et = Object.freeze(tt)
+       }
+       return Et
+     }
+ 
+     function Jt(tt) {
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L163-L165` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L184-L185) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L163-L165)

```diff
-       ee instanceof Promise ? ee.then(Qe).catch((ee => {
-         console.error("Couldn't open the preview", ee)
-       })) : Qe(ee)
+       var ht;
+       return 0 !== ((null !== (ht = Pt(tt)) && void 0 !== ht ? ht : 0) & pt)
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L167-L187` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L187-L189) · [Before (L167-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L167-L187)

```diff
-     class ne {
-       constructor(ee) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
-           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
-         }))
-       }
-       show(ee) {
-         var Qe;
-         this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
-       }
-       resize(ee, Qe) {
-         var je;
-         this.size = {
-           width: ee,
-           height: Qe
-         }, null === (je = this.opened) || void 0 === je || je.resize(ee, Qe)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function pp(tt) {
+       return tp(tt, kt.b.OnlyInSearch)
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L189-L250` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L191-L193) · [Before (L189-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L189-L250)

```diff
-     class Ye {
-       constructor(ee) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
-           if (this.closed) ee.close();
-           else {
-             this.opened = ee, null !== this.size && ee.resize(...this.size);
-             for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
-             null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ee, Qe;
- ... (46 more removed lines; see GitHub link above)
+ 
+     function hp(tt) {
+       return tp(tt, kt.b.OnlyInCategory)
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L252-L286` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L195-L197) · [Before (L252-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L252-L286)

```diff
-     const re = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ee) {
-         this.host = ee
-       }
-       setDefaultHost(ee) {
-         this.makeDefault = ee
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Lp(tt) {
+       return tp(tt, kt.b.DevOnly)
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L288-L303` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L199-L201) · [Before (L288-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L288-L303)

```diff
-   },
-   37179: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => le.c,
-       f: () => le.f
-     });
-     var le = je(37182);
-     class Me {
-       constructor(ee) {
-         this.load = ee, this.loaded = null, this.loading = null
-       }
-       run(ee) {
-         return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
-           throw this.loading = null, ee
-         })), this.loading.then(ee))
-       }
+ 
+     function Rp(tt) {
+       return !tp(tt, kt.b.HiddenByDefault) && void 0
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L305-L319` → after: `L203-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L203-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/251.js#L203-L223) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/251.js#L305-L319)

```diff
-     class ae {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), j … [truncated]
-       }
-       openMob(ee) {
-         return this.mobScene.run((Qe => Qe.openMobPreview(ee)))
-       }
-       openPet(ee) {
-         return this.mobScene.run((Qe => Qe.openPetPreview(ee)))
-       }
-       openMobLineup(ee) {
-         return this.mobScene.run((Qe => Qe.openMobLineupPreview(ee)))
-       }
-       openCharacter(ee, Qe) {
-         return this.characterScene.run((je => je.openCharacterPreview(ee, Qe)))
+ 
+     function Ap(tt, pt, ht, Lt) {
+       var Rt;
+       const At = null !== (Rt = Pt(tt)) && void 0 !== Rt ? Rt : 0;
+       return 0 !== (At & kt.b.DisabledInPublicLobbies) && pt || 0 !== (At & kt.b.DisabledInProduction) && !0 || !ht || !Lt && 0 !== (At & kt.b.DevOnly)
+     }
+     let bp = null;
+ 
+     function Up() {
+       if (null === bp) {
+         const tt = bt.split(kt.m),
+           pt = new Map,
+           ht = new kt.n(At);
+         let Lt = 0,
+           Rt = 0;
+         for (; !ht.done;) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L4)

```diff
-   39968: (ee, Qe, je) => {
+   43776: (tt, pt, ht) => {
+     var Lt = {
+       "./breach-zero-uncaught.webp": 43782,
+       "./breach-zero.webp": 43787,
+       "./brood-father-uncaught.webp": 43796,
+       "./brood-father.webp": 43804,
+       "./carousel-uncaught.webp": 43808,
+       "./carousel.webp": 43816,
+       "./deadlock-uncaught.webp": 43825,
+       "./deadlock.webp": 43830,
+       "./doom-warlord-uncaught.webp": 43833,
+       "./doom-warlord.webp": 43838,
+       "./frost-revenant-uncaught.webp": 43844,
+       "./frost-revenant.webp": 43851,
+       "./hollow-choir-uncaught.webp": 43858,
+       "./hollow-choir.webp": 43862,
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L6` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L73) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L6)

```diff
-       GiftOpening: () => RQ
+       default: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L9` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L75-L80) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L8-L9)

```diff
-     var le = je(69),
-       Me = je(1315),
+     var Lt = ht(64);
+     var Rt = ht(22),
+       At = ht(2504),
+       bt = ht(26),
+       Ut = ht(3981),
+       Gt = ht(1330),
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L11-L27` → after: `L82-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L82-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L82-L103) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L11-L27)

```diff
-       Re = je(1412),
-       ne = je(20),
-       Ye = je(1815),
-       re = je(37185),
-       oe = je(6152),
-       Ke = je(1768),
-       ie = je(1676),
-       Ae = je(3838),
-       we = je(4377),
-       fe = je(3830),
-       Ne = je(1333),
-       Pe = je(5280),
-       me = je(1515);
-     const pe = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       kt = ht(1760),
+       mt = ht(1418),
+       Tt = ht(6434),
+       Ot = ht(1780),
+       rt = ht(1762),
+       ft = ht(2509),
+       Kt = ht(1646),
+       it = ht(2353),
+       qt = ht(2444),
+       ot = ht(131);
+     const It = ht(43776),
+       Qt = Object.fromEntries(It.keys().map((tt => [tt.replace(/^\.\/(.*)\.webp$/, "$1"), It(tt)]))),
+       Yt = new Set;
+ 
+     function Bt(tt, pt) {
+       const ht = pt ? tt : `${tt}-uncaught`,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L31` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L107-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L31)

```diff
-         wrap: Qe,
+         open: pt,
+         onDismiss: ht,
+         title: Lt,
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L33-L36)

```diff
-         rootRef: le,
-         bodyRef: Me,
-         lidRef: Re,
-         seamRef: ne
+         decor: At,
+         headerExtra: bt,
+         status: Ut,
+         statusRefused: Gt = !1,
+         children: kt
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L38-L86)

```diff
-       const Ye = pe[Qe];
-       return (0, me.jsxs)("div", {
-         className: ae()("GiftBox", `GiftBoxWrap_${Qe}`, je),
-         ref: le,
-         children: [(0, me.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, me.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: Me,
-           children: [(0, me.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, me.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Ye && (0, me.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Ye
- ... (33 more removed lines; see GitHub link above)
+       const mt = `${Rt}Title`;
+       return (0, Dt.jsx)(Tt.b, {
+         show: pt,
+         close: ht,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, Dt.jsxs)("section", {
+           className: et()("ContainmentBoardPanel", Rt),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": mt,
+           children: [At && (0, Dt.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: At
+           }), (0, Dt.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: ne
+             className: "BoardBody",
+             children: kt
+           }), void 0 !== Ut && (0, Dt.jsx)("footer", {
+             className: et()("BoardStatus", {
+               Refused: Gt
+             }),
+             children: Ut
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L92)

```diff
-         })]
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L99-L108` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L154-L160) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L99-L108)

```diff
-     function Ge(ee, Qe) {
-       const [je] = Qe.cosmeticPacks;
-       return void 0 !== je ? (0, he.i)(je) : Qe.superDays > 0 ? ee("paymentHistory:superRankDays", {
-         count: Qe.superDays
-       }) : Qe.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
-         count: Qe.hyperDays
-       }) : void 0 !== Qe.seasonPassLevel ? ee("paymentHistory:seasonPassLevel", {
-         level: Qe.seasonPassLevel
-       }) : ee("paymentHistory:premiumCurrency", {
-         count: Qe.premiumCurrency
+     function lt(tt) {
+       let {
+         itemName: pt
+       } = tt;
+       return (0, Dt.jsx)(ft.e, {
+         itemName: pt,
+         amount: 0
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L113-L119` → after: `L165-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L165-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L165-L179) · [Before (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L113-L119)

```diff
-       var Qe, je;
-       const {
-         t: le
-       } = (0, Re.F)(), Me = (0, Se.f)(null !== (Qe = ee.message) && void 0 !== Qe ? Qe : "");
-       return null === Me ? null : le(Me.key, {
-         name: ee.recipientName,
-         tier: null !== (je = ee.tierLabel) && void 0 !== je ? je : ""
+       let {
+         anomalyId: pt,
+         caught: ht
+       } = tt;
+       const Rt = (0, Lt.useRef)(null);
+       return (0, Ot.c)(Rt, !ht), (0, Dt.jsx)("span", {
+         ref: Rt,
+         className: et()("BoardMugshot", {
+           Uncaught: !ht
+         }),
+         children: (0, Dt.jsx)("img", {
+           src: Bt(pt, ht),
+           alt: "",
+           draggable: !1
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L125-L126` → after: `L185-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L185-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L185-L220) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L125-L126)

```diff
-         gift: Qe,
-         shown: je
+         itemName: pt,
+         amount: ht,
+         held: Lt,
+         inTile: Rt = !1
+       } = tt;
+       return (0, Dt.jsx)(Kt.d, {
+         delayShow: 200,
+         hoverOnly: Rt,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, Dt.jsx)(Wt, {
+           itemName: pt,
+           amount: ht,
+           held: Lt
+         }),
+         children: (0, Dt.jsxs)("span", {
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L130` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L224-L240) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L130)

```diff
-       } = (0, Re.F)(), Me = Fe(Qe);
+       } = (0, mt.A)(), bt = (0, qt.h)("itemInfo", (tt => tt[ht])), {
+         lore: Ut,
+         droppedBy: Gt
+       } = function(tt) {
+         if ("string" !== typeof tt) return {
+           lore: tt,
+           droppedBy: null
+         };
+         const pt = dt.exec(tt);
+         return null === pt ? {
+           lore: tt,
+           droppedBy: null
+         } : {
+           lore: "" === pt[1] ? void 0 : pt[1],
+           droppedBy: pt[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L132-L143` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L242-L286) · [Before (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L132-L143)

```diff
-         className: ae()("GiftOpeningCard", {
-           GiftOpeningCardShown: je
-         }),
-         children: [(0, me.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Ge(le, Qe.items)
-         }), null !== Me && (0, me.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: Me
-         }), (0, me.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: Qe.senderName
+         className: "BoardChipTooltip",
+         children: [(0, Dt.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, Dt.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, Dt.jsx)(lt, {
+               itemName: ht
+             })
+           }), (0, Dt.jsx)(it.c, {
+             text: null !== (pt = null === bt || void 0 === bt ? void 0 : bt.displayName) && void 0 !== pt ? pt : ht,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== Ut || null !== Gt) && (0, Dt.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== Ut && (0, Dt.jsx)(it.c, {
+             text: Ut,
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L150` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L293-L300) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L150)

```diff
-         gift: Qe
+         icon: pt,
+         name: ht,
+         selected: Lt,
+         locked: Rt,
+         className: At,
+         buttonRef: bt,
+         onSelect: Ut,
+         children: Gt
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L152-L155` → after: `L302-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L302-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L302-L316) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L152-L155)

```diff
-       const je = Fe(Qe);
-       return null === je ? null : (0, me.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${je}"`
+       return (0, Dt.jsxs)("button", {
+         ref: bt,
+         type: "button",
+         className: et()("BoardTile", At, {
+           Selected: Lt,
+           Locked: Rt
+         }),
+         onClick: Ut,
+         children: [(0, Dt.jsx)("span", {
+           className: "BoardTileIcon",
+           children: pt
+         }), (0, Dt.jsx)("span", {
+           className: "BoardTileName",
+           children: ht
+         }), Gt]
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L161-L165` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L322-L324) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L161-L165)

```diff
-         gift: Qe,
-         preview: je,
-         analyticsValue: le,
-         onReplay: Me,
-         onClose: ae
+         icon: pt,
+         name: ht,
+         children: Lt
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L167-L197` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L326-L338) · [Before (L167-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L167-L197)

```diff
-       const {
-         t: re
-       } = (0, Re.F)(), {
-         gameState: oe
-       } = (0, ne.n)(["gameState"]), Ae = !je && Qe.items.cosmeticPacks.length > 0 && !(0, ne.f)(oe);
-       return (0, me.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [je && (0, me.jsxs)(Ke.i, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: Me,
-           children: [(0, me.jsx)(ie.e, {
-             name: "rotate-right"
-           }), " ", re("giftOpening:replay")]
-         }), Ae && (0, me.jsx)(Ke.i, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, Dt.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, Dt.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: pt
+         }), (0, Dt.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, Dt.jsx)("h3", {
+             children: ht
+           }), (0, Dt.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: Lt
+           })]
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L223-L229` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L343-L354) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L223-L229)

```diff
-     function Je(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         ze.e.play(qe(ee, Qe), Ue[ee]).rate(Math.pow(2, 2 * je / 12))
-       } catch (le) {
-         console.warn("[gift-opening] a sound failed to play", le)
-       }
+     function gt(tt) {
+       let {
+         coins: pt,
+         children: ht
+       } = tt;
+       return (0, Dt.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, Dt.jsx)(st, {
+           itemName: Ct,
+           amount: pt
+         }), ht]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L231-L288` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L356-L361) · [Before (L231-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L231-L288)

```diff
-     const We = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class Ce {
-       constructor(ee, Qe) {
-         this.parts = ee, this.options = Qe, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(ee) {
-         this.phase = ee, this.options.onPhase(ee)
-       }
-       at(ee, Qe) {
-         this.timers.push(setTimeout(Qe, ee))
-       }
-       animate(ee, Qe, je) {
-         this.animations.push(ee.animate(Qe, {
-           fill: "forwards",
-           ...je
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var Ft = ht(42763);
+     const nt = "containmentCodexView";
+     class vt extends Ft.d {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = tt => {
+           this.selectedId = tt, this.emit()
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L291-L383` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L364-L365) · [Before (L291-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L291-L383)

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
-         }), Je("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       dm(tt) {
+         this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L385-L386` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L367) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L385-L386)

```diff
-       boxCentre() {
-         const ee = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L388-L489` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L369-L371) · [Before (L388-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L388-L489)

```diff
-           x: ee.left + ee.width / 2,
-           y: ee.top + .45 * ee.height,
-           floorY: ee.bottom
-         }
-       }
-       burst(ee) {
-         const {
-           timeline: Qe,
-           tier: je,
-           fx: le
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const Me = Qe => Math.max(0, Qe - ee),
-           ae = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L559-L570` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L376-L378) · [Before (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L559-L570)

```diff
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
+         codexAnyDifficulty: `${Mt}:codexNeedsAny`,
+         codexNormalOnly: `${Mt}:codexNeedsNormal`,
+         codexHardOnly: `${Mt}:codexNeedsHard`
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L572-L583` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L380-L383) · [Before (L572-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L572-L583)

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
+       yt = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L585-L598` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L385-L390) · [Before (L585-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L585-L598)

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
+       Nt = {
+         codexContained: `${Mt}:codexContainedBadge`,
+         codexEncountered: `${Mt}:codexEncounteredBadge`,
+         codexUnidentified: `${Mt}:codexUnidentifiedBadge`
+       },
+       wt = ["94%", "81%", "88%", "46%", "72%"];
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L601-L605` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L393-L402) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L601-L605)

```diff
-       const Qe = He[ee];
-       return {
-         ...Qe,
-         burstAt: Qe.chargeMs + Qe.hitStopMs
-       }
+       let {
+         entry: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, mt.A)();
+       return (0, Dt.jsx)("span", {
+         className: et()("BoardBadge", yt[pt.codexEntryState]),
+         children: ht(Nt[pt.codexEntryState])
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L613-L620` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L405-L409) · [Before (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L613-L620)

```diff
-     function de(ee, Qe, je) {
-       const le = document.createElement("canvas"),
-         Me = Math.ceil(ee * Qe);
-       le.width = Me, le.height = Me;
-       const ae = le.getContext("2d");
-       return ae && je(ae, Me), {
-         image: le
-       }
+     function Ht(tt) {
+       const {
+         t: pt
+       } = (0, mt.A)();
+       return "codexUnidentified" === tt.codexEntryState ? pt(`${Mt}:codexUnidentifiedName`) : tt.codexEntryName
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L623-L626` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L412-L429) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L623-L626)

```diff
-     function ke(ee, Qe) {
-       return de(16, Qe, ((Qe, je) => {
-         Qe.fillStyle = ee, Qe.fillRect(.3 * je, 0, .4 * je, je)
-       }))
+     function Vt(tt) {
+       let {
+         entry: pt
+       } = tt;
+       return "codexUnidentified" === pt.codexEntryState ? (0, Dt.jsx)(lt, {
+         itemName: "Book"
+       }) : (0, Dt.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, Dt.jsx)(Xt, {
+           anomalyId: pt.codexEntryId,
+           caught: "codexContained" === pt.codexEntryState
+         }), (0, Dt.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L629-L632` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L432-L458) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L629-L632)

```diff
-     function Oe(ee, Qe, je) {
-       return de(14, je, ((je, le) => {
-         je.fillStyle = Qe, je.fillRect(0, 0, le, le), je.fillStyle = ee, je.fillRect(0, 0, le, .35 * le)
-       }))
+     function ct(tt) {
+       let {
+         entry: pt,
+         selected: ht,
+         onSelect: Lt
+       } = tt;
+       const Rt = "codexUnidentified" === pt.codexEntryState;
+       return (0, Dt.jsxs)(ut, {
+         icon: (0, Dt.jsx)(Vt, {
+           entry: pt
+         }),
+         name: Ht(pt),
+         selected: ht,
+         locked: Rt,
+         className: et()("CodexFolder", yt[pt.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L635-L645` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L461-L480) · [Before (L635-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L635-L645)

```diff
-     function Xe(ee, Qe) {
-       return de(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Qe, ((Qe, je) => {
-         const le = je / 2;
-         Qe.fillStyle = ee, Qe.beginPath();
-         for (let ee = 0; ee < 10; ee++) {
-           const je = ee % 2 === 0 ? le : .45 * le,
-             Me = -Math.PI / 2 + ee * Math.PI / 5;
-           Qe.lineTo(le + Math.cos(Me) * je, le + Math.sin(Me) * je)
-         }
-         Qe.closePath(), Qe.fill()
-       }))
+     function zt(tt) {
+       let {
+         count: pt
+       } = tt;
+       const ht = [];
+       for (let Lt = Math.min(pt, 25); Lt > 0; Lt -= 5) ht.push(Math.min(Lt, 5));
+       return (0, Dt.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: ht.map(((tt, pt) => (0, Dt.jsx)("span", {
+           className: et()("CodexTallyGroup", {
+             Gate: 5 === tt
+           }),
+           children: Array.from({
+             length: Math.min(tt, 4)
+           }, ((tt, pt) => (0, Dt.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L648-L652` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L483-L504) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L648-L652)

```diff
-     function xe(ee, Qe) {
-       return de(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Qe, ((Qe, je) => {
-         const le = Qe.createRadialGradient(je / 2, je / 2, 0, je / 2, je / 2, je / 2);
-         le.addColorStop(0, "rgba(255,255,255,1)"), le.addColorStop(.25, ee), le.addColorStop(1, "rgba(0,0,0,0)"), Qe.fillStyle = le, Qe.fillRect(0, 0, je, je)
-       }))
+     function Et(tt) {
+       let {
+         contained: pt,
+         total: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)("div", {
+         className: "CodexProgress",
+         children: [Lt(`${Mt}:codexProgress`, {
+           contained: String(pt),
+           total: String(ht)
+         }), (0, Dt.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, Dt.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L700-L701` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L508-L573) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L700-L701)

```diff
-       let [Qe, je] = ee;
-       return Qe + Math.random() * (je - Qe)
+       let {
+         entry: pt,
+         fileNumber: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = "codexContained" === pt.codexEntryState;
+       return (0, Dt.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, Dt.jsxs)("article", {
+           className: et()("CodexDossier", yt[pt.codexEntryState]),
+           children: [(0, Dt.jsx)("span", {
+             className: "CodexFileNumber",
+             children: Lt(`${Mt}:codexFileNumber`, {
+               number: String(ht).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L705` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L577-L608) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L705)

```diff
-       return ee[Math.floor(Math.random() * ee.length)]
+       let {
+         controller: pt
+       } = tt;
+       const ht = (0, kt.i)(nt, pt.getSnapshot()),
+         {
+           t: Lt
+         } = (0, mt.A)();
+       if (0 === ht.entries.length) return null;
+       const Rt = ht.entries.find((tt => tt.codexEntryId === ht.selectedId)),
+         At = ht.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
+         bt = ht.entries.map((tt => tt.codexEntryId)).sort().indexOf(Rt.codexEntryId) + 1;
+       return (0, Dt.jsxs)(jt, {
+         open: ht.open,
+         onDismiss: pt.dismiss,
+         title: Lt(`${Mt}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L707-L719` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L610-L624) · [Before (L707-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L707-L719)

```diff
-     class De {
-       constructor(ee, Qe) {
-         var je, le, Me;
-         this.canvas = ee, this.options = Qe, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Qe = Math.min(ee - this.lastAt, 50);
-           this.lastAt = ee, this.spawnLingering(Qe), this.step(Qe), this.draw();
-           const je = ee < this.embersUntil || ee < this.rainUntil;
-           this.frame = this.particles.length > 0 || je ? requestAnimationFrame(this.IK) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Qe.phone ? 1.5 : 2), this.sprites = (je = Qe.wrap, le = be[Qe.tier], Me = this.scale, {
-           burst: Ee[je](Me),
-           spark: xe(le, Me),
-           rain: [Xe("#ffc83d", Me, 16), ke("#ffc83d", Me), ke("#fff1b8", Me)]
-         }), this.resize()
+     var tp = ht(432),
+       pp = ht(37479);
+     class hp extends Ft.d {
+       constructor(tt, pt, ht, Lt, Rt, At) {
+         super(tt, pt, ht), this.requests = Lt, this.toRequest = Rt, this.predict = At, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = tt => {
+           this.selectedId = tt, this.emit()
+         }, this.act = (tt, pt) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(tt, pt), this.rollBack)) return;
+           const ht = this.predict(this.board, tt, pt);
+           null !== ht && (this.board = ht.board, this.notice = ht.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = Lt.subscribe((() => {
+           this.emit()
+         }))
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L721-L726` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L626-L633) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L721-L726)

```diff
-       resize() {
-         const {
-           clientWidth: ee,
-           clientHeight: Qe
-         } = this.canvas;
-         this.canvas.width = Math.round(ee * this.scale), this.canvas.height = Math.round(Qe * this.scale)
+       dm(tt) {
+         const pt = this.messageOpens(tt);
+         if (pt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
+         this.board = tt, this.confirmed = tt;
+         const ht = this.requests.settle();
+         if (pt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
+         const Lt = this.messageNotice(tt);
+         (null !== Lt || ht) && (this.notice = Lt), this.emit()
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L728-L729` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L635-L636) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L728-L729)

```diff
-       count(ee) {
-         return Math.round(this.options.phone ? ee / 2 : ee)
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L731-L750` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L638-L639) · [Before (L731-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L731-L750)

```diff
-       add(ee) {
-         this.particles.push({
-           motion: "fall",
-           Iy: 0,
-           Fy: 0,
-           gravity: 0,
-           drag: 0,
-           rotation: Math.random() * Math.PI * 2,
-           spin: 0,
-           flutterSpeed: 0,
-           fromX: ee.x,
-           fromY: ee.y,
-           toX: ee.x,
-           toY: ee.y,
-           floorY: 1 / 0,
-           additive: !1,
- ... (4 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L752-L767` → after: `L641-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L641-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L641-L664) · [Before (L752-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L752-L767)

```diff
-       charge(ee, Qe, je) {
-         for (let le = 0; le < this.count(18 + 8 * this.options.tier); le++) {
-           const le = Math.random() * Math.PI * 2,
-             Me = ue([120, 240]);
-           this.add({
-             sprite: this.sprites.spark,
-             motion: "converge",
-             x: ee,
-             y: Qe,
-             fromX: ee + Math.cos(le) * Me,
-             fromY: Qe + Math.sin(le) * Me,
-             size: ue([.5, 1]),
-             lifeMs: je * ue([.55, 1]),
-             additive: !0
-           })
-         }
+     }
+ 
+     function Lp(tt, pt) {
+       return tt.loadoutCoins >= pt.loadoutCostCoins && pt.loadoutCostParts.every((pt => function(tt, pt) {
+         return Rp(tt, pt).loadoutHeldPartAmount
+       }(tt, pt.loadoutPartCurrency) >= pt.loadoutPartAmount))
+     }
+ 
+     function Rp(tt, pt) {
+       return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === pt))
+     }
+ 
+     function Ap(tt, pt) {
+       return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === pt))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L769-L787` → after: `L666-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L666-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L666-L682) · [Before (L769-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L769-L787)

```diff
-       burst(ee, Qe, je, le) {
-         const Me = Ve[this.options.wrap];
-         for (let ae = 0; ae < this.count(je); ae++) {
-           const je = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
-             ae = ue(Me.speed);
-           this.add({
-             sprite: Ze(this.sprites.burst),
-             x: ee + 30 * (Math.random() - .5),
-             y: Qe,
-             Iy: Math.cos(je) * ae,
-             Fy: Math.sin(je) * ae,
-             gravity: Me.gravity,
-             drag: Me.drag,
-             spin: 14 * (Math.random() - .5),
-             flutterSpeed: Me.flutter ? ue([8, 16]) : 0,
-             size: ue([.7, 1.15]),
- ... (3 more removed lines; see GitHub link above)
+       const Lt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === ht));
+       return Lt ? function(tt, pt, ht) {
+         const Lt = pt.loadoutPerkOwned,
+           Rt = pt.loadoutPerkEquipped,
+           At = pt.loadoutPerkName,
+           bt = bp(tt);
+         if ("loadoutUnlock" === ht) {
+           if (Lt || !Lp(tt, pt.loadoutPerkCost)) return null;
+           const ht = {
+             ...pt,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !bt
+           };
+           return {
+             board: mp(Tp(tt, pt.loadoutPerkCost), ht),
+             notice: Op(bt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", At)
+ ... (1 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L789-L803` → after: `L684-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L684-L690) · [Before (L789-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L789-L803)

```diff
-         for (let ae = 0; ae < this.count(16 + 8 * this.options.tier); ae++) {
-           const je = Math.random() * Math.PI * 2,
-             le = ue([300, 900]);
-           this.add({
-             sprite: this.sprites.spark,
-             x: ee,
-             y: Qe,
-             Iy: Math.cos(je) * le,
-             Fy: Math.sin(je) * le,
-             gravity: 200,
-             drag: .05,
-             size: ue([.4, .9]),
-             lifeMs: ue([350, 700]),
-             additive: !0
-           })
+         if ("loadoutUpgrade" === ht || !Lt || "loadoutEquip" === ht === Rt || !Rt && bt) return null;
+         return {
+           board: mp(tt, {
+             ...pt,
+             loadoutPerkEquipped: !Rt
+           }),
+           notice: Op(Rt ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", At)
```

#### 42. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L806-L808` → after: `L715-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L715-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L715-L730) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L806-L808)

```diff
-       linger(ee, Qe, je) {
-         const le = performance.now();
-         this.embersX = ee, this.embersUntil = le + Qe, this.rainUntil = je ? le + Math.min(Qe, 1800) : 0, this.wake()
+     }
+ 
+     function ep(tt, pt, ht, Lt) {
+       const Rt = ht.loadoutOptionOwnedTier > 0,
+         At = ht.loadoutOptionName;
+       if ("loadoutEquip" === Lt && Rt) return {
+         board: kp(tt, pt, ht.loadoutOptionId, null),
+         notice: Op("loadoutNoticeEquipped", At)
+       };
+       const bt = ht.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== Lt || Rt || !Lp(tt, bt) ? null : {
+         board: kp(Tp(tt, bt), pt, ht.loadoutOptionId, {
+           ...ht,
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: Op("loadoutNoticeUnlocked", At)
```

#### 43. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L810-L842` → after: `L732-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L732-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L732-L742) · [Before (L810-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L810-L842)

```diff
-       spawnLingering(ee) {
-         const {
-           clientWidth: Qe,
-           clientHeight: je
-         } = this.canvas, le = performance.now(), Me = (le < this.embersUntil ? this.count(14) : 0) + (le < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += Me * ee / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, le < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: Ze(this.sprites.rain),
-           x: Math.random() * Qe,
-           y: -20,
-           Iy: 60 * (Math.random() - .5),
-           Fy: ue([160, 320]),
-           gravity: 500,
-           drag: .2,
-           spin: 8 * (Math.random() - .5),
-           flutterSpeed: ue([6, 12]),
-           size: ue([.6, 1]),
- ... (17 more removed lines; see GitHub link above)
+     }
+ 
+     function kp(tt, pt, ht, Lt) {
+       const Rt = {
+         ...pt,
+         loadoutSlotEquippedId: ht,
+         loadoutSlotOptions: pt.loadoutSlotOptions.map((tt => null !== Lt && tt.loadoutOptionId === Lt.loadoutOptionId ? Lt : tt))
+       };
+       return {
+         ...tt,
+         loadoutSlots: tt.loadoutSlots.map((tt => tt === pt ? Rt : tt))
```

#### 44. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L844-L845` → after: `L744-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L744-L749) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L844-L845)

```diff
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+     }
+ 
+     function mp(tt, pt) {
+       return {
+         ...tt,
+         loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === pt.loadoutPerkId ? pt : tt))
```

#### 45. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L847-L848` → after: `L751-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L751-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L751-L763) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L847-L848)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.IK), this.canvas.style.visibility = "visible")
+     }
+ 
+     function Tp(tt, pt) {
+       return {
+         ...tt,
+         loadoutCoins: tt.loadoutCoins - pt.loadoutCostCoins,
+         loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
+           const ht = pt.loadoutCostParts.find((pt => pt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
+           return ht ? {
+             ...tt,
+             loadoutHeldPartAmount: tt.loadoutHeldPartAmount - ht.loadoutPartAmount
+           } : tt
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L850-L864` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L765-L772) · [Before (L850-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L850-L864)

```diff
-       step(ee) {
-         const Qe = ee / 1e3;
-         let je = 0;
-         for (const le of this.particles)
-           if (le.ageMs += ee, !(le.ageMs >= le.lifeMs)) {
-             if ("converge" === le.motion) {
-               const ee = le.ageMs / le.lifeMs,
-                 Qe = ee * ee * ee;
-               le.x = le.fromX + (le.toX - le.fromX) * Qe, le.y = le.fromY + (le.toY - le.fromY) * Qe
-             } else {
-               const ee = Math.pow(1 - le.drag, Qe);
-               le.Iy *= ee, le.Fy = le.Fy * ee + le.gravity * Qe, le.x += le.Iy * Qe, le.y += le.Fy * Qe, le.y > le.floorY && le.Fy > 0 && (le.y = le.floorY, le.Fy *= -.35, le.Iy *= .6, le.floorY = 1 / 0)
-             }
-             le.rotation += le.spin * Qe, le.flutter += le.flutterSpeed * Qe, this.particles[je++] = le
-           } this.particles.length = je
+     }
+ 
+     function Op(tt, pt) {
+       return {
+         loadoutNoticeKey: tt,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: pt,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 47. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L866-L881` → after: `L774-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L774-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L774-L782) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L866-L881)

```diff
-       draw() {
-         const ee = this.context;
-         if (ee) {
-           ee.setTransform(1, 0, 0, 1, 0, 0), ee.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const Qe of this.particles) {
-             const je = Qe.ageMs / Qe.lifeMs,
-               le = "converge" === Qe.motion ? .35 + .65 * je : Math.min(1, 4 * (1 - je)),
-               Me = Qe.size,
-               ae = Math.cos(Qe.rotation) * Me,
-               Re = Math.sin(Qe.rotation) * Me,
-               ne = 0 === Qe.flutterSpeed ? 1 : Math.cos(Qe.flutter);
-             ee.globalAlpha = le, ee.globalCompositeOperation = Qe.additive ? "lighter" : "source-over", ee.setTransform(ae * ne, Re * ne, -Re, ae, Qe.x * this.scale, Qe.y * this.scale);
-             const {
-               image: Ye
-             } = Qe.sprite;
-             ee.drawImage(Ye, -Ye.width / 2, -Ye.height / 2)
+     }
+     const rp = "containmentLoadoutView";
+     class fp extends hp {
+       constructor(tt, pt, ht, Lt) {
+         super(tt, pt, ht, Lt, ((tt, pt) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: tt,
+             loadoutOptionId: pt
```

#### 48. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L883` → after: `L784-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L784-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L784-L804) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L883)

```diff
-           ee.globalAlpha = 1, ee.globalCompositeOperation = "source-over"
+         })), Up), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = tt => {
+           this.slot = tt, this.selectedId = Kp(this.board, tt), this.emit()
+         }
+       }
+       messageOpens(tt) {
+         return tt.loadoutMessageOpens
+       }
+       messageNotice(tt) {
+         return tt.loadoutNotice
+       }
+       openingSelection(tt) {
+         return Kp(tt, this.slot)
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+ ... (5 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L887-L892` → after: `L808-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L808-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L808-L935) · [Before (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L887-L892)

```diff
-     var eQ = je(3808),
-       QQ = je(1893),
-       jQ = je(1902),
-       lQ = je(2906);
-     var MQ = je(4476);
-     const aQ = 5e3;
+ 
+     function Kp(tt, pt) {
+       if ("loadoutPerks" === pt) {
+         var ht;
+         const pt = tt.loadoutPerks;
+         return (null !== (ht = pt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== ht ? ht : pt[0]).loadoutPerkId
+       }
+       return Ap(tt, pt).loadoutSlotEquippedId
+     }
+     const ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var qp = ht(41020),
+       op = ht(1490);
+     const Ip = {
+         loadoutPrimary: `${Mt}:loadoutSlotPrimary`,
+         loadoutSecondary: `${Mt}:loadoutSlotSecondary`,
+         loadoutOffensive: `${Mt}:loadoutSlotOffensive`,
+ ... (112 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L896` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L939-L942) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L896)

```diff
-         request: Qe
+         target: pt,
+         placement: ht,
+         onDismiss: Rt,
+         children: At
```

#### 51. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L900-L911` → after: `L946-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L946-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L946-L1012) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L900-L911)

```diff
-       } = (0, Re.F)(), {
-         userContext: Me
-       } = (0, Ne.c)(), {
-         gift: pe,
-         preview: Se
-       } = Qe, {
-         isTouchScreen: he
-       } = (0, ne.n)(["isTouchScreen"]), Ge = function(ee) {
-         var Qe;
-         const je = ye.h.find((Qe => Qe.id === ee));
-         return null !== (Qe = null === je || void 0 === je ? void 0 : je.id) && void 0 !== Qe ? Qe : "classic"
-       }(pe.wrap), Fe = (Le = pe.gems) >= Ie[3] ? 3 : Le >= Ie[2] ? 2 : 1;
+       } = (0, mt.A)(), Ut = (0, Lt.useRef)(pt);
+       return Ut.current = pt, (0, op.q)("popup", Ut, Rt), (0, Dt.jsxs)(qp.f, {
+         target: pt,
+         placement: ht,
+         className: "LoadoutWalkthroughStep",
+         spotlightMargin: 10,
+         children: [(0, Dt.jsxs)("div", {
+           className: "LoadoutWalkthroughHeader",
+           children: [(0, Dt.jsx)("img", {
+             className: "LoadoutWalkthroughPortrait",
+             src: ip,
+             alt: "",
+             draggable: !1
+           }), (0, Dt.jsx)("span", {
+             className: "LoadoutWalkthroughSpeaker",
+             children: bt(`${Mt}:operatorName`)
+ ... (51 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L913-L1023` → after: `L1014-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1014-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1014-L1022) · [Before (L913-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L913-L1023)

```diff
-       const Te = `${Ge}:t${Fe}`,
-         [Ue] = (0, le.useState)((() => function(ee, Qe) {
-           const [je] = ee.cosmeticPacks;
-           let le = null;
-           if ((0, eQ.g)(ee) ? le = "rank" : void 0 === je && ee.premiumCurrency > 0 && (le = "gems"), void 0 === je) return {
-             cosmetics: Qe,
-             badge: le
-           };
-           const Me = (0, QQ.f)(je),
-             ae = void 0 === Me ? void 0 : jQ.d[Me];
-           if (void 0 !== ae) return {
-             cosmetics: ae.cosmetics,
-             badge: le
-           };
-           const Re = {
-               ...Qe
- ... (95 more removed lines; see GitHub link above)
+       let {
+         option: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = ht.loadoutOptionTiers, At = null === (pt = Rt[0]) || void 0 === pt ? void 0 : pt.loadoutTierStats.map((tt => tt.loadoutStatKind));
+       if (!At || 0 === At.length) return null;
+       const bt = ht.loadoutOptionOwnedTier,
+         Ut = (tt, pt) => {
```

#### 53. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1025-L1034` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1024) · [Before (L1025-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1025-L1034)

```diff
-           Se || (0, Ye.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Te}:${Je}`
-           }), null === (ee = Ze.current) || void 0 === ee || ee.skip()
-         },
-         rQ = ke || Xe || Ee,
-         oQ = "arrive" === Je || "wait" === Je || "charge" === Je,
-         KQ = "charge" === Je || "reveal" === Je || "card" === Je || "wait" === Je && rQ,
-         iQ = {
-           "--gift-tier": be[Fe]
+           return null === (ht = Rt[tt]) || void 0 === ht ? void 0 : ht.loadoutTierStats.find((tt => tt.loadoutStatKind === pt))
```

#### 54. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1036-L1093` → after: `L1026-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1026-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1026-L1033) · [Before (L1036-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1036-L1093)

```diff
-       return (0, me.jsx)(oe.d, {
-         className: "GiftOpeningScreen",
-         close: "done" === Je ? nQ : KQ ? YQ : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "giftOpening",
-         closeOnPressBackground: !1,
-         children: (0, me.jsxs)("div", {
-           className: ae()("GiftOpening", `GiftOpeningTier${Fe}`, `GiftOpeningPhase_${Je}`, {
-             GiftOpeningDrawn: ke
-           }),
-           style: iQ,
-           ref: RQ.shake,
-           children: [(0, me.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, me.jsx)("div", {
- ... (42 more removed lines; see GitHub link above)
+       return (0, Dt.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, Dt.jsx)("thead", {
+           children: (0, Dt.jsxs)("tr", {
+             children: [(0, Dt.jsx)("th", {}), Rt.map(((tt, pt) => (0, Dt.jsx)("th", {
+               className: et()({
+                 Current: pt + 1 === bt,
+                 Next: pt === bt
```

#### 55. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1095-L1114` → after: `L1035-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1035-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1035-L1114) · [Before (L1095-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1095-L1114)

```diff
-               rootRef: RQ.box,
-               bodyRef: RQ.body,
-               lidRef: RQ.lid,
-               seamRef: RQ.seam
-             }), (0, me.jsx)("div", {
-               className: "GiftOpeningRing",
-               ref: RQ.ring
-             })]
-           }), (0, me.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: RQ.canvas
-           }), (0, me.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: RQ.flash
-           }), oQ && (0, me.jsxs)("div", {
-             className: "GiftOpeningTitle",
- ... (4 more removed lines; see GitHub link above)
+               children: Lt(`${Mt}:loadoutTier`, {
+                 tier: (0, tp.P)(pt + 1)
+               })
+             }, pt)))]
+           })
+         }), (0, Dt.jsx)("tbody", {
+           children: At.map((tt => {
+             const pt = sp[tt];
+             return (0, Dt.jsxs)("tr", {
+               children: [(0, Dt.jsxs)("th", {
+                 scope: "row",
+                 children: [Lt(`${Mt}:${tt}`), pt && (0, Dt.jsx)("span", {
+                   className: "LoadoutStatUnit",
+                   children: Lt(pt)
+                 })]
+               }), Rt.map(((pt, ht) => {
+ ... (64 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1119-L1129` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1117-L1121) · [Before (L1119-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1119-L1129)

```diff
-           }), "wait" === Je && rQ && (0, me.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: je("giftOpening:tapToOpen")
-           }), (0, me.jsx)(ge, {
-             gift: pe,
-             shown: "card" === Je || "done" === Je
-           }), "done" !== Je && (0, me.jsx)("button", {
-             type: "button",
-             className: "GiftOpeningTap",
-             "data-pad-default-focus": !0,
-             "aria-label": je("giftOpening:tapToOpen"),
+           }), null === kt && Gt > 1 && (0, Dt.jsx)("span", {
+             className: "BoardHint",
+             children: At(`${Mt}:loadoutMaxed`)
+           }), Ut > 0 && !et && (0, Dt.jsx)(rt.e, {
+             disabled: pt.pending,
```

#### 57. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1131-L1138` → after: `L1123-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1123-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1123-L1163) · [Before (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1131-L1138)

```diff
-               var ee;
-               ("wait" !== Je || rQ) && (null === (ee = Ze.current) || void 0 === ee || ee.tap())
-             }
-           }), KQ && (0, me.jsxs)(Ke.m, {
-             className: "GiftOpeningSkip",
-             onClick: YQ,
-             children: [je("giftOpening:skip"), " ", (0, me.jsx)(ie.e, {
-               name: "arrow-right"
+               ht.act("loadoutEquip", Ot)
+             },
+             children: At(`${Mt}:loadoutEquip`)
+           })]
+         })]
+       })
+     }
+ 
+     function gp(tt) {
+       let {
+         view: pt,
+         controller: ht,
+         perk: Lt
+       } = tt;
+       const {
+         t: Rt
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1140-L1145` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1165-L1168) · [Before (L1140-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1140-L1145)

```diff
-           }), "done" === Je && (0, me.jsx)(Be, {
-             gift: pe,
-             preview: Se,
-             analyticsValue: Te,
-             onReplay: () => {
-               de(He + 1)
+           }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.e, {
+             disabled: bt || pt.pending,
+             onClick: () => {
+               ht.act("loadoutEquip", Ut)
```

#### 59. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1147` → after: `L1170-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1170-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1170-L1179) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1147)

```diff
-             onClose: nQ
+             children: Rt(`${Mt}:loadoutEquip`)
+           }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && bt && (0, Dt.jsx)("span", {
+             className: "BoardHint",
+             children: Rt(`${Mt}:loadoutSocketsFullHint`)
+           }), Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.S, {
+             disabled: pt.pending,
+             onClick: () => {
+               ht.act("loadoutUnequip", Ut)
+             },
+             children: Rt(`${Mt}:loadoutUnequip`)
```

#### 60. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1149` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1181) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1149)

```diff
-         })
+         })]
```

#### 61. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1152-L1174` → after: `L1184-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1184-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1184-L1228) · [Before (L1152-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1152-L1174)

```diff
-   },
-   37185: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ae
-     });
-     const le = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Me = {
-         ...le,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Fp(tt) {
+       let {
+         icon: pt,
+         name: ht,
+         status: Lt,
+         locked: Rt,
+         equipped: At
+       } = tt;
+       const {
+         t: bt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)(Pt, {
+         icon: (0, Dt.jsx)(lt, {
+           itemName: pt
+         }),
+ ... (29 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1176-L1185` → after: `L1230-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1230-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1230-L1241) · [Before (L1176-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1176-L1185)

```diff
-   },
-   39995: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ae,
-       g: () => re,
-       j: () => Re,
-       k: () => ne
-     });
-     var le = je(735),
-       Me = je(2981);
+       const Rt = Ap(Lt, pt.slot),
+         At = Rt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === pt.selectedId));
+       return (0, Dt.jsx)("section", {
+         className: "BoardDetail",
+         children: At && (0, Dt.jsx)(Pp, {
+           view: pt,
+           controller: ht,
+           slot: Rt,
+           option: At
+         })
+       })
+     }
```

#### 63. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1188` → after: `L1244-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1244-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1244-L1291) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1188)

```diff
-       return ee === (0, Me.i)().Ix ? (0, Me.i)().TE : ee
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = pt.loadout, At = Bp();
+       return (0, Dt.jsxs)("nav", {
+         className: "LoadoutKit",
+         "aria-label": Lt(`${Mt}:loadoutKit`),
+         children: [Rt.loadoutSlots.map((tt => {
+           const Rt = tt.loadoutSlotOptions.find((pt => pt.loadoutOptionId === tt.loadoutSlotEquippedId));
+           return (0, Dt.jsxs)("button", {
+             ref: At("section", tt.loadoutSlotKind),
+             type: "button",
+             className: et()("LoadoutKitSlot", {
+ ... (32 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1191-L1193` → after: `L1294-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1294-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1294-L1346) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1191-L1193)

```diff
-     function Re(ee, Qe) {
-       const je = ae(Qe);
-       return String(je) === String(ee.TE) ? ee.TE : je
+     function Zp(tt) {
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = pt.loadout, At = Rt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)), bt = Bp();
+       return (0, Dt.jsxs)("button", {
+         ref: bt("section", "loadoutPerks"),
+         type: "button",
+         className: et()("LoadoutKitSlot", "LoadoutPerks", {
+           Selected: "loadoutPerks" === pt.slot
+         }),
+         onClick: () => {
+           ht.selectSlot("loadoutPerks")
+ ... (37 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1197` → after: `L1350-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1350-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1350-L1383) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1197)

```diff
-       return !(0, le.F)(ee) && ae(ee) === (0, Me.i)().TE
+       let {
+         icon: pt,
+         name: ht,
+         selected: Lt,
+         equipped: Rt,
+         locked: At,
+         ownedTier: bt,
+         tiers: Ut,
+         buttonRef: Gt,
+         onSelect: et
+       } = tt;
+       const {
+         t: kt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)(ut, {
+         icon: (0, Dt.jsx)(lt, {
+ ... (18 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1201-L1202` → after: `L1386-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1386-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1386-L1425) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1201-L1202)

```diff
-     function re() {
-       return (0, Me.i)().physics[Ye][1]
+     function Np(tt) {
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const Lt = pt.loadout,
+         Rt = Bp();
+       if ("loadoutPerks" === pt.slot) return (0, Dt.jsx)("div", {
+         className: "BoardTiles",
+         children: Lt.loadoutPerks.map((tt => (0, Dt.jsx)(yp, {
+           icon: tt.loadoutPerkIcon,
+           name: tt.loadoutPerkName,
+           selected: pt.selectedId === tt.loadoutPerkId,
+           equipped: tt.loadoutPerkEquipped,
+           locked: !tt.loadoutPerkOwned,
+           ownedTier: 0,
+ ... (24 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1204-L1251` → after: `L1427-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1427-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1427-L1512) · [Before (L1204-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1204-L1251)

```diff
-   },
-   39972: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ge
-     });
-     var le = je(39981),
-       Me = je(862),
-       ae = je(6908),
-       Re = je(39983),
-       ne = je(39989),
-       Ye = je(40057),
-       re = je(39995),
-       oe = je(458),
-       Ke = je.n(oe),
-       ie = je(2981),
-       Ae = je(40048),
- ... (32 more removed lines; see GitHub link above)
+ 
+     function wp(tt) {
+       let {
+         loadout: pt
+       } = tt;
+       return (0, Dt.jsx)(gt, {
+         coins: pt.loadoutCoins,
+         children: pt.loadoutHeldParts.filter((tt => tt.loadoutHeldPartAmount > 0)).map((tt => (0, Dt.jsx)(st, {
+           itemName: tt.loadoutHeldPartItem,
+           amount: tt.loadoutHeldPartAmount
+         }, tt.loadoutHeldPartCurrency)))
+       })
+     }
+ 
+     function xp(tt) {
+       let {
+ ... (70 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1253-L1314` → after: `L1514-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1514-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1514-L1523) · [Before (L1253-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1253-L1314)

```diff
-       play() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const Qe = this._howl.play(Re.b);
-         ee && this._howl.loop(!0, Qe);
-         let je = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Qe);
-         const le = {
-           stop: () => {
-             var ee;
-             return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Qe), le
-           },
-           fade: (ee, je, Me) => {
-             var ae;
-             return null === (ae = this.liveHowl()) || void 0 === ae || ae.fade(ee, je, Me, Qe), le
-           },
-           rate: ee => {
- ... (46 more removed lines; see GitHub link above)
+     }
+ 
+     function Vp(tt, pt) {
+       return {
+         ...tt,
+         locatorEntries: tt.locatorEntries.map((tt => {
+           const ht = tt.locatorEntryId === pt;
+           return tt.locatorEntryArmed === ht ? tt : {
+             ...tt,
+             locatorEntryArmed: ht
```

#### 69. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1316-L1317` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1525) · [Before (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1316-L1317)

```diff
-         };
-         return le
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1319-L1320` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1527-L1533) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1319-L1320)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+     }
+ 
+     function cp(tt, pt) {
+       return {
+         locatorNoticeKey: tt,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: pt
```

#### 71. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1322-L1323` → after: `L1535-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1535-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1535-L1545) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1322-L1323)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+     }
+     const zp = "containmentLocatorView";
+     class ap extends hp {
+       constructor(tt, pt, ht, Lt) {
+         super(tt, pt, ht, Lt, ((tt, pt) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: tt,
+             locatorAnomalyId: pt
+           }
+         })), Hp), this.snapshot = this.buildSnapshot()
```

#### 72. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1325-L1328` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1547-L1548) · [Before (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1325-L1328)

```diff
-       unloadOnceIdle() {
-         (0, Re.e)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       messageOpens(tt) {
+         return tt.locatorMessageOpens
```

#### 73. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1330-L1331` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1550-L1551) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1330-L1331)

```diff
-       setGlobalVolume(ee) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
+       messageNotice(tt) {
+         return tt.locatorNotice
```

#### 74. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1333-L1360` → after: `L1553-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1553-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1553-L1565) · [Before (L1333-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1333-L1360)

```diff
-       _setPannerAttr(ee) {
-         let {
-           id: Qe,
-           coneInnerAngle: je = 360,
-           coneOuterAngle: le = 360,
-           coneOuterGain: Me = 0,
-           distanceModel: ae = "inverse",
-           maxDistance: Re = 1e3,
-           panningModel: ne = "HRTF",
-           refDistance: Ye = Ae.l,
-           rolloffFactor: re = 1
-         } = ee;
-         const oe = this.liveHowl();
-         if (null === oe) return;
-         oe.pannerAttr({
-           coneOuterAngle: le
- ... (12 more removed lines; see GitHub link above)
+       openingSelection(tt) {
+         var pt;
+         const ht = tt.locatorEntries;
+         return (null !== (pt = ht.find((tt => tt.locatorEntryArmed))) && void 0 !== pt ? pt : ht[0]).locatorEntryId
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 75. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1363-L1368` → after: `L1568-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1568-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1568-L1803) · [Before (L1363-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1363-L1368)

```diff
-     const ge = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ne.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, we.i.subscribe("appManagerUpdated|soundVolume", (ee => {
-           const Qe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const je of Qe) je.setGlobalVolume(ee)
-         }))
+     const Ep = {
+         locatorContained: `${Mt}:locatorFlavourContained`,
+         locatorEncountered: `${Mt}:locatorFlavourEncountered`,
+         locatorUnseen: `${Mt}:locatorFlavourUnseen`
+       },
+       Sp = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${Mt}:locatorAttunedNormal`,
+         codexHardOnly: `${Mt}:locatorAttunedHard`
+       };
+ 
+     function Jp() {
+       return (0, Dt.jsx)(Dt.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((tt, pt) => (0, Dt.jsx)("span", {
+ ... (220 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1370-L1414` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1805-L1806) · [Before (L1370-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1370-L1414)

```diff
-       play(ee, Qe) {
-         var je;
-         let ae, Re = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (je = (0, ie.i)()) || void 0 === je ? void 0 : je.TE,
-           ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ae.h,
-           Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ae.l,
-           oe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var we;
-         (0, ie.i)() ? ae = !!Array.isArray(Re) || (0, re.c)(Re) !== (null === (we = (0, ie.i)()) || void 0 === we ? void 0 : we.TE): ae = !1;
-         const fe = (0, le.j)(ee),
-           Pe = this.loadSound(ae ? this.spatialSounds : this.stereoSounds, ee);
-         if (!ae) {
-           const ee = Pe.play(oe);
-           return ee.setRelativeVolume(Qe), ee
-         }
-         const me = (0, ie.i)(),
-           pe = Array.isArray(Re) ? Re : me.qL.nG(Re),
- ... (29 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 77. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1416-L1419` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1808-L1811) · [Before (L1416-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1416-L1419)

```diff
-       preload(ee) {
-         const Qe = (0, le.m)(ee) ? [ee] : (0, le.y)(ee);
-         if (0 === Qe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
-         for (const je of Qe) this.loadSound(this.stereoSounds, je)
+       send(tt, pt) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, pt(), this.notify()
+         }), Uh.b), this.sendMessageToServer(tt), this.notify(), !0)
```

#### 78. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1421-L1437` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1813-L1814) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1421-L1437)

```diff
-       preloadAtIdle(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe.e;
-         const je = ee.filter((ee => !this.idlePreloads.has(ee)));
-         for (const Me of je) this.idlePreloads.add(Me);
-         const le = this.idlePreloadGeneration;
-         (0, me.d)(je, {
-           ...Qe,
-           sj: () => le !== this.idlePreloadGeneration,
-           fetchFile: ee => {
-             this.idlePreloads.delete(ee);
-             try {
-               return this.preload(ee), Promise.resolve()
-             } catch (Qe) {
-               return Promise.reject(Qe)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 79. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1439-L1445` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1816-L1818) · [Before (L1439-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1439-L1445)

```diff
-       loadSound(ee, Qe) {
-         const je = ee[Qe];
-         if (je) return je;
-         const Me = this.makeSound(ee, Qe);
-         for (const Re of null !== (ae = (0, le.q)(Qe)) && void 0 !== ae ? ae : []) {
-           var ae;
-           ee[Re] || this.makeSound(ee, Re)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
```

#### 80. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1449-L1452` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1821-L1822) · [Before (L1449-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1449-L1452)

```diff
-       makeSound(ee, Qe) {
-         (0, pe.h)(Qe);
-         const je = new Fe(Qe);
-         return je.setGlobalVolume(fe.d.get("soundVolume")), ee[Qe] = je, je
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 81. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1454-L1455` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1824-L1825) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1454-L1455)

```diff
-       freeSoundsAfterGame() {
-         (0, ce.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       notify() {
+         for (const tt of this.listeners) tt()
```

#### 82. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1457-L1459` → after: `L1827-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1827-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/252.js#L1827-L1889) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/252.js#L1457-L1459)

```diff
-       freeSounds() {
-         for (const ee of [this.stereoSounds, this.spatialSounds])
-           for (const [Qe, je] of Object.entries(ee)) !Pe.d.has((0, le.j)(Qe)) && je.loaded() && (je.unloadOnceIdle(), delete ee[Qe])
+     }
+     var eh = ht(42803);
+     const kh = new Map([
+       ["npc_general", ip],
+       ["npc_tentacle_guy", eh]
+     ]);
+ 
+     function mh(tt) {
+       const pt = kh.get(tt);
+       if (void 0 === pt) return null;
+       const ht = document.createElement("img");
+       return ht.src = pt, ht.alt = "", ht.draggable = !1, ht.style.imageRendering = "pixelated", ht
+     }
+     const Th = function() {
+       let tt, pt = !1,
+         ht = null,
+ ... (47 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L4-L186) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   39960: (ee, Qe, je) => {
+   37483: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt,
+       e: () => At
+     });
+     var Lt = ht(64);
+     const Rt = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(tt) {
+         var pt;
+         return null !== (pt = this.inFlight.get(tt)) && void 0 !== pt ? pt : 0
+       }
+       setInFlight(tt, pt) {
+ ... (167 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L12` → after: `L190-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L190-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L190-L363) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L8-L12)

```diff
-     var le = je(69);
-     const Me = "newPlayerDeal",
-       ae = 36e5,
-       Re = [4, 12, 20, 20, 30];
-     const ne = 12 * ae;
+     const Lt = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var Rt = ht(64),
+       At = ht(26),
+       bt = ht(42929),
+       Ut = ht(3986),
+       Gt = ht(3981),
+       et = ht(43918),
+       kt = ht(4554);
+     const mt = "greenvilleBackpackView";
+     class Tt {
+       constructor(tt, pt) {
+         this.bm = tt, this.onCentredBurst = pt, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (158 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L15` → after: `L366-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L366-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L366-L387) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L15)

```diff
-       return ee - ne
+       let {
+         contents: pt,
+         capacity: ht
+       } = tt;
+       const Lt = [...pt].sort(((tt, pt) => {
+         let [ht] = tt, [Lt] = pt;
+         return ht.localeCompare(Lt)
+       }));
+       let Rt = 0;
+       return (0, Qt.jsx)("div", {
+         className: "GreenvilleBackpackWindow",
+         children: Lt.map((tt => {
+           let [pt, Lt] = tt;
+           const At = Math.min(1 - Rt, Lt / ht),
+             bt = (0, Qt.jsx)(lt, {
+               item: pt,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L18-L20` → after: `L390-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L390-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L390-L410) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L18-L20)

```diff
-     function re(ee, Qe, je) {
-       const le = Ye(je);
-       return Qe >= le && Qe < je && (null === ee.lastShownAt || ee.lastShownAt < le)
+     function jt(tt) {
+       let {
+         pile: pt
+       } = tt;
+       return (0, Qt.jsx)(Qt.Fragment, {
+         children: pt.map(((tt, pt) => {
+           const [ht, Lt, Rt] = Bt[pt];
+           return (0, Qt.jsx)("div", {
+             className: "GreenvilleBasketGood",
+             style: {
+               left: `${ht}%`,
+               top: `${Lt}%`,
+               rotate: `${Rt}deg`
+             },
+             children: (0, Qt.jsx)(Kt.e, {
+               itemName: tt,
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L24-L31` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L455-L464) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L24-L31)

```diff
-       const {
-         arrival: je,
-         now: le,
-         endsAt: Me,
-         playedOnDevice: ne
-       } = Qe;
-       return !(le >= Me || !ne) && (!(!re(ee, le, Me) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === je && le - ee.lastShownAt >= (Ye = ee.shownCount, Re[Math.min(Math.max(Ye, 1), Re.length) - 1] * ae));
-       var Ye
+       const ht = tt.getBoundingClientRect(),
+         Lt = pt.left + pt.width / 2 - (ht.left + ht.width / 2);
+       return tt.animate([{
+         transform: `translate(${Lt}px, ${pt.bottom-ht.bottom}px) scale(${pt.width/ht.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L33-L65` → after: `L466-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L466-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L466-L474) · [Before (L33-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L33-L65)

```diff
-     var Ke = je(439),
-       ie = je(1815),
-       Ae = je(20),
-       we = je(2474),
-       fe = je(4291),
-       Ne = je(4296),
-       Pe = je(2405),
-       me = je(1426),
-       pe = je(1336);
-     var ce = je(1638),
-       ve = je(42),
-       Se = je(1039),
-       he = je(4105),
-       Ge = je(1645),
-       Fe = je(4108),
-       ge = je(2839),
- ... (17 more removed lines; see GitHub link above)
+ 
+     function gt(tt) {
+       let {
+         view: pt,
+         bursting: ht,
+         leaving: Lt,
+         bagRef: At,
+         cornerBag: bt,
+         leftFrom: Ut
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L69-L80` → after: `L478-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L478-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L478-L563) · [Before (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L69-L80)

```diff
-       } = (0, Te.F)(), Re = (0, ze.Q)(), {
-         purchaseUnderWay: ne,
-         notice: Ye,
-         needsLogin: re,
-         buyPack: oe
-       } = (0, Ce.g)("popup", (() => {
-         je(!1)
-       })), Ke = null === Re;
-       (0, le.useEffect)((() => {
-         Ke && je(!1)
-       }), [Ke, je]);
-       const ie = null !== Re && void 0 !== Re ? Re : Qe;
+       } = (0, Wt.A)(), {
+         isTouchScreen: et
+       } = (0, st.l)(["isTouchScreen"]), mt = (0, Rt.useRef)(null), Tt = (0, Rt.useRef)(ht).current;
+       return (0, Rt.useLayoutEffect)((() => {
+         const tt = mt.current,
+           pt = Tt || (0, kt.c)() ? null : Pt(tt, bt.current.getBoundingClientRect());
+         return () => {
+           Ut.current = tt.getBoundingClientRect(), null === pt || void 0 === pt || pt.cancel()
+         }
+       }), [Tt, bt, Ut]), (0, Rt.useLayoutEffect)((() => {
+         if (!ht || (0, kt.c)()) return;
+         const tt = At.current.animate(ut, {
+           duration: 520,
+           easing: "ease-out"
+         });
+         return () => {
+ ... (70 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L82-L111` → after: `L565-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L565-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L565-L598) · [Before (L82-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L82-L111)

```diff
-         Me.current = performance.now()
-       }), [Me]);
-       const Ae = ee => {
-         (0, We.g)(Me.current, performance.now()) || ee()
-       };
-       return (0, ye.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, ye.jsx)("div", {
-           className: "NewPlayerDealPopupTitle",
-           children: ae("newPlayerDeal:title")
-         }), (0, ye.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: ae("newPlayerDeal:samePrice")
-         }), (0, ye.jsx)(Je.b, {
-           className: "NewPlayerDealClockBig",
-           endsAt: ie.endsAt,
- ... (14 more removed lines; see GitHub link above)
+         if (null !== pt && pt.token !== mt.current && (mt.current = pt.token, !Lt && !(0, kt.c)())) {
+           const tt = function(tt, pt) {
+             const ht = Math.max(1, Math.min(4, Math.floor(14 / tt.items.length))),
+               Lt = [];
+             for (const [At, bt] of tt.items) {
+               const tt = Math.min(bt, ht);
+               for (let pt = 0; pt < tt; pt++) Lt.push({
+                 item: At,
+                 gain: pt === tt - 1 ? bt : null
+               })
+             }
+             const Rt = {
+               x: pt.left + pt.width / 2,
+               y: pt.top + .55 * pt.height
+             };
+             return Lt.map(((tt, ht) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L114-L123` → after: `L626-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L626-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L626-L642) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L114-L123)

```diff
-         }), (0, ye.jsx)(qe.d, {
-           notice: Ye,
-           className: "SmallTextBold NewPlayerDealNotice"
-         }), (0, ye.jsx)(Ue.m, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             Ae((() => {
-               je(!0)
-             }))
+           bt((pt => pt.filter((pt => pt.id !== tt.id))))
+         }), []),
+         Ot = (0, Rt.useCallback)((tt => {
+           Gt((pt => pt.filter((pt => pt.id !== tt))))
+         }), []);
+       return (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
+         children: [At.map((tt => (0, Qt.jsx)(xt, {
+           flight: tt,
+           onLanded: Tt
+         }, tt.id))), Ut.map((tt => (0, Qt.jsxs)("div", {
+           className: "GreenvilleBackpackGain SmallTextBold",
+           style: {
+             left: tt.at.x,
+             top: tt.at.y
+           },
+           onAnimationEnd: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L125` → after: `L644-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L644-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L644-L930) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L125)

```diff
-           children: ae("newPlayerDeal:noThanks")
+           children: ["+", tt.count, (0, Qt.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, Qt.jsx)(Kt.e, {
+               itemName: tt.item,
+               amount: 0
+             })
+           })]
+         }, tt.id)))]
+       }), document.body)
+     }
+ 
+     function wt(tt, pt, ht) {
+       let {
+         x: Lt,
+         y: Rt
+       } = tt;
+ ... (271 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L132-L133` → after: `L937-L6942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L937-L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L937-L6942) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L132-L133)

```diff
-         arm: Qe,
-         children: je
+         shards: pt,
+         shardsPerItem: ht
+       } = tt;
+       return (0, Qt.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: ht
+         }, ((tt, ht) => (0, Qt.jsx)("span", {
+           className: rt()("GreenvilleBackpackShard", {
+             Filled: ht < pt
+           })
+         }, ht)))
+       })
+     }
+ 
+     function tp(tt) {
+ ... (5990 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L135-L137` → after: `L6944-L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6944-L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L6944-L6992) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L135-L137)

```diff
-       return (0, le.useEffect)((() => {
-         (0, ze.I)(!0)
-       }), []), (0, ze.U)(Qe, "popup"), je
+       const {
+         t: Lt
+       } = (0, Wt.A)();
+       return (0, Qt.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": ib,
+         children: [(0, Qt.jsx)("h2", {
+           id: ib,
+           className: "GreenvilleHousePickerTitle",
+           children: Lt("greenvilleGame:tutPickerTitle")
+         }), (0, Qt.jsx)("div", {
+           className: "GreenvilleHousePickerHouses",
+           children: pt.houses.map((tt => {
+             let {
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L140-L165` → after: `L6999-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6999-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L6999-L7016) · [Before (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L140-L165)

```diff
-     function se(ee) {
-       let Qe = null;
-       const je = {
-         current: 1 / 0
-       };
-       let le = () => {};
-       ce.NotificationProvider.showCustomPopup({
-         body: Me => (le = Me, (0, ye.jsx)(He, {
-           arm: ee.arm,
-           children: (0, ye.jsx)(Ie, {
-             shownView: ee,
-             close: ee => {
-               Qe ??= ee, Me()
-             },
-             shownAt: je
-           })
- ... (10 more removed lines; see GitHub link above)
+     function Mb(tt, pt, ht, Lt, At) {
+       const bt = At ? null : Lt,
+         {
+           isTouchScreen: Ut
+         } = (0, st.l)(["isTouchScreen"]),
+         Gt = (0, it.c)(),
+         et = (0, Rt.useRef)(1 / 0),
+         kt = pt => () => {
+           performance.now() >= et.current && !(0, Yb.q)() && null === tt.getView().picker && pt()
+         },
+         mt = !Ut && !Gt && (null !== ht || null !== bt),
+         Tt = (0, Db.e)("hudCard", mt ? {
+           yes: ht && kt(ht),
+           no: bt && kt(bt)
+         } : null);
+       return (0, Rt.useLayoutEffect)((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L173-L187` → after: `L7020-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7020-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7020-L7027) · [Before (L173-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L173-L187)

```diff
-       const Qe = Date.now() + Oe;
-       return new Promise((je => {
-         const le = () => {
-           ee() ? (0, Fe.f)() || ce.NotificationProvider.hasPopup() || (0, Ge.m)() || (0, ze.u)() || null !== Ae.d.get("openEverythingMenuName") ? Date.now() > Qe ? je(!1) : setTimeout(le, ke) : je(!0) : je(!1)
-         };
-         le()
-       }))
-     }
-     const xe = "newPlayerDealPointerDeferred_";
-     let Ee = !1,
-       Ve = null;
- 
-     function ue(ee, Qe) {
-       var je;
-       return (null === (je = Ve) || void 0 === je ? void 0 : je.accountId) === Qe && Ve.shownCount === ee.shownCount
+       let {
+         keyCode: pt
+       } = tt;
+       return (0, Qt.jsx)(dt.e, {
+         className: "GreenvilleTutorialCardKey",
+         keyCode: pt,
+         padHidesKey: !0
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L190-L220` → after: `L7038-L7043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7038-L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7038-L7043) · [Before (L190-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L190-L220)

```diff
-     function Ze(ee, Qe, je) {
-       return !!ue(Qe, je) && (Ve = null, (0, ze.A)(je), se(ee), !0)
-     }
-     async function De(ee, Qe, je, le) {
-       if (Ee) return !1;
-       let Me;
-       Ee = !0;
-       try {
-         Me = await async function(ee) {
-           const {
-             newPlayerDeal: Qe,
-             counted: je
-           } = await (0, pe.postJsonWithMetricsCookiesAndJsonResponse)(`${me.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: ee
-           }, {
-             retries: 1
- ... (15 more removed lines; see GitHub link above)
+     function Xb() {
+       const [tt, pt] = (0, Rt.useState)(null);
+       return (0, Rt.useLayoutEffect)((() => tt ? lb.claim(tt) : void 0), [tt]), (0, Qt.jsx)("div", {
+         ref: pt,
+         className: "GreenvilleTutorialCardSlot"
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L224-L255` → after: `L7046-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7046-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7046-L7061) · [Before (L224-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L224-L255)

```diff
-     function QQ(ee, Qe, je, Me, ae) {
-       var Re;
-       const {
-         gameState: ne
-       } = (0, Ae.n)(["gameState"]), ie = "landingPage" === ne, {
-         pointing: we
-       } = (0, he.g)(), fe = (0, le.useRef)(we);
-       fe.current = we;
-       const Ne = (0, le.useRef)(ee);
-       Ne.current = ee;
-       const me = (0, le.useRef)(Qe);
-       me.current = Qe;
-       const pe = (0, le.useRef)(je);
-       pe.current = je;
-       const [ce, Ge] = (0, le.useState)(null), Fe = (0, le.useRef)(0), ge = (0, le.useRef)(0), te = (0, le.useRef)(!1), Be = (0, le.useCallback)((ee => {
-         "open" === function(ee) {
- ... (16 more removed lines; see GitHub link above)
+     function sb(tt) {
+       let {
+         controller: pt
+       } = tt;
+       (0, qt.i)(kb, null);
+       const ht = (0, KL.m)(fL.q),
+         Lt = (0, ft.q)("topCentre"),
+         At = (0, iL.h)(lb),
+         bt = ht ? At : Lt,
+         [Ut] = (0, Rt.useState)((() => {
+           const tt = document.createElement("div");
+           return tt.style.display = "contents", tt
+         }));
+       (0, Rt.useLayoutEffect)((() => {
+         if (bt) return bt.append(Ut), () => {
+           Ut.remove()
```

#### 17. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L258-L392` → after: `L7064-L7075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7064-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7064-L7075) · [Before (L258-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L258-L392)

```diff
-       const ze = null !== (Re = null === ee || void 0 === ee ? void 0 : ee.endsAt) && void 0 !== Re ? Re : null;
-       (0, le.useEffect)((() => {
-         if (!ie || null === ze) return;
-         const ee = Ye(ze) - Date.now();
-         if (ee <= 0 || ee > Pe.c) return;
-         const Qe = setTimeout((() => {
-           Be(!1)
-         }), ee);
-         return () => {
-           clearTimeout(Qe)
-         }
-       }), [ie, ze, Be]);
-       const Le = null !== ee && null !== Me && null === ae;
-       (0, le.useEffect)((() => {
-         if (null === ce || !Le || ge.current >= ce.seq) return;
-         const ee = () => Fe.current === ce.seq && "landingPage" === Ae.d.get("gameState"),
- ... (119 more removed lines; see GitHub link above)
+       const Gt = pt.getView().card;
+       return bt && (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
+         children: ["step" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(db, {
+           card: Gt,
+           controller: pt,
+           wide: !ht
+         }), "jobs" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(Wb, {
+           card: Gt,
+           controller: pt,
+           wide: !ht
+         })]
+       }), Ut)
```

#### 18. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L415-L417` → after: `L7080-L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7080-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7080-L7082) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L415-L417)

```diff
-         endsAt: Qe,
-         className: je,
-         children: le
+         card: pt,
+         controller: ht,
+         wide: Lt
```

#### 19. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L419-L425` → after: `L7084-L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7084-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/253.js#L7084-L7130) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/253.js#L419-L425)

```diff
-       return (0, Ae.jsxs)("span", {
-         className: ae()("NewPlayerDealClock", je),
-         children: [(0, Ae.jsx)(re.e, {
-           name: "hourglass"
-         }), (0, Ae.jsx)(Ye.g, {
-           toTime: Qe
-         }), le]
+       const {
+         t: Rt
+       } = (0, Wt.A)(), {
+         isTouchScreen: At
+       } = (0, st.l)(["isTouchScreen"]), bt = Rt(`greenvilleGame:${pt.lineKey}${pt.byDevice&&At?"Touch":""}`, {
+         count: (0, pp.e)(pt.count),
+         goal: (0, pp.e)(pt.goal),
+         target: pt.target && Rt(pt.target.labelKey)
+       }), Ut = pt.goal > 0, Gt = pt.skippable ? () => {
+         ht.skip(pt.owner)
+       } : null, et = Pb(), kt = Mb(ht, fb(pt), "go" === pt.action ? ht.go : null, Gt, et.compact), mt = "go" === pt.action && (0, Qt.jsxs)(Yp.m, {
+         className: "GreenvilleTutorialCardGo",
+         touchPressOn: "pointerup",
+         onClick: ht.go,
+         children: [Rt("greenvilleGame:tutGo"), kt && (0, Qt.jsx)(Cb, {
+           keyCode: "KeyY"
+ ... (31 more added lines; see GitHub link above)
```
