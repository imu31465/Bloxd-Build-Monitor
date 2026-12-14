# Changed — Bundle Modifications Report (Part 049 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `49 / 119` (**305** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L18-L50` → after: `L28-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L28-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/255.js#L28-L39) · [Before (L18-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/255.js#L18-L50)

```diff
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
-     const vx = new class {
-       constructor() {
-         this.host = rx
-       }
-       setHost(xx) {
-         this.host = null !== xx && void 0 !== xx ? xx : rx
-       }
-       supports(xx) {
-         return this.host.tools.has(xx)
- ... (17 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [255, 256];
+ export const ids = [256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L6)

```diff
-   37331: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Kx
+   37107: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       harnessPackFiles: () => xT,
+       harnessPresetPack: () => YT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L15) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L15)

```diff
-     const Kx = new Set(["chunkBorders"])
-   },
-   37328: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       coreDevTools: () => rx,
-       devTools: () => vx
-     });
-     var Kx = Hx(1520);
+     const dT = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function yT(TT) {
+       return [{
+         path: "pack.wgsl",
+         source: (await TT).default
+       }]
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L17-L28` → after: `L17-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L17-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/256.js#L17-L50) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/256.js#L17-L28)

```diff
-       tools: Hx(37331).e,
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
+       water: () => yT(Promise.resolve().then((function() {
+         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw TT.code = "MODULE_NOT_FOUND", TT
+       }))),
+       sway: () => yT(Promise.resolve().then((function() {
+         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw TT.code = "MODULE_NOT_FOUND", TT
+       }))),
+       crack: () => yT(Promise.resolve().then((function() {
+         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw TT.code = "MODULE_NOT_FOUND", TT
+       }))),
+       vivid: () => yT(Promise.resolve().then((function() {
+         var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw TT.code = "MODULE_NOT_FOUND", TT
+       }))),
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L31-L56` → after: `L53-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L53-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/256.js#L53-L68) · [Before (L31-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/256.js#L31-L56)

```diff
-     const vx = new class {
-       constructor() {
-         this.host = rx
-       }
-       setHost(xx) {
-         this.host = null !== xx && void 0 !== xx ? xx : rx
-       }
-       supports(xx) {
-         return this.host.tools.has(xx)
-       }
-       downloadScene(xx, Ex) {
-         return this.host.downloadScene(xx, Ex)
-       }
-       setAmbientLightIntensity(xx) {
-         return this.host.setAmbientLightIntensity(xx)
-       }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function xT(TT) {
+       return "swizzle" === TT ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: dT
+       }]) : rT[TT]()
+     }
+     async function YT() {
+       const [{
+         checkShaderPackPreset: TT
+       }, {
+         loadShaderPackPreset: wT,
+         toStoredPreset: dT
+       }] = await Promise.all([NT.e(257).then((() => NT(37113))), NT.e(174).then((() => NT(9064)))]);
+       return TT(new URLSearchParams(location.search)), dT(await wT("low"), null, "low")
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   40274: (xx, Ex, Hx) => {
+   37113: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => Wx,
-       isOnboardingShort: () => ix,
-       showOnboardingPopup: () => zx
+       RENDERER_STORAGE_KEY: () => GT,
+       checkShaderPackPreset: () => BT,
+       parseHarnessParams: () => VT,
+       parseShaderPack: () => RT,
+       sceneWithWorldParams: () => DT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L10-L32` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L12-L24) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L10-L32)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1391),
-       ox = Hx(1499),
-       fx = Hx(1662),
-       cx = Hx(2706),
-       Tx = Hx(1772),
-       px = Hx(1505),
-       hx = Hx(1124),
-       Px = Hx(6189),
-       Zx = Hx(1891),
-       jx = Hx(468),
-       Yx = Hx(1884),
-       Sx = Hx(3058),
-       dx = Hx(1331),
- ... (7 more removed lines; see GitHub link above)
+     const dT = 72e4,
+       yT = {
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
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L35-L84` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L27-L33) · [Before (L35-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L35-L84)

```diff
-       let {
-         open: Ex,
-         onToggle: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, Bx.J)();
-       return (0, Ax.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": Ex,
-         "aria-controls": Ex ? bx : void 0,
-         onClick: () => {
-           Ex || (0, Px.m)("more"), Hx()
-         },
-         children: [Kx("homePage:onboardingMoreOptions"), (0, Ax.jsx)(tx.c, {
- ... (34 more removed lines; see GitHub link above)
+       if (null === TT) return null;
+       const wT = TT.trim().toLowerCase();
+       if (Object.hasOwn(yT, wT)) return yT[wT];
+       const NT = Number(wT);
+       if ("" === wT || !Number.isFinite(NT)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(yT).join(", ")}, got "${TT}"`);
+       const rT = dT / 1e3;
+       return (NT % rT + rT) % rT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L88-L130` → after: `L37-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L37-L49) · [Before (L88-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L88-L130)

```diff
-       let {
-         label: Ex,
-         colours: Hx,
-         picked: Kx,
-         onPick: rx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Bx.J)();
-       return (0, Ax.jsxs)("div", {
-         className: "OnboardingColours",
-         children: [(0, Ax.jsx)("div", {
-           className: "OnboardingColoursLabel",
-           children: Ex
-         }), (0, Ax.jsx)("div", {
-           className: "OnboardingSwatches",
- ... (27 more removed lines; see GitHub link above)
+       const wT = TT.get("skyTimePerFrame");
+       if (null === wT) return null;
+       const NT = Number(wT);
+       if ("" === wT || !Number.isFinite(NT) || NT <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${wT}"`);
+       if (!TT.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (TT.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return NT
+     }
+     var YT = NT(5370);
+     const GT = "bloxdRenderer";
+ 
+     function oT(TT) {
+       return "babylon" !== TT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L134-L480` → after: `L53-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L53-L70) · [Before (L134-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L134-L480)

```diff
-       let {
-         moreOptions: Ex,
-         onToggleMoreOptions: Hx,
-         moreOptionsBelowPresets: rx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Bx.J)(), {
-         userContext: fx,
-         isUserContextUpdating: cx
-       } = (0, Rx.c)(), [, Tx] = (0, Kx.useReducer)((xx => xx + 1), 0), px = (0, Kx.useRef)({}), hx = (0, Kx.useRef)(null), Zx = (0, Kx.useRef)({}), Yx = (0, ax.b)(), Sx = {
-         ...fx.getPlayerCosmetics(),
-         ...hx.current
-       }, tx = (0, Kx.useRef)(null);
-       (0, Kx.useEffect)((() => {
-         var xx;
- ... (331 more removed lines; see GitHub link above)
+       var wT, NT, dT, yT, YT, VT;
+       const BT = new URLSearchParams(TT);
+       if (BT.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const FT = BT.get("renderer"),
+         ST = null !== FT && void 0 !== FT ? FT : "babylon";
+       if ("babylon" !== ST && "lite" !== ST) throw new Error(`Unknown renderer "${ST}" - use babylon or lite`);
+       const AT = null !== (wT = BT.get("backend")) && void 0 !== wT ? wT : oT(ST) ? "webgpu" : "webgl";
+       if ("webgl" !== AT && "webgpu" !== AT) throw new Error(`Unknown backend "${AT}" - use webgl or webgpu`);
+       if (oT(ST) && "webgpu" !== AT) throw new Error(`renderer=${ST} is WebGPU only: drop backend=${AT} or use backend=webgpu`);
+       if ("babylon" === ST && "webgl" !== AT) throw new Error(`Babylon draws only on WebGL: drop backend=${AT}, or use renderer=lite for WebGPU`);
+       const DT = {};
+       for (const [rT, xT] of BT)
+         if (rT.startsWith("ls.")) {
+           if (rT.slice(3) === GT) throw new Error(`ls.${GT} is not allowed: use renderer=babylon|lite`);
+           try {
+             DT[rT.slice(3)] = JSON.parse(xT)
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L482-L485` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L72-L92) · [Before (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L482-L485)

```diff
-         },
-         busy: Yx,
-         ready: null !== nx,
-         hadFocus: Zx
+         } return {
+         AN: null !== (NT = BT.get("AN")) && void 0 !== NT ? NT : "smoke",
+         backend: AT,
+         renderer: ST,
+         width: MT(BT.get("w")),
+         height: MT(BT.get("h")),
+         sZ: kT(BT.get("aa")),
+         freeRun: null !== (dT = kT(BT.get("freeRun"))) && void 0 !== dT && dT,
+         rigOverlay: null !== (yT = kT(BT.get("rigOverlay"))) && void 0 !== yT && yT,
+         meshWorkers: null !== (YT = MT(BT.get("meshWorkers"))) && void 0 !== YT ? YT : 1,
+         worldSeed: BT.get("worldSeed"),
+         worldCenter: uT(BT.get("worldCenter")),
+         worldDistance: fT(BT.get("worldDistance")),
+         storageOverrides: DT,
+         zm: RT(BT),
+         packSeconds: mT(BT, "packSeconds", ST),
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L490` → after: `L97-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L97-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L97-L115) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L490)

```diff
-       return xx < 500
+       if (null === TT) return null;
+       const wT = Number(TT);
+       if ("" === TT || !Number.isFinite(wT) || wT <= 0 || wT > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${TT}"`);
+       return wT
+     }
+ 
+     function mT(TT, wT, NT) {
+       const dT = TT.get(wT);
+       if (null === dT) return null;
+       if ("lite" !== NT) throw new Error(`${wT}= needs renderer=lite: shader packs run on Lite only`);
+       const yT = Number(dT);
+       if ("" === dT || !Number.isFinite(yT) || yT < 0) throw new Error(`Expected ${wT}= in seconds, 0 or more, got "${dT}"`);
+       return yT
+     }
+ 
+     function WT(TT, wT) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L494-L523` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L119-L122) · [Before (L494-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L494-L523)

```diff
-       return xx < 320
-     }
- 
-     function zx() {
-       const xx = {
-           finished: !1,
-           signIn: !1
-         },
-         Ex = {
-           press: null
-         };
-       return fx.NotificationProvider.showCustomPopup({
-         body: Hx => (0, Ax.jsx)(Nx, {
-           onFinish: Ex => {
-             xx.finished || ((0, Px.i)(), Ex && (0, Px.x)(), xx.finished = !0, xx.signIn = Ex, Hx())
-           },
- ... (14 more removed lines; see GitHub link above)
+       if (!TT.has("shaderPackPreset")) return;
+       if (null === (0, YT.f)(TT)) throw new Error(`Unknown shaderPackPreset "${TT.get("shaderPackPreset")}" - use ${YT.c.join(", ")}`);
+       const wT = FT(TT);
+       if (TT.has("shaderPackUrl") || void 0 !== wT) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === wT ? "shaderPackUrl=" : `variants=${wT.trim()}`))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L527-L704` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L126-L127) · [Before (L527-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L527-L704)

```diff
-       let {
-         onFinish: Ex,
-         doneRef: Hx
-       } = xx;
-       const {
-         t: rx
-       } = (0, Bx.J)(), [fx, cx] = (0, Kx.useState)(!1), Zx = (0, Kx.useRef)(!1), jx = Ox((() => {
-         Ex(Zx.current)
-       })), Yx = xx => {
-         Zx.current = xx, cx(xx), jx.submit()
-       };
-       (0, Kx.useEffect)((() => {
-         !jx.busy && fx && cx(!1)
-       }), [jx.busy, fx]);
-       const Sx = jx.busy ? fx ? "signIn" : "done" : null,
-         dx = xx => ({
- ... (162 more removed lines; see GitHub link above)
+       var wT;
+       return (null !== (wT = TT.get("variants")) && void 0 !== wT ? wT : "").split(",").find((TT => TT.trim().startsWith("liteShaderPack")))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L708` → after: `L131-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L131-L147) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L708)

```diff
-       return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
+       var wT;
+       const NT = TT.get("shaderPackUrl"),
+         dT = null !== (wT = TT.get("shaderPackMode")) && void 0 !== wT ? wT : "strict";
+       if (null === NT) {
+         if (TT.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== TT.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(TT) {
+           return "strict" === TT || "allow" === TT
+         }(dT)) throw new Error(`Unknown shaderPackMode "${dT}" - use strict or allow`);
+       const yT = FT(TT);
+       if (void 0 !== yT) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${yT.trim()}`);
+       return {
+         url: NT,
+         mode: dT
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L711-L717` → after: `L152-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L152-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L152-L169) · [Before (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L711-L717)

```diff
-     function px(xx, Ex, Hx) {
-       return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
-         retries: 3
-       }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
-         outcome: "failed",
-         failure: Tx(xx)
-       })))
+     function DT(TT, wT) {
+       var NT, dT, yT, rT;
+       const xT = wT.worldDistance;
+       if (null !== xT) {
+         if ("worldgen" !== TT.rm.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${TT.name}'s world is ${TT.rm.type}`);
+         const [wT, NT] = xT, [dT, yT] = ST, [rT, YT] = AT;
+         if (wT < dT || wT > yT || NT < rT || NT > YT) throw new Error(`worldDistance=${wT},${NT} is outside the client's clamp (horizontal ${dT}-${yT}, vertical ${rT}-${YT})`)
+       }
+       return "worldgen" !== TT.rm.type || null === wT.worldSeed && null === wT.worldCenter && null === xT ? TT : {
+         ...TT,
+         rm: {
+           ...TT.rm,
+           seed: null !== (NT = wT.worldSeed) && void 0 !== NT ? NT : TT.rm.seed,
+           center: null !== (dT = wT.worldCenter) && void 0 !== dT ? dT : TT.rm.center,
+           horizontalDistance: null !== (yT = null === xT || void 0 === xT ? void 0 : xT[0]) && void 0 !== yT ? yT : TT.rm.horizontalDistance,
+           verticalDistance: null !== (rT = null === xT || void 0 === xT ? void 0 : xT[1]) && void 0 !== rT ? rT : TT.rm.verticalDistance
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L721` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L173-L176) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L721)

```diff
-       return "outcome" in xx && "failed" === xx.outcome
+       if (null === TT) return null;
+       const wT = Number(TT);
+       if (!Number.isInteger(wT) || wT <= 0) throw new Error(`Expected a positive integer, got "${TT}"`);
+       return wT
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L725-L746` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L180-L183) · [Before (L725-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L725-L746)

```diff
-       return console.error("Error when trying to get with new name from DB", xx), {
-         outcome: "refused",
-         message: xx
-       }
-     }
-     async function Zx(xx) {
-       const Ex = await px(xx, "/index/name/random", {});
-       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
-         outcome: "changed",
-         name: Ex.name
-       })
-     }
-     async function jx(xx, Ex) {
-       const Hx = await px(xx, "/index/name/update", {
-         name: Ex
-       });
- ... (6 more removed lines; see GitHub link above)
+       if (null === TT) return null;
+       const wT = TT.split(",").map(Number);
+       if (3 !== wT.length || wT.some((TT => !Number.isFinite(TT)))) throw new Error(`Expected x,y,z, got "${TT}"`);
+       return [wT[0], wT[1], wT[2]]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L749-L753` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L186-L190) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L749-L753)

```diff
-     function Yx(xx, Ex) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
-         vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
-       return `${xx.slice(0,rx.g-Ex)}${vx}`
+     function fT(TT) {
+       if (null === TT) return null;
+       const wT = TT.split(",").map(Number);
+       if (2 !== wT.length || wT.some((TT => !Number.isInteger(TT) || TT <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${TT}"`);
+       return [wT[0], wT[1]]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L755-L766` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/257.js#L192-L194) · [Before (L755-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/257.js#L755-L766)

```diff
-     const Sx = [1, 2, 3, 4];
-     async function dx(xx, Ex) {
-       const Hx = await jx(xx, Ex);
-       if ("taken" !== Hx.outcome) return Hx;
-       for (const Kx of Sx) {
-         const Hx = Yx(Ex, Kx),
-           rx = await jx(xx, Hx);
-         if ("taken" !== rx.outcome) return rx
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function kT(TT) {
+       return null === TT || "" === TT ? null : "0" !== TT && "false" !== TT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258];
+ export const ids = [258, 259];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L7) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L16)

```diff
-   37380: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => EE,
-       d: () => tE,
-       h: () => lE,
-       l: () => IE,
-       m: () => UE,
-       n: () => dE,
-       o: () => aE,
-       q: () => RE,
-       s: () => bE,
-       v: () => yE,
-       w: () => AE
+   37125: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       reportJsMainStall: () => YT,
+       resetJsMainStallReport: () => GT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L18-L54` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L9-L12) · [Before (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L54)

```diff
-     var Kx = Hx(911),
-       rx = Hx(25),
-       vx = Hx(113),
-       Bx = Hx(1987),
-       ox = Hx(6368),
-       fx = Hx(5400),
-       cx = Hx(5408),
-       Tx = Hx(5526),
-       px = Hx(5517),
-       hx = Hx(42);
-     const {
-       windows: Px,
-       target: Zx,
-       stepDown: jx,
-       stepUp: Yx,
-       noGain: Sx,
- ... (21 more removed lines; see GitHub link above)
+     var dT = NT(37134),
+       yT = NT(2279),
+       rT = NT(37137);
+     let xT = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L56-L342` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L14-L15) · [Before (L56-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L56-L342)

```diff
-     function bx(xx, Ex, Hx) {
-       const {
-         fast: Kx,
-         masked: rx,
-         longFrame: vx,
-         paced: Bx
-       } = xx;
-       return !vx && (Kx && !Bx || Ex) ? rx && !Hx ? "hold" : "rise" : rx ? xx.dropping ? "break" : "hold" : (vx ? Kx || Ex : Kx && !Hx) ? "hold" : "break"
-     }
-     const Qx = Px.windowMs,
-       nx = Px.settleMs,
-       wx = Px.graceMs,
-       Dx = Px.minIntervals,
-       Fx = 1e3 * Dx / Qx,
-       Xx = Math.floor(1e4 / Qx),
-       qx = Sx.backoffMs,
- ... (271 more removed lines; see GitHub link above)
+     function YT(TT, wT, NT, YT) {
+       xT || (xT = !0, (0, yT.reportClientError)("wasm_load", (0, rT.d)(TT, wT, NT, YT, (0, rT.g)()), "JS-mainStall", !0, dT.CAPPED_COUNTS_VISIT_CAP))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L346-L351` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L19) · [Before (L346-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L346-L351)

```diff
-       const xx = mx(),
-         Ex = (0, fx.o)(xx);
-       return (0, px.d)() ? function(xx, Ex) {
-         const Hx = cE(xx, Ex) + 1;
-         return xx.slice(Hx < xx.length ? Hx : 0)
-       }(Ex, xx) : null === (0, px.i)() ? Ex : Ex.slice(cE(Ex, xx))
+       xT = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L353-L534` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L21-L28) · [Before (L353-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L353-L534)

```diff
-     let Ox = null;
- 
-     function Wx() {
-       if (null === Ox) {
-         const xx = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: Ex,
-             weakKeepShare: Hx
-           } = cx.c.probe;
-         if (null === xx) Ox = {
-           share: (0, Tx.i)() ? Hx : 0,
-           byUrl: !1
-         };
-         else {
-           const Kx = Number(xx),
-             rx = 1 === Kx ? (0, lx.f)() ? Hx : Ex : Kx > .5 && Kx < 1 ? Kx : 0;
- ... (166 more removed lines; see GitHub link above)
+   },
+   37137: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => xT,
+       g: () => rT
+     });
+     var dT = NT(918),
+       yT = NT(37141);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L538-L607` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L32) · [Before (L538-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L538-L607)

```diff
-       const Ex = null !== (xx = Nx()) && void 0 !== xx ? xx : {
-           gpu: ZE
-         },
-         Hx = Lx();
-       QE = mx();
-       const Kx = fE();
-       nE = Hx[0] === (0, fx.o)(QE)[0] && null === (0, px.i)(), hE = new Vx({
-           changed: YE,
-           Ap: () => {
-             FE({
-               heldN: void 0
-             })
-           },
-           held: xx => {
-             var Ex;
-             const Hx = Lx()[xx],
- ... (54 more removed lines; see GitHub link above)
+       return null !== (TT = (0, dT.u)()) && void 0 !== TT ? TT : "unknown"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L610-L611` → after: `L35-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L35-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L35-L58) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L610-L611)

```diff
-     function DE() {
-       null !== hE && mx() !== QE && (BE = null, wE())
+     function xT(TT, wT, NT, dT, rT) {
+       const xT = null === wT ? "untimed" : `${Math.round(wT)} ms`;
+       return `frames stalled, ${NT}, gpu ${(0,yT.c)(rT)}, blocking ${xT}, drawn ${Math.round(TT)} ms apart, timers ${dT.timers}, timer gap ${Math.round(dT.longestGapMs)} ms`
+     }
+   },
+   37134: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       CAPPED_COUNTS_VISIT_CAP: () => rT,
+       reportCappedWasmFailure: () => GT,
+       reportUncappedWasmFailure: () => YT,
+       reportWasmCrash: () => yT,
+       reportWasmFailure: () => xT
+     });
+     var dT = NT(2279);
+ 
+     function yT(TT) {
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L614-L618` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L61-L63) · [Before (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L614-L618)

```diff
-     function FE(xx) {
-       hx.j.setItem(zx(), {
-         ...Nx(),
-         ...xx,
-         gpu: ZE
+     function YT(TT, wT, NT, yT) {
+       (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
+         context: yT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L626-L650` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L67-L70) · [Before (L626-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L626-L650)

```diff
-     function IE() {
-       XE++
-     }
- 
-     function lE(xx, Ex, Hx) {
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       DE(), null !== hE && (xx - gE >= 1e3 && (VE = XE - qE > cx.c.sceneChange.meshesPerSecond, qE = XE, gE = xx), Ux.c.isHeld() || yx.e.isHeld() ? hE.paused(xx) : hE.frame(xx, Ex, Hx && !document.hidden && rE(), VE || Kx > 0 || (0, Bx.r)()))
-     }
- 
-     function yE() {
-       if (!PE) {
-         PE = !0, null !== hE && (hE = null, nE && FE({
-           noGain: void 0
-         }));
-         try {
-           YE()
- ... (9 more removed lines; see GitHub link above)
+     function GT(TT, wT, NT, yT) {
+       (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
+         context: yT
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L653` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L73-L76) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L653)

```diff
-   37388: (xx, Ex, Hx) => {
+   37141: (TT, wT, NT) => {
+     function dT(TT) {
+       return String(TT).replace(/\d/g, (TT => String.fromCharCode(97 + Number(TT))))
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L655-L683` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/258.js#L78-L79) · [Before (L655-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/258.js#L655-L683)

```diff
-       d: () => vx
-     });
-     var Kx = Hx(113),
-       rx = Hx(792);
- 
-     function vx(xx, Ex, Hx) {
-       if ("webgpu" === xx) return Hx ? ((0, Kx.seedGpuVendor)(Hx), {
-         vendor: Hx,
-         renderer: ""
-       }) : null;
-       try {
-         const Hx = function(xx, Ex) {
-           if ("transferControlToOffscreen" in Ex) return "webgl" === xx ? Ex.getContext("webgl2") : Ex.getContext("webgl");
-           return Ex.getContext("webgl2")
-         }(xx, Ex);
-         "webgl" === xx && Hx && (0, rx.x)(Hx);
- ... (13 more removed lines; see GitHub link above)
+       c: () => dT
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L6)

```diff
-   37471: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => vx
+   37134: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       CAPPED_COUNTS_VISIT_CAP: () => rT,
+       reportCappedWasmFailure: () => GT,
+       reportUncappedWasmFailure: () => YT,
+       reportWasmCrash: () => yT,
+       reportWasmFailure: () => xT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L9` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L9)

```diff
-     var Kx = Hx(6418),
-       rx = Hx(6404);
+     var dT = NT(2279);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L20` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L15) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L12-L20)

```diff
-       let {
-         children: Ex,
-         showing: Hx,
-         globallyUniqueKey: vx,
-         alwaysMountChildren: Bx = !1,
-         doGameplayStartStopOnShow: ox = !0,
-         keepsMovement: fx = !1
-       } = xx;
-       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+       (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L22-L47` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L17) · [Before (L22-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L22-L47)

```diff
-   },
-   37679: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       B: () => bx,
-       c: () => dx,
-       f: () => Sx,
-       g: () => jx,
-       h: () => Yx,
-       j: () => fx,
-       m: () => cx,
-       o: () => Tx,
-       q: () => px,
-       t: () => Gx,
-       u: () => ux,
-       v: () => ax,
-       z: () => hx
- ... (10 more removed lines; see GitHub link above)
+     const rT = dT.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L49-L80` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L19-L22) · [Before (L49-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L49-L80)

```diff
-     function hx(xx) {
-       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
-       return (0, Kx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const Ex = document.querySelector(`.${cx}`),
-           Hx = document.querySelector(`.${Tx}`),
-           Kx = () => {
-             const Kx = xx.getBoundingClientRect(),
-               rx = Ex ? Ex.getBoundingClientRect().right : 0,
-               Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
-               ox = Kx.left < rx + fx,
-               cx = Kx.right > Bx - fx;
-             vx(ox || cx)
-           };
-         Kx();
-         const rx = new ResizeObserver(Kx);
- ... (16 more removed lines; see GitHub link above)
+     function xT(TT, wT, NT, yT) {
+       (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
+         context: yT
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L83-L84` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L25-L28) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L83-L84)

```diff
-     function ux(xx, Ex) {
-       return Rx(xx).some((xx => tx(xx, Ex)))
+     function YT(TT, wT, NT, yT) {
+       (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
+         context: yT
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L87-L195` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/259.js#L31-L33) · [Before (L87-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/259.js#L87-L195)

```diff
-     function ax(xx, Ex) {
-       return Rx(xx).some((xx => {
-         var Hx;
-         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
-       }))
-     }
- 
-     function Rx(xx) {
-       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
-     }
- 
-     function tx(xx, Ex) {
-       const Hx = xx.getBoundingClientRect(),
-         Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
-       return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
-     }
- ... (93 more removed lines; see GitHub link above)
+     function GT(TT, wT, NT, yT) {
+       (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
+         context: yT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   37493: (xx, Ex, Hx) => {
+   37190: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L29` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L7) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => Kx,
-       armourReductionOf: () => Mx,
-       clipSizeOf: () => kx,
-       creativeAltNames: () => BE,
-       creativeCategoryOf: () => Cx,
-       creativeItemCategories: () => ox,
-       creativeItemCategoryIcons: () => fx,
-       creativeItemIds: () => Nx,
-       descriptionOf: () => lx,
-       displayNameOf: () => Ix,
-       dropsNothing: () => mx,
-       enchantmentPerksOf: () => ix,
-       gunTypeOf: () => ex,
-       harvestsNullLevelOf: () => Lx,
-       isDevOnlyItem: () => HE,
-       itemIsDisabled: () => rE,
- ... (8 more removed lines; see GitHub link above)
+       coreDevTools: () => yT,
+       devTools: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L31-L57` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L9-L22) · [Before (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L31-L57)

```diff
-     const Kx = 8646,
-       rx = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       vx = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       Bx = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       ox = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       fx = {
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
+     var dT = NT(1553);
+     const yT = {
+       tools: NT(37196).d,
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L59-L67` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L24-L27) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L59-L67)

```diff
-     }
- 
-     function Px(xx, Ex, Hx) {
-       const Kx = hx(xx);
-       let rx = null,
-         vx = [];
-       return xx => {
-         const Bx = Kx(xx);
-         if (0 !== Bx) return null === rx && (rx = Ex.split(Tx.t), vx = new Array(rx.length)), vx[Bx - 1] ??= Hx(rx[Bx - 1])
+     };
+     const rT = new class {
+       constructor() {
+         this.host = yT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L69-L174` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L29-L30) · [Before (L69-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L69-L174)

```diff
-     }
- 
-     function Zx(xx) {
-       return xx
-     }
- 
-     function jx(xx) {
-       return xx === Tx.g ? null : (0, Tx.A)(xx)
-     }
-     const Yx = Px("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       Sx = Px("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
-       dx = new Map,
-       Gx = new Map;
-     let ux = -1;
- 
-     function ax(xx, Ex, Hx) {
- ... (90 more removed lines; see GitHub link above)
+       setHost(TT) {
+         this.host = null !== TT && void 0 !== TT ? TT : yT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L176-L223` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L32-L33) · [Before (L176-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L176-L223)

```diff
-       return zx
-     }
- 
-     function Cx(xx) {
-       return gx(xx)
-     }
- 
-     function sx(xx, Ex) {
-       var Hx;
-       return 0 !== ((null !== (Hx = Vx(xx)) && void 0 !== Hx ? Hx : 0) & Ex)
-     }
- 
-     function xE(xx) {
-       return sx(xx, Tx.d.OnlyInSearch)
-     }
- 
- ... (32 more removed lines; see GitHub link above)
+       supports(TT) {
+         return this.host.tools.has(TT)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L225-L226` → after: `L35-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L35-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/260.js#L35-L50) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/260.js#L225-L226)

```diff
-       return vE
-     }
+       downloadScene(TT, wT) {
+         return this.host.downloadScene(TT, wT)
+       }
+       setAmbientLightIntensity(TT) {
+         return this.host.setAmbientLightIntensity(TT)
+       }
+       capturePhoto(TT, wT, NT) {
+         return this.host.capturePhoto(TT, wT, NT)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, dT.U)((() => {
+       rT.setHost(yT)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261];
+ export const ids = [260, 261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   39781: (xx, Ex, Hx) => {
+   37196: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L6-L8)

```diff
-       b: () => tx,
-       c: () => Ax,
-       e: () => Qx
+       d: () => dT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L16` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L8-L13) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L10-L16)

```diff
-     var Kx = Hx(39773),
-       rx = Hx(5938),
-       vx = Hx(39790),
-       Bx = Hx(5947);
-     const ox = new(Hx(39793).c)(new URL(Hx.p + Hx.u(44), Hx.b), {
-       name: "figurePictureWorker",
-       type: "module"
+     const dT = new Set(["chunkBorders"])
+   },
+   37190: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       coreDevTools: () => yT,
+       devTools: () => rT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L18-L87` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L15-L28) · [Before (L18-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L18-L87)

```diff
-     var fx = Hx(1107),
-       cx = Hx(113);
-     const Tx = 3e4,
-       px = 1e4;
-     let hx = null,
-       Px = !1,
-       Zx = 0;
-     const jx = new Map;
-     const Yx = !1;
- 
-     function Sx() {
-       return !Px && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, cx.isWebKit)()
-     }
- 
-     function dx(xx) {
-       var Ex;
- ... (54 more removed lines; see GitHub link above)
+     var dT = NT(1553);
+     const yT = {
+       tools: NT(37196).d,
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L89-L359` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L30) · [Before (L89-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L89-L359)

```diff
-     }
- 
-     function Ax(xx, Ex, Hx, rx) {
-       return new Promise((vx => {
-         let ox = !1;
-         const Tx = rx => {
-           (0, Kx.d)((() => {
-             if (!Ex() || !xx.isConnected) return void vx();
-             const Kx = tx(xx),
-               hx = bx(Kx);
-             if (null === hx) return void vx();
-             if ("Ap" === Hx.wanted(hx.height)) return Hx.Ap(), void vx();
-             const ux = (0, Bx.q)(),
-               Ax = () => {
-                 rx > 1 && Ex() ? Tx(rx - 1) : vx()
-               },
- ... (255 more removed lines; see GitHub link above)
+     };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L362` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L33) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L362)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = yT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L365` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L36) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L365)

```diff
-         this.host = xx
+         this.host = null !== TT && void 0 !== TT ? TT : yT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L367-L368` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L38-L39) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L367-L368)

```diff
-       setDefaultHost(xx) {
-         this.makeDefault = xx
+       supports(TT) {
+         return this.host.tools.has(TT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L370-L375` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L41-L42) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L370-L375)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(TT, wT) {
+         return this.host.downloadScene(TT, wT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L377-L378` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L44-L45) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L377-L378)

```diff
-       openMob(xx) {
-         return new ox(this.current().openMob(xx))
+       setAmbientLightIntensity(TT) {
+         return this.host.setAmbientLightIntensity(TT)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L380-L381` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L47-L48) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L380-L381)

```diff
-       openPet(xx) {
-         return new ox(this.current().openPet(xx))
+       capturePhoto(TT, wT, NT) {
+         return this.host.capturePhoto(TT, wT, NT)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L383-L384` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L50-L51) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L383-L384)

```diff
-       openMobLineup(xx) {
-         return new ox(this.current().openMobLineup(xx))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L528-L596` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/261.js#L54-L56) · [Before (L528-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/261.js#L528-L596)

```diff
-     class rx {
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
-         this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
-       }
-       ready() {
-         if (null === this.fetched) {
-           const xx = new AbortController;
-           this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
-         }
-         return this.fetched
-       }
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
-       }
- ... (53 more removed lines; see GitHub link above)
+     (0, dT.U)((() => {
+       rT.setHost(yT)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6)

```diff
-   40418: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
+   40111: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       isMoreOptionsInFooter: () => CT,
+       isOnboardingShort: () => ZT,
+       showOnboardingPopup: () => IT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L9` → after: `L10-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L10-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L10-L81) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L9)

```diff
-     var Kx = Hx(76),
-       rx = Hx(5231);
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(1414),
+       YT = NT(1524),
+       GT = NT(1720),
+       oT = NT(2772),
+       VT = NT(1828),
+       hT = NT(1535),
+       mT = NT(1134),
+       WT = NT(6229),
+       BT = NT(1944),
+       FT = NT(433),
+       RT = NT(1938),
+       ST = NT(3126),
+       AT = NT(1345),
+ ... (56 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L12-L16` → after: `L84-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L84-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L84-L147) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L12-L16)

```diff
-       const vx = (0, Kx.useRef)(null),
-         {
-           width: Bx,
-           height: ox
-         } = (0, rx.d)(xx);
+       return `${TT}_${wT}_${NT}`
+     }
+ 
+     function cT(TT) {
+       let {
+         label: wT,
+         colours: NT,
+         picked: dT,
+         onPick: yT
+       } = TT;
+       const {
+         t: YT
+       } = (0, xT.G)();
+       return (0, XT.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, XT.jsx)("div", {
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L18-L20` → after: `L149-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L149-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L149-L401) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L18-L20)

```diff
-         const Hx = Ex(xx.current);
-         return vx.current = Hx, () => {
-           Hx.close(), vx.current = null
+         var TT;
+         wT && (null === (TT = kT.current) || void 0 === TT || TT.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [wT]);
+       const gT = (TT, wT) => {
+           (0, DT.b)(TT, Object.entries(wT)), RT.current ? VT() : TT.publishUpdateIfCurrent()
+         },
+         KT = function(TT) {
+           let {
+             isDefault: wT = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const NT = {
+             ...!oT && GT.isLoggedIn() ? BT.current : mT.current,
+             ...TT
+           };
+ ... (237 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L23-L26` → after: `L404-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L404-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L404-L633) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L23-L26)

```diff
-         Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
-       }), [Bx, ox]), (0, Kx.useEffect)((() => {
-         vx.current.show(Hx)
-       }), [Hx])
+         if (null === rT) return;
+         const TT = MT.current && "gh" === AT.current && NT.isLoggedIn();
+         MT.current = !1, lT.current = null, "noAccount" === (null === hT || void 0 === hT ? void 0 : hT.kind) && mT(null), TT && eT(rT), UT.current && (UT.current = !1, ST(!1), qT(TT ? rT : bT))
+       }), [rT]);
+       const zT = "error" === (null === hT || void 0 === hT ? void 0 : hT.kind) ? hT.message : "noAccount" === (null === hT || void 0 === hT ? void 0 : hT.kind) ? wT("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, XT.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: ET,
+           onFocus: TT => {
+             TT.target === YT.current && FT(!0)
+           },
+           children: [(0, XT.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: wT("general:name")
+           }), null === bT && (0, XT.jsx)(vT.b, {}), null !== bT && (0, XT.jsxs)("div", {
+ ... (214 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L29` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L636) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L29)

```diff
-   40395: (xx, Ex, Hx) => {
+   37475: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L31-L33` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L638) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L31-L33)

```diff
-       b: () => hx,
-       c: () => px,
-       g: () => fx
+       b: () => xT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L35-L76` → after: `L640-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L640-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L640-L665) · [Before (L35-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L35-L76)

```diff
-     var Kx = Hx(40402),
-       rx = Hx(40397);
- 
-     function vx(xx, Ex) {
-       let [Hx, Kx, rx] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           kr: "catmull-rom-spline",
-           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
-         }
-       })))
-     }
- 
-     function Bx(xx, Ex, Hx) {
-       return {
- ... (26 more removed lines; see GitHub link above)
+     var dT = NT(2496),
+       yT = NT(1876);
+     const rT = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(TT, wT) {
+         TT !== this.userContext && this.sendHeld(), this.userContext = TT;
+         for (const [dT, yT] of wT) this.pending.set(dT, yT);
+         if (null !== this.timer) return;
+         const NT = this.lastSentAt + 1100 - Date.now();
+         NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L78-L152` → after: `L667-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L667-L669) · [Before (L78-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L78-L152)

```diff
-         }
-       }
-     }
-     const ox = Bx([0, 0, 0], [0, 0, 0], .07),
-       fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
-       cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
-       hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
-   },
-   37567: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     const Kx = {
-         yaw: .61 * Math.PI,
- ... (59 more removed lines; see GitHub link above)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
+           console.error("Failed to update cosmetics", TT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L155-L157` → after: `L672-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L672-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L672-L727) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L155-L157)

```diff
-       show(xx) {
-         var Ex;
-         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
+     };
+ 
+     function xT(TT, wT) {
+       for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
+       if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
+       else
+         for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
+           uN: NT,
+           fN: yT
+         })
+     }
+   },
+   37205: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => AT,
+       g: () => oT,
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L159-L164` → after: `L729-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L729-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L729-L762) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L159-L164)

```diff
-       resize(xx, Ex) {
-         var Hx;
-         this.size = {
-           width: xx,
-           height: Ex
-         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
+     }
+     async function BT(TT) {
+       const wT = await hT(TT, "/index/name/random", {});
+       return mT(wT) ? wT : "err" in wT ? WT(wT.err) : (TT.setPlayerName(wT.name), {
+         outcome: "changed",
+         name: wT.name
+       })
+     }
+     async function FT(TT, wT) {
+       const NT = await hT(TT, "/index/name/update", {
+         name: wT
+       });
+       return mT(NT) ? NT : "err" in NT ? WT(NT.err) : NT.nameExists ? {
+         outcome: "taken"
+       } : (TT.setPlayerName(wT), {
+         outcome: "changed",
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L166-L168` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/262.js#L764-L765) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/262.js#L166-L168)

```diff
-       close() {
-         var xx;
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L63` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L63)

```diff
-   66742: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       MobPreview: () => px
-     });
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40418),
-       ox = Hx(37555),
-       fx = Hx(40395),
-       cx = Hx(1482);
- 
-     function Tx(xx) {
-       return ox.k.openMob(xx)
-     }
-     const px = (0, Kx.memo)((function(xx) {
- ... (44 more removed lines; see GitHub link above)
+   37266: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L66-L67` → after: `L7-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L7-L16) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L66-L67)

```diff
-       c: () => px,
-       g: () => fx
+       e: () => iw,
+       h: () => tw,
+       l: () => Iw,
+       m: () => Hw,
+       p: () => bw,
+       s: () => Lw,
+       t: () => Ew,
+       w: () => jw,
+       y: () => Qw,
+       B: () => Kw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L69-L80` → after: `L18-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L18-L53) · [Before (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L69-L80)

```diff
-     var Kx = Hx(40402),
-       rx = Hx(40397);
- 
-     function vx(xx, Ex) {
-       let [Hx, Kx, rx] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           kr: "catmull-rom-spline",
-           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
-         }
-       })))
+     var dT = NT(918),
+       yT = NT(26),
+       rT = NT(120),
+       xT = NT(2026),
+       YT = NT(6450),
+       GT = NT(5499),
+       oT = NT(5504),
+       VT = NT(5613),
+       hT = NT(5606),
+       mT = NT(46);
+     const {
+       windows: WT,
+       target: BT,
+       stepDown: FT,
+       stepUp: RT,
+       noGain: ST,
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L84-L110` → after: `L57-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L57-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L57-L216) · [Before (L84-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L84-L110)

```diff
-       return {
-         Vr: 3200,
-         loop: !0,
-         lr: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 kr: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((xx => ({
-               timeFraction: xx,
- ... (11 more removed lines; see GitHub link above)
+       const {
+         fast: dT,
+         masked: yT,
+         longFrame: rT,
+         paced: xT
+       } = TT;
+       return !rT && (dT && !xT || wT) ? yT && !NT ? "hold" : "rise" : yT ? TT.dropping ? "break" : "hold" : (rT ? dT || wT : dT && !NT) ? "hold" : "break"
+     }
+     const lT = WT.windowMs,
+       bT = WT.settleMs,
+       gT = WT.graceMs,
+       eT = WT.minIntervals,
+       LT = 1e3 * eT / lT,
+       ET = Math.floor(1e4 / lT),
+       iT = ST.backoffMs,
+       cT = ST.maxMs;
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L114-L142` → after: `L220-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L220-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L220-L240) · [Before (L114-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L114-L142)

```diff
-     }
-     const ox = Bx([0, 0, 0], [0, 0, 0], .07),
-       fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
-       cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
-       hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
-   },
-   37567: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     const Kx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (13 more removed lines; see GitHub link above)
+       watch(TT, wT, NT, dT, yT, rT) {
+         const xT = this.climbed;
+         null !== xT && !dT && !yT && ++xT.heldWindows >= RT.heldWindows && (this.climbed = null, this.record(rT, TT, "held"), this.hooks.held(this.step)), dT ? (this.dropRun += wT, this.dropRunFpsSum += TT * wT, this.dropRunMasked ||= yT, yT || (this.dropRunClean += wT, this.drop … [truncated]
+         const YT = null !== this.climbed ? RT : FT;
+         if (this.dropRun >= (this.dropRunMasked ? YT.maskedWindows : YT.dropWindows)) {
+           const wT = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             NT = this.dropRunClean >= FT.dropWindows && wT < this.noGainFps[this.step] * ST.heavierShare;
+           this.resetDropRun();
+           const dT = this.climbed;
+           return void(null !== dT ? (this.failUp(this.step, dT.from, TT, rT), this.climbed = dT.below) : this.step < this.lowest && (NT || this.waitOver(rT)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+             fromFps: wT,
+             early: !this.waitOver(rT),
+             judged: 0,
+             fpsSum: 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L144-L152` → after: `L242-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L242-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L242-L338) · [Before (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L144-L152)

```diff
-       }
-   },
-   37564: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => cx
-     });
-     var Kx = Hx(1891),
-       rx = Hx(37567);
+         const GT = this.step - 1;
+         GT < 0 || rT < this.upUntilMs[GT] || (this.cleanRun >= (this.climbing ? RT.climbWindows : RT.cleanWindows) ? this.tryUp(TT, rT, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= AT.windows && this.baseCount > 0 && rT >= this.probeUntilMs[GT … [truncated]
+       }
+       tryUp(TT, wT, NT) {
+         const dT = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: dT,
+           probe: "probe" === NT,
+           cleanJudged: 0,
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L156-L250` → after: `L342-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L342-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L342-L372) · [Before (L156-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L156-L250)

```diff
-       return {
-         ...rx.c.store,
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
-       }
-     }
- 
-     function Bx(xx, Ex) {
-       xx instanceof Promise ? xx.then(Ex).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Ex(xx)
-     }
-     class ox {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
- ... (79 more removed lines; see GitHub link above)
+       const NT = Math.floor(TT + 1e-6),
+         dT = null !== (wT = zT[NT]) && void 0 !== wT ? wT : "many";
+       return TT - NT < .001 ? dT : `${dT} plus`
+     }
+ 
+     function aT(TT) {
+       let {
+         fps: wT,
+         targetFps: NT
+       } = TT;
+       if (null === wT || null === NT || NT <= 0) return "fps unread";
+       const {
+         cleanShare: dT,
+         dropShare: yT
+       } = oT.e.target;
+       return wT >= NT * dT ? "fps at target" : wT < NT * yT ? "fps dropping" : "fps near target"
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L254-L265` → after: `L376-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L376-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L376-L423) · [Before (L254-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L254-L265)

```diff
-         this.host = null, this.makeDefault = null
-       }
-       setHost(xx) {
-         this.host = xx
-       }
-       setDefaultHost(xx) {
-         this.makeDefault = xx
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(TT) {
+         const wT = !qT.includes(TT);
+         return !(this.sent.has(TT) || wT && this.governorSent >= 3) && (this.sent.add(TT), wT && this.governorSent++, !0)
+       }
+     };
+     var JT = NT(37268),
+       OT = NT(2957),
+       CT = NT(5668),
+       ZT = NT(6432);
+     const IT = "autoGraphics",
+       tT = "autoGraphicsProbe",
+       QT = 6048e5,
+       HT = "startScale";
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L267-L286` → after: `L425-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L425-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L425-L838) · [Before (L267-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L267-L286)

```diff
-         return this.host
-       }
-       openMob(xx) {
-         return new ox(this.current().openMob(xx))
-       }
-       openPet(xx) {
-         return new ox(this.current().openPet(xx))
-       }
-       openMobLineup(xx) {
-         return new ox(this.current().openMobLineup(xx))
-       }
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
- ... (4 more removed lines; see GitHub link above)
+       }
+       return Nw
+     }
+ 
+     function yw() {
+       return dw().share
+     }
+ 
+     function rw() {
+       return dw().byUrl ? tT : IT
+     }
+ 
+     function xw() {
+       const TT = mT.i.getItem(rw());
+       return "object" !== typeof TT || null === TT || "string" !== typeof TT.gpu ? null : TT
+     }
+ ... (398 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L289` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L841) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L289)

```diff
-   37555: (xx, Ex, Hx) => {
+   37268: (TT, wT, NT) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L291-L293` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L843) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L291-L293)

```diff
-       c: () => Kx.c,
-       g: () => Bx,
-       k: () => Kx.f
+       e: () => rT
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L295-L327` → after: `L845-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L845-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/263.js#L845-L871) · [Before (L295-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/263.js#L295-L327)

```diff
-     var Kx = Hx(37564);
-     class rx {
-       constructor(xx) {
-         this.load = xx, this.loaded = null, this.loading = null
-       }
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
-       }
-     }
-     class vx {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
-       }
-       openMob(xx) {
- ... (17 more removed lines; see GitHub link above)
+     var dT = NT(120),
+       yT = NT(786);
+ 
+     function rT(TT, wT, NT) {
+       if ("webgpu" === TT) return NT ? ((0, dT.seedGpuVendor)(NT), {
+         vendor: NT,
+         renderer: ""
+       }) : null;
+       try {
+         const NT = function(TT, wT) {
+           if ("transferControlToOffscreen" in wT) return "webgl" === TT ? wT.getContext("webgl2") : wT.getContext("webgl");
+           return wT.getContext("webgl2")
+         }(TT, wT);
+         "webgl" === TT && NT && (0, yT.G)(NT);
+         const rT = null === NT || void 0 === NT ? void 0 : NT.getExtension("WEBGL_debug_renderer_info");
+         if (NT && rT) {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L247` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L4) · [Before (L4-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L247)

```diff
-   53371: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       CharacterPreview: () => Sx
-     });
-     var Kx = Hx(76),
-       rx = Hx(5231),
-       vx = Hx(759),
-       Bx = Hx(4293),
-       ox = Hx(37567),
-       fx = Hx(37555),
-       cx = Hx(5194),
-       Tx = Hx(4631),
-       px = Hx(1524),
-       hx = Hx(1482);
- 
-     function Px(xx, Ex, Hx) {
- ... (228 more removed lines; see GitHub link above)
+   39749: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L249` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L6-L7) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L249)

```diff
-       c: () => vx
+       b: () => dT,
+       e: () => yT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L251-L269` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L9-L10) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L251-L269)

```diff
-     const Kx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       rx = {
-         ...Kx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       vx = {
-         player: Kx,
-         store: rx,
-         showcase: {
-           ...rx,
- ... (3 more removed lines; see GitHub link above)
+     const dT = "renderer",
+       yT = "bloxdRenderer"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L271` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L12) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L271)

```diff
-   37564: (xx, Ex, Hx) => {
+   39746: (TT, wT, NT) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L274` → after: `L32-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L32-L50) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L274)

```diff
-       f: () => cx
+       d: () => Hw,
+       e: () => Gw,
+       eb: () => Cw,
+       h: () => Dw,
+       hb: () => Ew,
+       ib: () => gw,
+       j: () => Aw,
+       l: () => pw,
+       m: () => rw,
+       mb: () => Xw,
+       pb: () => iw,
+       q: () => yw,
+       qb: () => Kw,
+       t: () => Ow,
+       ub: () => aT,
+       wb: () => sw,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L276-L277` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L52-L88) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L276-L277)

```diff
-     var Kx = Hx(1891),
-       rx = Hx(37567);
+     var dT = NT(942),
+       yT = NT(425),
+       rT = NT(911),
+       xT = NT(918),
+       YT = NT(26),
+       GT = NT(1608),
+       oT = NT(1566),
+       VT = NT(6462),
+       hT = NT(39749),
+       mT = NT(5411),
+       WT = NT(120),
+       BT = NT(926),
+       FT = NT(792),
+       RT = NT(999),
+       ST = NT(46),
+       AT = NT(997),
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L280-L284` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L91) · [Before (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L280-L284)

```diff
-       var Ex;
-       return {
-         ...rx.c.store,
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
-       }
+       return TT.includes("Web page caused context loss and was blocked")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L287-L290` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L94-L106) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L287-L290)

```diff
-     function Bx(xx, Ex) {
-       xx instanceof Promise ? xx.then(Ex).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Ex(xx)
+     function pT() {
+       const TT = document.createElement("canvas");
+       let wT = "";
+       TT.addEventListener("webglcontextcreationerror", (TT => {
+         wT = TT.statusMessage
+       }));
+       try {
+         var NT, dT;
+         null === (NT = TT.getContext("webgl")) || void 0 === NT || null === (dT = NT.getExtension("WEBGL_lose_context")) || void 0 === dT || dT.loseContext()
+       } catch (yT) {
+         return String(yT)
+       }
+       return wT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L292-L296` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L108-L116) · [Before (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L292-L296)

```diff
-     class ox {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
+ 
+     function nT(TT) {
+       let wT;
+       try {
+         wT = TT.getContext("webgl", {
+           powerPreference: UT.e
+         })
+       } catch {
+         wT = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L298-L300` → after: `L118-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L118-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L118-L124) · [Before (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L298-L300)

```diff
-       show(xx) {
-         var Ex;
-         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
+       if (null === wT) return null;
+       let NT = null;
+       try {
+         const TT = wT.getParameter(wT.MAX_TEXTURE_SIZE);
+         NT = "number" === typeof TT && TT > 0 ? TT : null
+       } catch {
+         NT = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L302` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L126) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L302)

```diff
-       resize(xx, Ex) {
+       try {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L304-L309` → after: `L128-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L128-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L128-L186) · [Before (L304-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L304-L309)

```diff
-         this.size = {
-           width: xx,
-           height: Ex
-         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
-       }
-       close() {
+         null === (dT = wT.getExtension("WEBGL_lose_context")) || void 0 === dT || dT.loseContext()
+       } catch {}
+       return NT
+     }
+     const vT = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       JT = "mali_valhall",
+       OT = "mali_bifrost",
+       CT = "adreno_6",
+       ZT = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const IT = new Set(["nvidia_pre_turing"]),
+       tT = new Set(["intel_gen7_8"]),
+       QT = new Set(["intel_gen11"]);
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L311-L312` → after: `L188-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L188-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L188-L203) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L311-L312)

```diff
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
-       }
+         const NT = function(TT, wT, NT) {
+           const dT = wT.architecture.toLowerCase(),
+             yT = TT => "" === dT || TT.includes(dT);
+           if ("windows" !== TT || "amd" !== (0, WT.normaliseGpuVendor)(wT.vendor) || ![...Tw.values()].some(yT)) return !1;
+           const xT = NT(),
+             YT = null === xT ? void 0 : (0, rT.j)(xT.renderer),
+             GT = void 0 === YT ? void 0 : Tw.get(YT);
+           return void 0 !== GT && yT(GT)
+         }(null !== (wT = (0, WT.pageOperatingSystem)()) && void 0 !== wT ? wT : "other", TT, (() => {
+           var TT;
+           return null !== (TT = (0, UT.q)()) && void 0 !== TT ? TT : (0, UT.D)()
+         }));
+         if (!NT) return null;
+         const yT = BT.c.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== yT && dT.db.has(yT) ? "vega_webgl2" : yT
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L314-L321` → after: `L205-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L205-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L205-L216) · [Before (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L314-L321)

```diff
-     class fx {
-       constructor(xx) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
-           if (this.closed) xx.close();
-           else {
-             this.opened = xx, null !== this.size && xx.resize(...this.size);
-             for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
-             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
+ 
+     function Gw() {
+       var TT;
+       return {
+         gpu: null !== (TT = navigator.gpu) && void 0 !== TT ? TT : null,
+         webgl2: jT.f,
+         webgl1: () => function(TT) {
+           let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gT.b;
+           try {
+             wT = TT.getContext("webgl")
+           } catch {
+             wT = null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L323-L338` → after: `L218-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L218-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L218-L296) · [Before (L323-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L323-L338)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var xx, Ex;
-         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
-       }
-       setCosmetic(xx, Ex) {
-         var Hx;
-         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
-       }
-       setNametag(xx) {
-         var Ex;
-         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
+           if (null === wT) return [zT];
+           const dT = [];
+           try {
+             for (const yT of NT.extensions) null === wT.getExtension(yT) && dT.push(yT);
+             for (const [yT, rT] of Object.entries(NT.limits)) {
+               const TT = wT[yT],
+                 NT = "number" === typeof TT ? wT.getParameter(TT) : null;
+               ("number" !== typeof NT || NT < rT) && dT.push(`limit:${yT}`)
+             }
+             const TT = wT.getShaderPrecisionFormat(wT.VERTEX_SHADER, wT.HIGH_FLOAT);
+             (null === TT || TT.precision < NT.vertexHighFloatBits) && dT.push("precision:vertex_high_float")
+           } catch {
+             dT.push(sT)
+           }
+           try {
+             var yT;
+ ... (63 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L340-L342` → after: `L298-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L298-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L298-L332) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L340-L342)

```diff
-       playEmote(xx) {
-         var Ex;
-         null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
+     }
+ 
+     function ow() {
+       var TT, wT;
+       return null !== (TT = null === (wT = mw(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === wT ? void 0 : wT.asked) && void 0 !== TT ? TT : null
+     }
+     let Vw = null;
+ 
+     function hw() {
+       return Vw
+     }
+ 
+     function mw() {
+       let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, GT.o)("render") && "webgl1" === (0, GT.k)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L344-L346` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L334-L341) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L344-L346)

```diff
-       setArmour(xx) {
-         var Ex;
-         this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
+       return null
+     }
+ 
+     function Ww(TT) {
+       try {
+         return TT()
+       } catch {
+         return null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L348-L350` → after: `L343-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L343-L349) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L348-L350)

```diff
-       setParked(xx) {
-         var Ex;
-         this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
+     }
+ 
+     function Bw(TT) {
+       try {
+         return TT()
+       } catch {
+         return !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L352-L354` → after: `L351-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L351-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L351-L435) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L352-L354)

```diff
-       setStill(xx) {
-         var Ex;
-         this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
+     }
+ 
+     function Fw(TT) {
+       return "lite" === TT ? "webgpu" : "webgl2" === TT || "babylon" === TT ? "webgl" : null
+     }
+ 
+     function Rw(TT) {
+       return "none" === TT || "compatibility_mode" === TT
+     }
+     async function Sw() {
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gw();
+       const wT = await async function(TT) {
+         var wT, NT, dT;
+         const yT = Mw(TT),
+           {
+             source: rT
+ ... (69 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L356-L358` → after: `L437-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L437-L493) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L356-L358)

```diff
-       setOrbit(xx) {
-         var Ex;
-         null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
+     }
+ 
+     function Aw(TT, wT, NT) {
+       let {
+         intelGen9: dT,
+         webGlArm: yT,
+         webGlDefaultFamily: rT
+       } = wT;
+       return "default" !== TT ? null : dT && NT.intelGen9OnWebGl() ? "intel_gen9" : null !== yT && NT.gpuClassOnWebGl(yT) ? "gpu_class_webgl" : rT ? "gpu_wasm_arm" : null
+     }
+ 
+     function Dw(TT, wT) {
+       let {
+         source: NT
+       } = wT;
+       return "pack" === NT || "claim" === NT ? void 0 : (0, KT.j)(NT, TT.defaultCompatibility)
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L360-L362` → after: `L495-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L495-L503) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L360-L362)

```diff
-       resetCamera() {
-         var xx;
-         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
+     }
+     let uw = !1;
+     async function fw(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gw();
+       if (null === TT) return null;
+       const NT = await Sw(wT);
+       return uw = !("missing" in NT) && "webgpu" === NT.backend && "claim" === NT.source, "missing" in NT ? NT : {
+         ...NT,
+         load: TT[NT.backend]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L364` → after: `L505-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L505-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L505-L515) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L364)

```diff
-       async untilDrawn(xx) {
+     }
+     async function kw(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gw().gpu,
+         dT = arguments.length > 3 ? arguments[3] : void 0;
+       if ("webgpu" !== TT.backend) return !1;
+       const yT = Pw(TT, wT, "indirectDraws", "off", "on");
+       if (null !== yT) return yT;
+       if ("vega_webgpu_no_indirect" === TT.vegaArm) return !0;
+       if (null !== TT.adapter && (0, DT.u)(TT.adapter, dT)) return !0;
+       if (null === NT) return !1;
+       try {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L366` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L517-L522) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L366)

```diff
-         await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
+         const TT = await (0, eT.m)(NT.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async TT => (null !== TT && await (0, lT.g)(TT), TT))), Iw, `the low-power requestAdapter didn't settle in ${Iw/1e3} s`);
+         return (0, DT.u)(null !== (rT = null === TT || void 0 === TT ? void 0 : TT.info) && void 0 !== rT ? rT : {}, dT)
+       } catch (xT) {
+         return xT instanceof eT.g
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L368-L370` → after: `L524-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L524-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L524-L565) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L368-L370)

```diff
-       resize() {
-         for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-         this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
+     }
+ 
+     function Xw(TT, wT, NT) {
+       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, WT.pageOperatingSystem)();
+       if ("webgpu" !== TT.backend) return !1;
+       const yT = Pw(TT, wT, "terrainFetch", "texture", "storage");
+       return null !== yT ? yT : null !== TT.adapter && ((0, DT.o)(TT.adapter, NT) || (0, DT.l)(TT.adapter, dT))
+     }
+ 
+     function Uw(TT, wT) {
+       if ("webgpu" !== TT.backend) return !1;
+       const NT = Pw(TT, wT, "skyOrder", "early", "last");
+       return null !== NT ? NT : null !== TT.adapter && (0, xT.g)(TT.adapter.vendor, TT.adapter.architecture) === JT
+     }
+     const lw = new Set(["android", "chrome_os", "linux"]);
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L372-L374` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L567-L568) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L372-L374)

```diff
-       close() {
-         var xx;
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       if ("webgpu" === TT.backend) {
+         return (!0 === Pw(TT, wT, "gpuWorkDoneTrim", "on", "off") ? cT.f : 0) | ("vega_webgpu_pacing" === TT.vegaArm ? cT.j : 0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L377-L379` → after: `L581-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L581-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L581-L636) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L377-L379)

```diff
-     const cx = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+ 
+     function Kw(TT, wT) {
+       return "webgpu" !== TT.backend || wT && (null === TT.adapter || !(0, AT.M)(TT.adapter))
+     }
+ 
+     function jw(TT, wT, NT, dT) {
+       const yT = new URLSearchParams(wT).get(NT),
+         rT = null !== yT && void 0 !== yT ? yT : null === TT ? null : (0, oT.c)(NT);
+       return null !== rT && dT(rT) ? (uw ||= null === yT && "webgpu" === (null === TT || void 0 === TT ? void 0 : TT.backend), rT) : null
+     }
+ 
+     function Pw(TT, wT, NT, dT, yT) {
+       const rT = jw(TT, wT, NT, (TT => TT === dT || TT === yT));
+       return null === rT ? null : rT === dT
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L381-L382` → after: `L638-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L638-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L638-L680) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L381-L382)

```diff
-       setHost(xx) {
-         this.host = xx
+     }
+ 
+     function vw(TT) {
+       return !!Jw(TT) || TT instanceof Error && !(TT instanceof WebAssembly.RuntimeError) && TT.message.startsWith(`${bT.q.RenderSurfaceUnusable}:`)
+     }
+ 
+     function Jw(TT) {
+       const {
+         name: wT,
+         message: NT
+       } = null !== TT && void 0 !== TT ? TT : {};
+       return "InvalidStateError" === wT && "string" === typeof NT && NT.startsWith("GPUDevice.")
+     }
+ 
+     function Ow(TT) {
+       const wT = TT;
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L384-L385` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L682-L689) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L384-L385)

```diff
-       setDefaultHost(xx) {
-         this.makeDefault = xx
+     }
+     async function Hw(TT, wT, NT, dT, yT, rT) {
+       if ("function" !== typeof TT.qwT) throw new Error("this core has no set_renderer");
+       const xT = await Qw(wT, Zw, NT, yT, dT, rT);
+       try {
+         TT.qwT(xT)
+       } catch (YT) {
+         throw TN(xT), YT
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L387-L392` → after: `L691-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L691-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L691-L743) · [Before (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L387-L392)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+     }
+ 
+     function TN(TT) {
+       try {
+         TT.free()
+       } catch {}
+     }
+   },
+   39757: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => dT
+     });
+     const dT = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+ ... (37 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L394-L395` → after: `L745-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L745-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L745-L761) · [Before (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L394-L395)

```diff
-       openMob(xx) {
-         return new ox(this.current().openMob(xx))
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const TT = Date.now();
+         return new Promise((wT => {
+           let NT = null;
+           const yT = TT => {
+               this.wake = null, null !== NT && clearTimeout(NT), wT(TT)
+             },
+             rT = () => {
+               if (this.restoredSeen) return void yT("restored");
+               null !== NT && clearTimeout(NT);
+               const wT = Date.now() - TT,
+                 xT = this.lossSeen ? dT : 1e3;
+               wT >= xT ? yT(this.lossSeen ? "not_restored" : "no_loss_event") : NT = setTimeout(rT, xT - wT)
+             };
+           this.wake = rT, rT()
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L397-L398` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L763-L765) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L397-L398)

```diff
-       openPet(xx) {
-         return new ox(this.current().openPet(xx))
+       stop() {
+         var TT, wT;
+         this.wake = null, null === (TT = this.target) || void 0 === TT || TT.removeEventListener("webglcontextlost", this.onLost), null === (wT = this.target) || void 0 === wT || wT.removeEventListener("webglcontextrestored", this.onRestored)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L400-L401` → after: `L767-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L767-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L767-L893) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L400-L401)

```diff
-       openMobLineup(xx) {
-         return new ox(this.current().openMobLineup(xx))
+     }
+   },
+   39774: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => VT,
+       c: () => GT,
+       f: () => oT,
+       j: () => WT,
+       m: () => mT,
+       p: () => hT,
+       q: () => FT,
+       s: () => BT
+     });
+     var dT = NT(926),
+       yT = NT(120);
+     const rT = 1,
+ ... (111 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L403-L404` → after: `L895-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L895-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L895-L917) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L403-L404)

```diff
-       client() {
-         return this.current().client
+     }
+ 
+     function cT() {
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, WT.e)(),
+           override: () => (0, WT.R)(!1)
+         },
+         wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iT;
+       try {
+         const NT = wT();
+         if (null === NT) return !1;
+         const dT = (0, WT.Fb)(TT);
+         if (!("gpu" in dT) || dT.heldBack && (!TT.windows() || !(0, WT.q)(NT.family))) return !1;
+         if ("windows" === NT.os && "qualcomm" === NT.vendor && void 0 === (0, WT.h)(TT, dT)) return !1;
+         const yT = "windows" === NT.os && "intel_gen9" === NT.family,
+           rT = {
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L406-L407` → after: `L919-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L919-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L919-L937) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L406-L407)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }
+     var KT = NT(39852),
+       jT = NT(2111),
+       PT = NT(1026);
+ 
+     function qT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (TT) {
+         case "override":
+           return `override:${null!==wT&&void 0!==wT?wT:"unknown"}`;
+         case "setting":
+           return `setting:${(0,PT.g)(!1,NT)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L409-L410` → after: `L939-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L939-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L939-L1008) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L409-L410)

```diff
-       openCharacter(xx, Ex) {
-         return new fx(this.current().openCharacter(xx, Ex))
+     }
+     var zT = NT(39779);
+     const sT = "wasmJoinBuild";
+     let aT = null,
+       pT = null,
+       nT = null;
+ 
+     function vT(TT) {
+       nT = TT
+     }
+     let JT = !1;
+ 
+     function OT() {
+       JT = !0
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L414` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1102) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L414)

```diff
-   37555: (xx, Ex, Hx) => {
+   39771: (TT, wT, NT) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L416-L418` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1104-L1105) · [Before (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L416-L418)

```diff
-       c: () => Kx.c,
-       g: () => Bx,
-       k: () => Kx.f
+       b: () => YT,
+       d: () => rT
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L420-L429` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1107-L1113) · [Before (L420-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L420-L429)

```diff
-     var Kx = Hx(37564);
-     class rx {
-       constructor(xx) {
-         this.load = xx, this.loaded = null, this.loading = null
-       }
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
-       }
+     var dT = NT(918);
+     const yT = "provokingVertex";
+ 
+     function rT(TT, wT) {
+       if ("webgl" !== TT) return;
+       const NT = new URLSearchParams(wT).get(yT);
+       return "first" === NT || "last" !== NT && null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L431-L433` → after: `L1115-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1115-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1115-L1137) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L431-L433)

```diff
-     class vx {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
+     const xT = new WeakSet;
+ 
+     function YT(TT, wT) {
+       var NT, yT;
+       let rT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (NT = null === (yT = globalThis.navigator) || void 0 === yT ? void 0 : yT.userAgent) && void 0 !== NT ? NT : "";
+       try {
+         !1 === wT || xT.has(TT) || (xT.add(TT), TT.addEventListener("webglcontextrestored", (() => {
+           YT(TT, wT, rT)
+         })));
+         const NT = TT.getContext("webgl2");
+         if (null === NT || NT.isContextLost()) return !1;
+         if (!(null !== wT && void 0 !== wT ? wT : function(TT, wT) {
+             var NT, yT;
+             const rT = TT.getExtension("WEBGL_debug_renderer_info");
+             if (null === rT) return !1;
+             return function(TT, wT, NT) {
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L435-L436` → after: `L1139-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1139-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1139-L1163) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L435-L436)

```diff
-       openMob(xx) {
-         return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
+     }
+   },
+   39788: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => oT,
+       e: () => YT,
+       f: () => VT,
+       g: () => xT
+     });
+     var dT = NT(1005),
+       yT = NT(1017);
+     let rT;
+ 
+     function xT(TT) {
+       var wT;
+       const NT = rT;
+ ... (9 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L438-L439` → after: `L1165-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1165-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1165-L1280) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L438-L439)

```diff
-       openPet(xx) {
-         return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
+     }
+ 
+     function GT(TT) {
+       var wT;
+       const NT = null === TT || void 0 === TT || null === (wT = TT.XTT) || void 0 === wT ? void 0 : wT.call(TT),
+         dT = null === TT || void 0 === TT ? void 0 : TT.kTT();
+       if (void 0 === dT) return;
+       const yT = new Error(dT);
+       return void 0 !== NT && (yT.reason = NT), yT
+     }
+ 
+     function oT(TT) {
+       return TT instanceof Error ? TT : void 0
+     }
+ 
+     function VT(TT, wT) {
+ ... (100 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L441-L442` → after: `L1282-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1282-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1282-L1300) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L441-L442)

```diff
-       openMobLineup(xx) {
-         return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
+       const NT = (0, dT.m)();
+       return null !== NT && TT.has(NT) ? TT => (0, dT.l)((0, rT.e)(TT).vendor, NT) : void 0
+     }
+ 
+     function oT(TT, wT) {
+       return "override" === TT ? () => !0 : wT()
+     }
+     async function VT() {
+       try {
+         const TT = GT(),
+           wT = navigator.gpu;
+         if (void 0 === TT || void 0 === wT) return !1;
+         const NT = await (0, rT.q)(wT, {
+           seed: !1,
+           compatibility: TT
+         });
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L444-L445` → after: `L1302-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1302-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1302-L1322) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L444-L445)

```diff
-       openCharacter(xx, Ex) {
-         return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
+     }
+   },
+   39779: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => YT,
+       f: () => GT
+     });
+     var dT = NT(786);
+     let yT = !1;
+ 
+     function rT() {
+       let TT = null;
+       try {
+         return TT = document.createElement("canvas").getContext("webgl2"), null !== TT
+       } catch {
+         return !1
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L449-L450` → after: `L1326-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L1326-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/264.js#L1326-L1335) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/264.js#L449-L450)

```diff
-     function Bx(xx) {
-       return Kx.f.openMobLineup(xx)
+     function xT() {
+       "hidden" === document.visibilityState && (yT = !1, document.removeEventListener("visibilitychange", xT))
+     }
+ 
+     function YT() {
+       yT || "visible" !== document.visibilityState || !(0, dT.r)() && !rT() || (yT = !0, document.addEventListener("visibilitychange", xT))
+     }
+ 
+     function GT() {
+       return yT || rT()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6)

```diff
-   40294: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       GiftOpening: () => BE
+   37346: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => rT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L27` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L9) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L27)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1391),
-       ox = Hx(25),
-       fx = Hx(1811),
-       cx = Hx(37567),
-       Tx = Hx(6412),
-       px = Hx(1772),
-       hx = Hx(1700),
-       Px = Hx(3992),
-       Zx = Hx(4537),
-       jx = Hx(3978),
-       Yx = Hx(1326),
-       Sx = Hx(5572),
-       dx = Hx(1482);
- ... (4 more removed lines; see GitHub link above)
+     var dT = NT(6498),
+       yT = NT(6485);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L31-L36` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L13-L18) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L31-L36)

```diff
-         wrap: Ex,
-         className: Hx,
-         rootRef: Kx,
-         bodyRef: rx,
-         lidRef: Bx,
-         seamRef: ox
+         children: wT,
+         showing: NT,
+         globallyUniqueKey: rT,
+         alwaysMountChildren: xT = !1,
+         doGameplayStartStopOnShow: YT = !0,
+         keepsMovement: GT = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L38-L93` → after: `L20-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L20-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L20-L80) · [Before (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L38-L93)

```diff
-       const fx = Gx[Ex];
-       return (0, dx.jsxs)("div", {
-         className: vx()("GiftBox", `GiftBoxWrap_${Ex}`, Hx),
-         ref: Kx,
-         children: [(0, dx.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, dx.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: rx,
-           children: [(0, dx.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, dx.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [fx && (0, dx.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: fx
- ... (40 more removed lines; see GitHub link above)
+       return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
+     }
+   },
+   37589: (TT, wT, NT) => {
+     NT.d(wT, {
+       A: () => MT,
+       B: () => uT,
+       E: () => mT,
+       F: () => UT,
+       c: () => AT,
+       e: () => ST,
+       g: () => FT,
+       i: () => RT,
+       m: () => GT,
+       n: () => oT,
+       r: () => VT,
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L100-L109` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L84) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L100-L109)

```diff
-       const [Hx] = Ex.cosmeticPacks;
-       return void 0 !== Hx ? (0, tx.h)(Hx) : Ex.superDays > 0 ? xx("paymentHistory:superRankDays", {
-         count: Ex.superDays
-       }) : Ex.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
-         count: Ex.hyperDays
-       }) : void 0 !== Ex.seasonPassLevel ? xx("paymentHistory:seasonPassLevel", {
-         level: Ex.seasonPassLevel
-       }) : xx("paymentHistory:premiumCurrency", {
-         count: Ex.premiumCurrency
-       })
+       return fT(TT).some((TT => kT(TT, wT)))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L112-L120` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L87-L91) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L112-L120)

```diff
-     function bx(xx) {
-       var Ex, Hx;
-       const {
-         t: Kx
-       } = (0, Bx.J)(), rx = (0, Rx.h)(null !== (Ex = xx.message) && void 0 !== Ex ? Ex : "");
-       return null === rx ? null : Kx(rx.key, {
-         name: xx.recipientName,
-         tier: null !== (Hx = xx.tierLabel) && void 0 !== Hx ? Hx : ""
-       })
+     function uT(TT, wT) {
+       return fT(TT).some((TT => {
+         var NT;
+         return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L124-L145` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L95) · [Before (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L124-L145)

```diff
-       let {
-         gift: Ex,
-         shown: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, Bx.J)(), rx = bx(Ex);
-       return (0, dx.jsxs)("div", {
-         className: vx()("GiftOpeningCard", {
-           GiftOpeningCardShown: Hx
-         }),
-         children: [(0, dx.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Ax(Kx, Ex.items)
-         }), null !== rx && (0, dx.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L148-L156` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L98-L101) · [Before (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L148-L156)

```diff
-     function nx(xx) {
-       let {
-         gift: Ex
-       } = xx;
-       const Hx = bx(Ex);
-       return null === Hx ? null : (0, dx.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Hx}"`
-       })
+     function kT(TT, wT) {
+       const NT = TT.getBoundingClientRect(),
+         dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
+       return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L161-L165` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L183) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L161-L165)

```diff
-         gift: Ex,
-         preview: Hx,
-         analyticsValue: Kx,
-         onReplay: rx,
-         onClose: vx
+         controller: wT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L173-L197` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L186-L194) · [Before (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L173-L197)

```diff
-         className: "GiftOpeningButtons",
-         children: [Hx && (0, dx.jsxs)(px.f, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: rx,
-           children: [(0, dx.jsx)(hx.c, {
-             name: "rotate-right"
-           }), " ", cx("giftOpening:replay")]
-         }), Px && (0, dx.jsx)(px.f, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
-           onClick: () => {
-             (0, fx.reportAnalyticsClick)({
-               id: "gift.open_customise",
-               value: Kx
- ... (9 more removed lines; see GitHub link above)
+         className: "DamageFeedback",
+         ref: wT.bindElement,
+         children: [(0, yT.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, yT.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, yT.jsx)("div", {
+           className: "DamageFeedbackArcs"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L200-L231` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L197-L207) · [Before (L200-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L200-L231)

```diff
-     }
-     var Dx = Hx(40301);
-     const Fx = {
-         1: "harp_pling",
-         2: "exp_levelup",
-         3: "trumpetFlare"
-       },
-       Xx = {
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
-       },
-       qx = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
- ... (16 more removed lines; see GitHub link above)
+     }))
+   },
+   64475: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => GT
+     });
+     var dT = NT(4088),
+       yT = NT(32);
+     const rT = "DamageFeedbackArcsShown",
+       xT = .45,
+       YT = .2;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L234-L240` → after: `L210-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L210-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L210-L239) · [Before (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L234-L240)

```diff
-         this.parts = xx, this.options = Ex, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(xx) {
-         this.phase = xx, this.options.onPhase(xx)
-       }
-       at(xx, Ex) {
-         this.timers.push(setTimeout(Ex, xx))
+         let {
+           arcs: NT = !0,
+           edgeGlow: dT = !0,
+           lowHealthShade: rT = !0,
+           enabled: xT = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = TT, this.localPlayerId = wT, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.maxHealth = null, this.VT = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = TT => {
+           var wT, NT;
+           this.clearHits(), this.root = TT, this.lowLayer = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".DamageFeedbackLow")) && void 0 !== wT ? wT : null, this.arcLayer = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".Damag … [truncated]
+         }, this.parts = {
+           arcs: NT,
+           edgeGlow: dT,
+           lowHealthShade: rT
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L242-L246` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L241-L242) · [Before (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L242-L246)

```diff
-       animate(xx, Ex, Hx) {
-         this.animations.push(xx.animate(Ex, {
-           fill: "forwards",
-           ...Hx
-         }))
+       dispose() {
+         yT.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(rT)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L248-L249` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L244-L245) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L248-L249)

```diff
-       markOpened() {
-         this.opened || (this.opened = !0, this.options.onOpened())
+       showCustomDamage() {
+         document.body.classList.toggle(rT, this.enabled && this.parts.arcs)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L251-L278` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L247-L248) · [Before (L251-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L251-L278)

```diff
-       arrive() {
-         const {
-           timeline: xx,
-           reducedMotion: Ex
-         } = this.options, Hx = Ex ? [{
-           opacity: 0
-         }, {
-           opacity: 1
-         }] : [{
-           transform: "translateY(-140%) scale(0.9)",
-           opacity: 0,
-           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
-         }, {
-           transform: "translateY(0) scale(1.14, 0.86)",
-           opacity: 1,
-           offset: .68
- ... (12 more removed lines; see GitHub link above)
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L280-L288` → after: `L250-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L250-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L250-L273) · [Before (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L280-L288)

```diff
-       tap() {
-         switch (this.phase) {
-           case "wait":
-             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
-           case "charge":
-             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
-           case "reveal":
-           case "card":
-             return void this.skip()
+       syncHealth() {
+         var TT;
+         const wT = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
+           NT = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.watchingId) && void 0 !== TT ? TT : null;
+         NT !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.clearHits()), this.readWatching = NT);
+         const yT = (0, dT.e)(wT, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
+           rT = (0, dT.e)(wT, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
+           xT = (0, dT.e)(wT, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
+         if (Object.is(yT, this.readHealth) && Object.is(rT, this.readShield) && Object.is(xT, this.readMaxHealth)) return;
+         if (this.readHealth = yT, this.readShield = rT, this.readMaxHealth = xT, null === yT || void 0 === yT || !xT) return this.lastHealthPool = null, this.maxHealth = null, this.VT = 1, this.dead = !1, void this.drawLow();
+         const YT = yT + (null !== rT && void 0 !== rT ? rT : 0);
+         if (null !== this.lastHealthPool && YT < this.lastHealthPool) {
+           const TT = performance.now(),
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L291-L308` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L277-L280) · [Before (L291-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L291-L308)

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
-         }), Vx("sting", this.options.tier), this.at(300, (() => {
- ... (2 more removed lines; see GitHub link above)
+       onHurt(TT, wT) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const NT = Math.min(1, this.takeDamageFrac(wT) / .3);
+         null !== TT && this.parts.arcs && this.showArc(TT, NT), this.parts.edgeGlow && this.flashEdge(null === TT ? null : TT - this.cameraHeading, .4 + .6 * NT)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L310-L376` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L282-L284) · [Before (L310-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L310-L376)

```diff
-       charge() {
-         const {
-           timeline: xx,
-           tier: Ex,
-           fx: Hx
-         } = this.options;
-         this.setPhase("charge");
-         const Kx = xx.wobbles,
-           rx = xx.burstAt,
-           vx = (xx.chargeMs - 80) / Kx.length,
-           Bx = [{
-             transform: "none",
-             offset: 0
-           }, {
-             transform: "scale(1.06, 0.92)",
-             offset: 80 / rx
- ... (51 more removed lines; see GitHub link above)
+       takeDamageFrac(TT) {
+         if (void 0 !== TT && this.maxHealth) return TT / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L378-L390` → after: `L286-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L286-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L286-L312) · [Before (L378-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L378-L390)

```diff
-           x: cx,
-           y: Tx
-         } = this.boxCentre();
-         null === Hx || void 0 === Hx || Hx.charge(cx, Tx, xx.chargeMs), this.at(rx, (() => {
-           this.burst(rx)
-         }))
-       }
-       boxCentre() {
-         const xx = this.parts.box.getBoundingClientRect();
-         return {
-           x: xx.left + xx.width / 2,
-           y: xx.top + .45 * xx.height,
-           floorY: xx.bottom
+           frac: wT
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, wT
+       }
+       drawLow() {
+         if (!this.lowLayer || !this.parts.lowHealthShade) return;
+         const TT = VT((xT - this.VT) / .25),
+           wT = VT((YT - this.VT) / .15000000000000002),
+           NT = this.VT < xT;
+         this.lowLayer.classList.toggle("Active", NT), this.lowLayer.classList.toggle("Critical", this.VT < YT), this.lowLayer.style.opacity = String(NT ? .55 + .3 * TT + .15 * wT : 0)
+       }
+       showArc(TT, wT) {
+         var NT, dT;
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L392-L407` → after: `L314-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L314-L318) · [Before (L392-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L392-L407)

```diff
-       }
-       burst(xx) {
-         const {
-           timeline: Ex,
-           tier: Hx,
-           fx: Kx
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const rx = Ex => Math.max(0, Ex - xx),
-           vx = {
-             duration: 620,
-             easing: Ix
-           };
-         this.animate(this.parts.lid, [{
-           transform: "translateY(-0.36em)"
+         yT.direction = TT, this.drawArcAngle(yT);
+         const rT = yT.fade ? Number(getComputedStyle(yT.element).opacity) : 0;
+         null === (NT = yT.fade) || void 0 === NT || NT.cancel(), null === (dT = yT.pop) || void 0 === dT || dT.cancel(), yT.element.style.opacity = "1";
+         const xT = yT.element.animate([{
+           opacity: rT
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L417-L445` → after: `L325-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L325-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L325-L334) · [Before (L417-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L417-L445)

```diff
-           opacity: 1,
-           offset: .55
-         }, {
-           opacity: 0
-         }], vx);
-         if (this.animate(this.parts.body, [{
-             transform: "scale(1.12, 0.84)"
-           }, {
-             transform: "scale(0.94, 1.1)",
-             offset: .35
-           }, {
-             transform: "none"
-           }], {
-             duration: 260,
-             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
-           }), this.animate(this.parts.seam, [{
- ... (13 more removed lines; see GitHub link above)
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+         const YT = yT;
+         xT.onfinish = () => {
+           if (YT.fade !== xT) return;
+           const TT = YT.element.animate([{
+             opacity: 1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L449-L489` → after: `L338-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L338-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L338-L345) · [Before (L449-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L449-L489)

```diff
-             duration: 320,
-             easing: "ease-out"
-           }), this.animate(this.parts.ring, [{
-             opacity: .9,
-             transform: "translate(-50%, -50%) scale(0.2)"
-           }, {
-             opacity: 0,
-             transform: "translate(-50%, -50%) scale(3.6)"
-           }], {
-             duration: 520,
-             easing: Ix
-           }), this.animate(this.parts.beam, [{
-             opacity: 0,
-             transform: "translateX(-50%) scaleY(0)"
-           }, {
-             opacity: 1,
- ... (25 more removed lines; see GitHub link above)
+             delay: 936,
+             duration: 864,
+             easing: "cubic-bezier(0.4, 0, 0.7, 1)",
+             fill: "forwards"
+           });
+           TT.startTime = xT.startTime, YT.fade = TT, TT.onfinish = () => {
+             YT.fade === TT && (YT.element.remove(), hT(this.arcs, YT))
+           }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L491` → after: `L347-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L347-L370) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L491)

```diff
-         Vx("pop", Hx), Vx("sparkle", Hx, 2);
+       }
+       drawArcAngle(TT) {
+         const wT = TT.direction - this.cameraHeading;
+         (null === TT.drawnAngle || Math.abs(wT - TT.drawnAngle) > .005) && (TT.drawnAngle = wT, TT.element.style.rotate = `${wT}rad`)
+       }
+       flashEdge(TT, wT) {
+         var NT, dT, yT;
+         if (!this.root) return;
+         let rT = this.flashes.find((wT => null === wT.angle || null === TT ? wT.angle === TT : oT(wT.angle, TT) < .5));
+         if (!rT) {
+           const wT = document.createElement("div");
+           wT.className = "DamageFeedbackFlash";
+           const NT = wT.appendChild(document.createElement("div"));
+           NT.className = "DamageFeedbackFlashGlow", this.root.insertBefore(wT, this.arcLayer), rT = {
+             element: wT,
+             glow: NT,
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L495-L511` → after: `L374-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L374-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L374-L406) · [Before (L495-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L495-L511)

```diff
-           floorY: fx
-         } = this.boxCentre();
-         null === Kx || void 0 === Kx || Kx.burst(Bx, ox, Ex.burstParticles, fx), this.at(rx(Ex.revealAt), (() => {
-           this.reveal()
-         })), this.at(rx(Ex.cardAt), (() => {
-           this.setPhase("card")
-         })), this.at(rx(Ex.buttonsAt), (() => {
-           this.setPhase("done")
-         }))
-       }
-       reveal() {
-         const {
-           timeline: xx,
-           tier: Ex,
-           fx: Hx
-         } = this.options;
- ... (1 more removed lines; see GitHub link above)
+           rx: mT,
+           ry: WT
+         } = function(TT, wT) {
+           const NT = window.innerWidth,
+             dT = window.innerHeight;
+           if (null === TT) return {
+             x: NT / 2,
+             y: dT / 2,
+             rx: 0,
+             ry: 0
+           };
+           const yT = Math.sin(TT),
+             rT = -Math.cos(TT),
+             xT = NT / 2 / Math.max(1e-6, Math.abs(yT)),
+             YT = dT / 2 / Math.max(1e-6, Math.abs(rT)),
+             GT = Math.min(xT, YT),
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L513` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L408-L409) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L513)

```diff
-           transform: "translateY(30%) scale(0.5)"
+           scale: .82,
+           easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L515-L517` → after: `L411-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L411-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L411-L414) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L515-L517)

```diff
-           opacity: 1,
-           transform: "translateY(-4%) scale(1.08)",
-           offset: .6
+           opacity: rT.level,
+           scale: 1,
+           offset: .12,
+           easing: "linear"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L519-L526` → after: `L416-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L416-L418) · [Before (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L519-L526)

```diff
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 520,
-           easing: Ix
-         }), this.animate(this.parts.body, [{
-           opacity: 1,
-           transform: "none"
+           opacity: .8 * rT.level,
+           offset: .38,
+           easing: "cubic-bezier(0.4, 0, 0.7, 1)"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L529` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L421) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L529)

```diff
-           transform: "translateY(25%) scale(0.85)"
+           scale: .92
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L531-L766` → after: `L423-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L423-L428) · [Before (L531-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L531-L766)

```diff
-           duration: 420,
-           delay: 120,
-           easing: "ease-in"
-         }), Vx("sting", Ex), null === Hx || void 0 === Hx || Hx.linger(this.boxCentre().x, xx.buttonsAt - xx.revealAt + 1500, xx.rain)
-       }
-       skip() {
-         var xx;
-         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (xx = this.options.fx) || void 0 === xx || xx.clear());
-         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
-       }
-       cancelAnimations() {
-         for (const xx of this.animations) xx.cancel();
-         this.animations = []
-       }
-       clearTimers() {
-         for (const xx of this.timers) clearTimeout(xx);
- ... (220 more removed lines; see GitHub link above)
+           duration: 520 + 180 * rT.level
+         });
+         rT.animation = FT;
+         const RT = rT;
+         FT.onfinish = () => {
+           RT.animation === FT && (RT.element.remove(), hT(this.flashes, RT))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L769-L787` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L431-L434) · [Before (L769-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L769-L787)

```diff
-       burst(xx, Ex, Hx, Kx) {
-         const rx = zx[this.options.wrap];
-         for (let vx = 0; vx < this.count(Hx); vx++) {
-           const Hx = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
-             vx = Nx(rx.speed);
-           this.add({
-             sprite: Cx(this.sprites.burst),
-             x: xx + 30 * (Math.random() - .5),
-             y: Ex,
-             vx: Math.cos(Hx) * vx,
-             VV: Math.sin(Hx) * vx,
-             gravity: rx.gravity,
-             drag: rx.drag,
-             spin: 14 * (Math.random() - .5),
-             flutterSpeed: rx.flutter ? Nx([8, 16]) : 0,
-             size: Nx([.7, 1.15]),
- ... (3 more removed lines; see GitHub link above)
+       clearHits() {
+         for (const dT of this.arcs) {
+           var TT, wT;
+           null === (TT = dT.fade) || void 0 === TT || TT.cancel(), dT.fade = null, null === (wT = dT.pop) || void 0 === wT || wT.cancel(), dT.element.remove()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L789-L883` → after: `L436-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L436-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L436-L439) · [Before (L789-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L789-L883)

```diff
-         for (let vx = 0; vx < this.count(16 + 8 * this.options.tier); vx++) {
-           const Hx = Math.random() * Math.PI * 2,
-             Kx = Nx([300, 900]);
-           this.add({
-             sprite: this.sprites.spark,
-             x: xx,
-             y: Ex,
-             vx: Math.cos(Hx) * Kx,
-             VV: Math.sin(Hx) * Kx,
-             gravity: 200,
-             drag: .05,
-             size: Nx([.4, .9]),
-             lifeMs: Nx([350, 700]),
-             additive: !0
-           })
-         }
- ... (79 more removed lines; see GitHub link above)
+         this.arcs.length = 0;
+         for (const dT of this.flashes) {
+           var NT;
+           null === (NT = dT.animation) || void 0 === NT || NT.cancel(), dT.element.remove()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L894-L1146` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L445-L446) · [Before (L894-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L894-L1146)

```diff
-     function BE(xx) {
-       let {
-         request: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, Bx.J)(), {
-         userContext: rx
-       } = (0, Yx.c)(), {
-         gift: Gx,
-         preview: Rx
-       } = Ex, {
-         isTouchScreen: tx
-       } = (0, ox.j)(["isTouchScreen"]), Ax = function(xx) {
-         var Ex;
-         const Hx = yx.l.find((Ex => Ex.id === xx));
- ... (237 more removed lines; see GitHub link above)
+     function oT(TT, wT) {
+       return Math.abs(Math.atan2(Math.sin(TT - wT), Math.cos(TT - wT)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1180` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L450) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L1180)

```diff
-       return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
+       return Math.max(0, Math.min(1, TT))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L1182-L1438` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/265.js#L452-L454) · [Before (L1182-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/265.js#L1182-L1438)

```diff
-   },
-   40301: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Qx
-     });
-     var Kx = Hx(12032),
-       rx = Hx(873),
-       vx = Hx(7234),
-       Bx = Hx(12026),
-       ox = Hx(40304),
-       fx = Hx(40364),
-       cx = Hx(40309),
-       Tx = Hx(480),
-       px = Hx.n(Tx),
-       hx = Hx(3130),
-       Px = Hx(40357),
- ... (241 more removed lines; see GitHub link above)
+ 
+     function hT(TT, wT) {
+       const NT = TT.indexOf(wT); - 1 !== NT && TT.splice(NT, 1)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   40288: (xx, Ex, Hx) => {
+   37370: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L6)

```diff
-       default: () => KE
+       MAX_BLOCK_ID: () => dT,
+       armourReductionOf: () => aT,
+       clipSizeOf: () => sT,
+       creativeAltNames: () => xw,
+       creativeCategoryOf: () => QT,
+       creativeItemCategories: () => YT,
+       creativeItemCategoryIcons: () => GT,
+       creativeItemIds: () => tT,
+       descriptionOf: () => PT,
+       displayNameOf: () => jT,
+       dropsNothing: () => vT,
+       enchantmentPerksOf: () => ZT,
+       gunTypeOf: () => nT,
+       harvestsNullLevelOf: () => JT,
+       isDevOnlyItem: () => Nw,
+       itemIsDisabled: () => yw,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L12` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L31-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L12)

```diff
-     var Kx = Hx(76);
-     const rx = "newPlayerDeal",
-       vx = 36e5,
-       Bx = [4, 12, 20, 20, 30];
-     const ox = 12 * vx;
+     const dT = 8826,
+       yT = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       rT = "S-$SW$$R&$KX2$)$'$)$4$)$X*$I6$-$%$%$ZT1$OU1$%%%$]5$b7$JY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$GP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$LG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       xT = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       YT = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       GT = {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L54-L58) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L15)

```diff
-       return xx - ox
+       let wT = null;
+       return NT => {
+         var dT;
+         return wT ??= (0, VT.v)(TT, 10398), null !== (dT = wT[NT]) && void 0 !== dT ? dT : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L20` → after: `L63-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L63-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L63-L68) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L20)

```diff
-       return Ex >= Kx && Ex < Hx && (null === xx.lastShownAt || xx.lastShownAt < Kx)
+       let yT = null,
+         rT = [];
+       return TT => {
+         const xT = dT(TT);
+         if (0 !== xT) return null === yT && (yT = wT.split(VT.n), rT = new Array(yT.length)), rT[xT - 1] ??= NT(yT[xT - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L23-L31` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L71-L72) · [Before (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L23-L31)

```diff
-     function Tx(xx, Ex) {
-       const {
-         arrival: Hx,
-         now: Kx,
-         endsAt: rx,
-         playedOnDevice: ox
-       } = Ex;
-       return !(Kx >= rx || !ox) && (!(!cx(xx, Kx, rx) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === Hx && Kx - xx.lastShownAt >= (fx = xx.shownCount, Bx[Math.min(Math.max(fx, 1), Bx.length) - 1] * vx));
-       var fx
+     function BT(TT) {
+       return TT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L63-L128` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L76) · [Before (L63-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L63-L128)

```diff
-       let {
-         shownView: Ex,
-         close: Hx,
-         shownAt: rx
-       } = xx;
-       const {
-         t: vx
-       } = (0, Xx.J)(), Bx = (0, Dx.T)(), {
-         purchaseUnderWay: ox,
-         notice: fx,
-         needsLogin: cx,
-         buyPack: Tx
-       } = (0, yx.g)("popup", (() => {
-         Hx(!1)
-       })), px = null === Bx;
-       (0, Kx.useEffect)((() => {
- ... (50 more removed lines; see GitHub link above)
+       return TT === VT.e ? null : (0, VT.x)(TT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L132-L138` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L104-L108) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L132-L138)

```diff
-       let {
-         arm: Ex,
-         children: Hx
-       } = xx;
-       return (0, Kx.useEffect)((() => {
-         (0, Dx.L)(!0)
-       }), []), (0, Dx.X)(Ex, "popup"), Hx
+       const wT = RT(TT);
+       return null !== wT ? wT : uT(AT, TT, (() => {
+         const wT = (0, oT.f)(TT);
+         return void 0 === wT ? void 0 : (0, VT.A)(wT)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L142-L165` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L112-L115) · [Before (L142-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L142-L165)

```diff
-       let Ex = null;
-       const Hx = {
-         current: 1 / 0
-       };
-       let Kx = () => {};
-       ux.NotificationProvider.showCustomPopup({
-         body: rx => (Kx = rx, (0, Ux.jsx)(Mx, {
-           arm: xx.arm,
-           children: (0, Ux.jsx)(kx, {
-             shownView: xx,
-             close: xx => {
-               Ex ??= xx, rx()
-             },
-             shownAt: Hx
-           })
-         })),
- ... (8 more removed lines; see GitHub link above)
+       const wT = ST(TT);
+       return null !== wT ? wT : uT(DT, TT, (() => {
+         var wT;
+         return null !== (wT = (0, VT.z)(jT(TT))) && void 0 !== wT ? wT : void 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L174-L180` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L120) · [Before (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L174-L180)

```diff
-       const Ex = Date.now() + Ox;
-       return new Promise((Hx => {
-         const Kx = () => {
-           xx() ? (0, bx.g)() || ux.NotificationProvider.hasPopup() || (0, Ax.m)() || (0, Dx.t)() || null !== Px.d.get("openEverythingMenuName") ? Date.now() > Ex ? Hx(!1) : setTimeout(Kx, Lx) : Hx(!0) : Hx(!1)
-         };
-         Kx()
-       }))
+       return fT(TT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L186-L188` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L123-L124) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L186-L188)

```diff
-     function Cx(xx, Ex) {
-       var Hx;
-       return (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.accountId) === Ex && Nx.shownCount === xx.shownCount
+     function zT(TT) {
+       return kT(TT)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L192` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L127-L128) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L191-L192)

```diff
-     function sx(xx, Ex, Hx) {
-       return !!Cx(Ex, Hx) && (Nx = null, (0, Dx.z)(Hx), Jx(xx), !0)
+     function sT(TT) {
+       return XT(TT)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L194-L221` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L130-L132) · [Before (L194-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L194-L221)

```diff
-     async function xE(xx, Ex, Hx, Kx) {
-       if (zx) return !1;
-       let rx;
-       zx = !0;
-       try {
-         rx = await async function(xx) {
-           const {
-             newPlayerDeal: Ex,
-             counted: Hx
-           } = await (0, Gx.postJsonWithMetricsCookiesAndJsonResponse)(`${dx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: xx
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: Ex,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function aT(TT) {
+       return UT(TT)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L225-L301` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L135-L136) · [Before (L225-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L225-L301)

```diff
-     function HE(xx, Ex, Hx, rx, vx) {
-       var Bx;
-       const {
-         gameState: ox
-       } = (0, Px.j)(["gameState"]), hx = "landingPage" === ox, {
-         pointing: Zx
-       } = (0, tx.j)(), jx = (0, Kx.useRef)(Zx);
-       jx.current = Zx;
-       const Yx = (0, Kx.useRef)(xx);
-       Yx.current = xx;
-       const dx = (0, Kx.useRef)(Ex);
-       dx.current = Ex;
-       const Gx = (0, Kx.useRef)(Hx);
-       Gx.current = Hx;
-       const [ux, Ax] = (0, Kx.useState)(null), bx = (0, Kx.useRef)(0), Qx = (0, Kx.useRef)(0), nx = (0, Kx.useRef)(!1), wx = (0, Kx.useCallback)((xx => {
-         "open" === function(xx) {
- ... (61 more removed lines; see GitHub link above)
+     function pT(TT) {
+       return lT(TT)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L304-L393` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L139-L140) · [Before (L304-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L304-L393)

```diff
-     function KE() {
-       const {
-         userContext: xx
-       } = (0, nx.c)(), Ex = (0, Zx.usePurchasesAllowed)(), [Hx, vx] = (0, Kx.useState)(Fx.n);
-       (0, Kx.useEffect)((() => (vx((0, Fx.n)()), (0, Fx.p)(vx))), []);
-       const Bx = (0, Dx.c)(xx);
-       ! function(xx, Ex, Hx) {
-         const [vx, Bx] = (0, Kx.useState)(0);
-         (0, Kx.useEffect)((() => {
-           if (!Ex || null === xx) return;
-           if (null !== Hx) return void(0, Dx.J)(xx, (0, Fx.g)());
-           if (null !== (0, Dx.g)(xx)) return;
-           let Kx, vx = !1;
-           return (0, Yx.getBillingClient)().getOfferings(rx).then((Ex => {
-             let {
-               offering: Hx
- ... (74 more removed lines; see GitHub link above)
+     function nT(TT) {
+       return bT(TT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L416-L430` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L144) · [Before (L416-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L416-L430)

```diff
-       let {
-         endsAt: Ex,
-         className: Hx,
-         children: Kx
-       } = xx;
-       return (0, Zx.jsxs)(ox.b, {
-         level: 2,
-         as: "span",
-         className: vx()("NewPlayerDealClock", Hx),
-         children: [(0, Zx.jsx)(Tx.c, {
-           name: "hourglass"
-         }), (0, Zx.jsx)(cx.g, {
-           toTime: Ex
-         }), Kx]
-       })
+       return 0 !== eT(TT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L434-L505` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L148) · [Before (L434-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L434-L505)

```diff
-       let {
-         offered: Ex,
-         needsLogin: Hx,
-         busy: Kx,
-         highlight: rx,
-         lit: cx,
-         onBuy: Tx
-       } = xx;
-       const {
-         t: jx
-       } = (0, Bx.J)(), {
-         pack: Yx
-       } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
-         usual: Yx.usualGems.toLocaleString(),
-         bonus: (Yx.gems - Yx.usualGems).toLocaleString()
-       });
- ... (56 more removed lines; see GitHub link above)
+       return LT(TT)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L509-L547` → after: `L152-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L152-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L152-L180) · [Before (L509-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L509-L547)

```diff
-       let {
-         view: Ex,
-         needsLogin: Hx,
-         busy: rx,
-         highlight: fx,
-         lit: cx = !1,
-         limitBelow: Tx = !0,
-         onBuy: px
-       } = xx;
-       const {
-         t: hx
-       } = (0, Bx.J)();
-       return (0, Zx.jsxs)("div", {
-         className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
-           children: [Ex > 0 && (0, Zx.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       return 0 !== gT(TT)
+     }
+ 
+     function CT(TT) {
+       const wT = ET(TT);
+       if (void 0 === wT || wT.startsWith(VT.k)) return null === wT || void 0 === wT ? void 0 : wT.slice(VT.k.length);
+       const NT = (0, oT.f)(TT);
+       return void 0 === NT ? void 0 : `${NT}${VT.n}${wT}`
+     }
+ 
+     function ZT(TT) {
+       var wT;
+       return null !== (wT = iT(TT)) && void 0 !== wT ? wT : hT
+     }
+     let IT = null;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L576-L579` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L184-L189) · [Before (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L576-L579)

```diff
-       null !== xx && (0, Yx.q)(xx) || ((0, rx.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Ex.pack.packageId}`
-       }), null !== xx && (0, Yx.x)(xx), Rx(Ex.pack.gems))
+       var NT;
+       return 0 !== ((null !== (NT = KT(TT)) && void 0 !== NT ? NT : 0) & wT)
+     }
+ 
+     function Tw(TT) {
+       return HT(TT, VT.d.OnlyInSearch)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L583-L590` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L193) · [Before (L583-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L583-L590)

```diff
-       Tx.NotificationProvider.showCustomPopup({
-         body: Ex => (0, Gx.jsx)(tx, {
-           gems: xx,
-           close: Ex
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return HT(TT, VT.d.OnlyInCategory)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L594-L617` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L197) · [Before (L594-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L594-L617)

```diff
-       let {
-         gems: Ex,
-         close: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, cx.J)();
-       return (0, Gx.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, Gx.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, Gx.jsx)(Px.c, {
-             name: "circle-check"
-           }), (0, Gx.jsx)(Zx.c, {
-             amount: Ex
-           }), (0, Gx.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       return HT(TT, VT.d.DevOnly)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L621-L668` → after: `L201-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L201-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L201-L221) · [Before (L621-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L621-L668)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: Hx
-       } = (0, px.c)(), rx = (xx, Hx) => {
-         Ex(), (0, vx.b)(xx, Hx, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: ox,
-         notice: cx,
-         buy: Tx
-       } = (0, Bx.c)(rx), hx = (0, fx.usePageBillingEligible)(Hx), Px = (0, Sx.n)(), Zx = null === Px ? !hx : Px.guest && !Hx.isLoggedIn();
-       return {
-         purchaseUnderWay: ox,
-         notice: cx,
-         needsLogin: Zx,
- ... (32 more removed lines; see GitHub link above)
+       return !HT(TT, VT.d.HiddenByDefault) && void 0
+     }
+ 
+     function yw(TT, wT, NT, dT) {
+       var yT;
+       const rT = null !== (yT = KT(TT)) && void 0 !== yT ? yT : 0;
+       return 0 !== (rT & VT.d.DisabledInPublicLobbies) && wT || 0 !== (rT & VT.d.DisabledInProduction) && !0 || !NT || !dT && 0 !== (rT & VT.d.DevOnly)
+     }
+     let rw = null;
+ 
+     function xw() {
+       if (null === rw) {
+         const TT = xT.split(VT.n),
+           wT = new Map,
+           NT = new VT.p(rT);
+         let dT = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L672-L673` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/266.js#L227) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/266.js#L672-L673)

```diff
-   },
-   37583: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/267.js#L4-L230) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   37593: (xx, Ex, Hx) => {
+   39597: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => kT,
+       f: () => XT,
+       j: () => lT
+     });
+     var dT = NT(39583),
+       yT = NT(5993),
+       rT = NT(39604),
+       xT = NT(5997);
+     const YT = new(NT(39611).d)(new URL(NT.p + NT.u(44), NT.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var GT = NT(1118),
+       oT = NT(120);
+ ... (211 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L8` → after: `L234-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L234-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/267.js#L234-L596) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/267.js#L8)

```diff
-     const Kx = 10
+     const dT = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       yT = {
+         ...dT,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       rT = {
+         player: dT,
+         store: yT,
+         showcase: {
+           ...yT,
+ ... (347 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L6)

```diff
-   40207: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Yx,
+   40182: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => rT
+     });
+     var dT = NT(78),
+       yT = NT(5331);
+ 
+     function rT(TT, wT, NT) {
+       const rT = (0, dT.useRef)(null),
+         {
+           width: xT,
+           height: YT
+         } = (0, yT.d)(TT);
+       (0, dT.useEffect)((() => {
+         const NT = wT(TT.current);
+         return rT.current = NT, () => {
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L10-L39` → after: `L35-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L35-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L35-L120) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L10-L39)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(4199),
-       Bx = Hx(40217),
-       ox = Hx(40228),
-       fx = Hx(1391),
-       cx = Hx(40215),
-       Tx = Hx(40225),
-       px = Hx(1482);
- 
-     function hx(xx) {
-       let {
-         achievementKey: Ex,
-         unlockedAt: Hx
-       } = xx;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     var dT = NT(40161),
+       yT = NT(40156);
+ 
+     function rT(TT, wT) {
+       let [NT, dT, yT] = TT;
+       return [0, .5, 1].map((TT => ({
+         timeFraction: TT,
+         rotation: {
+           zy: "catmull-rom-spline",
+           point: [NT, dT, yT + (.5 === TT ? wT : 0)]
+         }
+       })))
+     }
+ 
+     function xT(TT, wT, NT) {
+       return {
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L44-L154` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L125-L134) · [Before (L44-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L44-L154)

```diff
-       let {
-         unlock: Hx,
-         onPick: Kx
-       } = xx;
-       const {
-         t: rx
-       } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
-       if (null !== Hx.achKey && !vx) return null;
-       const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
-         achievementKey: Hx.achKey,
-         unlockedAt: Hx.achUnlockedAt
-       }) : (0, px.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: rx("achievements:secretTitle"),
-         children: (0, px.jsx)(Zx, {
-           scope: Hx.achScope
- ... (95 more removed lines; see GitHub link above)
+       return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
+     }
+   },
+   37422: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => rT,
+       g: () => oT
+     });
+     var dT = NT(1944),
+       yT = NT(37431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L159` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L324-L325) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L159)

```diff
-         view: Hx
+         players: wT,
+         className: NT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L161-L183` → after: `L327-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L327-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L327-L364) · [Before (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L161-L183)

```diff
-       const {
-         t: fx,
-         selectedLanguage: cx
-       } = (0, rx.J)();
-       if (!Kx.e && 0 === Hx.achShowcase.length) return null;
-       const px = (0, Kx.i)(null !== (Ex = Hx.achXp) && void 0 !== Ex ? Ex : 0);
-       return (0, Tx.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [Kx.e && (0, Tx.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, ox.K)(fx, cx.code, px),
-           style: {
-             color: (0, Kx.f)(px.level)
-           },
-           children: [(0, Tx.jsx)(vx.c, {
-             name: "trophy"
- ... (7 more removed lines; see GitHub link above)
+       const yT = (0, dT.useRef)(null),
+         VT = (0, dT.useMemo)((() => wT.map((TT => {
+           let {
+             cosmetics: wT,
+             size: NT,
+             heldGun: dT
+           } = TT;
+           return {
+             cosmetics: wT,
+             size: NT,
+             uE: dT.name,
+             animation: dT.aimed ? YT.c : YT.e
+           }
+         }))), [wT]),
+         hT = function(TT) {
+           const [wT, NT] = (0, dT.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L185-L245` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/268.js#L366) · [Before (L185-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/268.js#L185-L245)

```diff
-     }
-   },
-   40241: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => hx,
-       i: () => fx,
-       m: () => px,
-       q: () => cx,
-       s: () => Bx,
-       t: () => ox
-     });
-     var Kx = Hx(40217),
-       rx = Hx(4202),
-       vx = Hx(4199);
- 
-     function Bx(xx) {
- ... (45 more removed lines; see GitHub link above)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [267, 269];
+ export const ids = [269];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L7)

```diff
-   42562: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Zx,
-       e: () => hx
+   66675: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       MobPreview: () => hT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L9-L10)

```diff
-     Hx(42570);
-     var Kx = Hx(1311),
+     var dT = NT(78),
+       yT = NT(1318),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L12-L67` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L11-L14) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L12-L67)

```diff
-       vx = Hx(1391),
-       Bx = Hx(1475),
-       ox = Hx(40215),
-       fx = Hx(42558),
-       cx = Hx(40225),
-       Tx = Hx(42579),
-       px = Hx(1482);
- 
-     function hx() {
-       const {
-         t: xx
-       } = (0, vx.J)();
-       return (0, px.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: xx("achievements:unverifiedHint"),
-         children: xx("achievements:unverified")
- ... (40 more removed lines; see GitHub link above)
+       xT = NT(40182),
+       YT = NT(37413),
+       GT = NT(40153),
+       oT = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L70-L84` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L17) · [Before (L70-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L70-L84)

```diff
-       let {
-         snapshot: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, vx.J)();
-       return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, px.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Hx("achievements:creatorGames")
-         }), (0, px.jsx)(Px, {
-           snapshot: Ex
-         })]
-       })
+       return YT.j.openMob(TT)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L86-L87` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L19) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L86-L87)

```diff
- 
-     function jx(xx) {
+     const hT = (0, dT.memo)((function(TT) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L89` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L21-L24) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L89)

```diff
-         view: Ex
+         mobType: wT,
+         variation: NT = null,
+         animation: yT = GT.h,
+         className: YT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L91-L125` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L26-L34) · [Before (L91-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L91-L125)

```diff
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
-       return (0, px.jsxs)(Bx.b, {
-         level: 2,
-         surface: Tx ? "panel" : "card",
-         className: rx()("AchievementRow", {
-           Locked: Tx
-         }),
-         children: [(0, px.jsx)(ox.e, {
-           className: "AchievementRowIcon",
-           scope: Ex.scope,
-           id: Ex.id,
-           locked: Tx
-         }), (0, px.jsxs)("div", {
- ... (19 more removed lines; see GitHub link above)
+       const hT = (0, dT.useRef)(null),
+         mT = (0, dT.useMemo)((() => ({
+           mobType: wT,
+           variation: NT,
+           animation: yT
+         })), [wT, NT, yT]);
+       return (0, xT.b)(hT, VT, mT), (0, oT.jsx)("div", {
+         className: rT()("MobPreview", YT),
+         ref: hT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L127` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L36) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L127)

```diff
-     }
+     }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L129` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L38) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L129)

```diff
-   42529: (xx, Ex, Hx) => {
+   40182: (TT, wT, NT) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L131-L132` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L40) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L131-L132)

```diff
-       d: () => fx,
-       f: () => ox
+       b: () => rT
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L134-L141` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L42-L43) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L134-L141)

```diff
-     var Kx = Hx(4202),
-       rx = Hx(1391),
-       vx = Hx(40225),
-       Bx = Hx(1482);
- 
-     function ox(xx) {
-       return `AchievementDifficulty-${xx}`
-     }
+     var dT = NT(78),
+       yT = NT(5331);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L143-L163` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L45-L60) · [Before (L143-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L143-L163)

```diff
-     function fx(xx) {
-       let {
-         difficulty: Ex,
-         labelShown: Hx = !0
-       } = xx;
-       const {
-         t: fx
-       } = (0, rx.J)(), cx = Kx.d.indexOf(Ex) + 1;
-       return (0, Bx.jsxs)("span", {
-         className: `AchievementDifficultyPips ${ox(Ex)}`,
-         children: [(0, Bx.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Kx.d.map(((xx, Ex) => (0, Bx.jsx)("span", {
-             className: Ex < cx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, xx)))
- ... (5 more removed lines; see GitHub link above)
+     function rT(TT, wT, NT) {
+       const rT = (0, dT.useRef)(null),
+         {
+           width: xT,
+           height: YT
+         } = (0, yT.d)(TT);
+       (0, dT.useEffect)((() => {
+         const NT = wT(TT.current);
+         return rT.current = NT, () => {
+           NT.close(), rT.current = null
+         }
+       }), [TT, wT]), (0, dT.useEffect)((() => {
+         xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
+       }), [xT, YT]), (0, dT.useEffect)((() => {
+         rT.current.show(NT)
+       }), [NT])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L166` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L63) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L166)

```diff
-   40215: (xx, Ex, Hx) => {
+   40153: (TT, wT, NT) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L168` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L65-L67) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L168)

```diff
-       e: () => Sx
+       c: () => mT,
+       e: () => hT,
+       h: () => GT
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L170-L181` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L69-L70) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L170-L181)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40217),
-       ox = Hx(4199),
-       fx = Hx(4202);
-     const cx = new Map([
-       [fx.eb, () => Hx.e(325).then((() => Hx(53031))).then((xx => xx.default))]
-     ]);
-     var Tx = Hx(1700),
-       px = Hx(1482);
-     const hx = new Map;
+     var dT = NT(40161),
+       yT = NT(40156);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L183-L200` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L72-L78) · [Before (L183-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L183-L200)

```diff
-     function Px(xx) {
-       var Ex;
-       const [Hx, rx] = (0, Kx.useState)(null);
-       return (0, Kx.useEffect)((() => {
-         if (null === xx || hx.has(xx) || ! function(xx) {
-             return cx.has(xx)
-           }(xx)) return;
-         let Ex = !0;
-         return async function(xx) {
-           const Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx).get(xx);
-           return Ex ? Ex().catch((Ex => (console.error(`Failed to load achievement art for ${xx}`, Ex), null))) : null
-         }(xx).then((Hx => {
-           null !== Hx && (hx.set(xx, Hx), Ex && rx({
-             scope: xx,
-             art: Hx
-           }))
- ... (2 more removed lines; see GitHub link above)
+     function rT(TT, wT) {
+       let [NT, dT, yT] = TT;
+       return [0, .5, 1].map((TT => ({
+         timeFraction: TT,
+         rotation: {
+           zy: "catmull-rom-spline",
+           point: [NT, dT, yT + (.5 === TT ? wT : 0)]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L202` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L80) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L202)

```diff
-       }), [xx]), null === xx ? null : (null === Hx || void 0 === Hx ? void 0 : Hx.scope) === xx ? Hx.art : null !== (Ex = hx.get(xx)) && void 0 !== Ex ? Ex : null
+       })))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L207-L260` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L83-L110) · [Before (L207-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L207-L260)

```diff
-     function Yx(xx) {
-       let {
-         src: Ex,
-         silhouette: Hx
-       } = xx;
-       const [rx] = (0, Kx.useState)((() => jx++)), [vx, Bx] = (0, Kx.useState)(!1);
-       if (vx) return null;
-       const ox = `AchievementArtOutline${rx}${Hx?"Silhouette":""}`;
-       return (0, px.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, px.jsxs)("filter", {
-           id: ox,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, px.jsx)("feComponentTransfer", {
-             in: Hx ? "SourceAlpha" : "SourceGraphic",
- ... (38 more removed lines; see GitHub link above)
+     function xT(TT, wT, NT) {
+       return {
+         iy: 3200,
+         loop: !0,
+         jy: {
+           Root: {
+             timeline: [0, .5, 1].map((TT => ({
+               timeFraction: TT,
+               position: {
+                 zy: "catmull-rom-spline",
+                 point: [0, .5 === TT ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((TT => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L262-L263` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L112-L113) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L262-L263)

```diff
-         })]
-       })
+         }
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L265-L301` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L115-L120) · [Before (L265-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L265-L301)

```diff
-     const Sx = (0, Kx.memo)((function(xx) {
-       let {
-         scope: Ex,
-         id: Hx,
-         locked: Kx,
-         hidden: rx = !1,
-         lockBadge: fx = !0,
-         className: cx
-       } = xx;
-       const hx = Px(rx ? null : Ex),
-         Zx = hx && Object.hasOwn(hx, Hx) ? hx[Hx] : null,
-         jx = rx ? null : function(xx, Ex) {
-           var Hx, Kx;
-           return null !== (Hx = null === (Kx = Bx.c.getDefinition((0, ox.f)(xx, Ex))) || void 0 === Kx ? void 0 : Kx.category) && void 0 !== Hx ? Hx : null
-         }(Ex, Hx);
-       return (0, px.jsxs)("span", {
- ... (21 more removed lines; see GitHub link above)
+     const YT = xT([0, 0, 0], [0, 0, 0], .07),
+       GT = (0, yT.d)((0, dT.e)(YT), "mobIdle"),
+       oT = xT([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       VT = xT([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       hT = (0, yT.d)((0, dT.e)(oT), "gunReady"),
+       mT = (0, yT.d)((0, dT.e)(VT), "gunAimed")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L303` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L122) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L303)

```diff
-   42558: (xx, Ex, Hx) => {
+   37431: (TT, wT, NT) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L305` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L124) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L305)

```diff
-       d: () => ox
+       c: () => rT
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L307-L347` → after: `L126-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L126-L144) · [Before (L307-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L307-L347)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(1391),
-       Bx = Hx(1482);
- 
-     function ox(xx) {
-       let {
-         value: Ex,
-         target: Hx,
-         compact: Kx = !1
-       } = xx;
-       const {
-         t: ox,
-         selectedLanguage: fx
-       } = (0, vx.J)(), cx = ox("achievements:progress", {
-         value: Ex.toLocaleString(fx.code),
- ... (25 more removed lines; see GitHub link above)
+     const dT = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       yT = {
+         ...dT,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       rT = {
+         player: dT,
+         store: yT,
+         showcase: {
+           ...yT,
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L349-L351` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L146-L149) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L349-L351)

```diff
-   53402: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => Ux
+   37422: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => rT,
+       g: () => oT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L353-L358` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L151-L152) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L353-L358)

```diff
-     var Kx = Hx(76),
-       rx = Hx(452),
-       vx = Hx(25),
-       Bx = Hx(42469),
-       ox = Hx(2011),
-       fx = Hx(42471);
+     var dT = NT(1944),
+       yT = NT(37431);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L361-L369` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L155-L158) · [Before (L361-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L361-L369)

```diff
-       switch (xx.kind) {
-         case "unlock":
-           return [xx.event.key];
-         case "moreUnlocks":
-           return xx.events.map((xx => xx.key));
-         case "backfill":
-           return xx.backfill.keys;
-         case "claimed":
-           return xx.claimed.keys
+       var wT;
+       return {
+         ...yT.c.store,
+         yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L374-L380` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L163-L165) · [Before (L374-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L374-L380)

```diff
-       return "moreUnlocks" === xx.kind && "moreUnlocks" === Ex.kind ? {
-         kind: "moreUnlocks",
-         events: [...xx.events, ...Ex.events]
-       } : "claimed" === xx.kind && "claimed" === Ex.kind ? {
-         kind: "claimed",
-         claimed: (0, fx.f)(xx.claimed, Ex.claimed)
-       } : null
+       TT instanceof Promise ? TT.then(wT).catch((TT => {
+         console.error("Couldn't open the preview", TT)
+       })) : wT(TT)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L382-L425` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L167-L171) · [Before (L382-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L382-L425)

```diff
-     var px = Hx(2028),
-       hx = (Hx(40204), Hx(1311)),
-       Px = Hx.n(hx),
-       Zx = Hx(142),
-       jx = Hx(4199),
-       Yx = Hx(40217),
-       Sx = Hx(4202),
-       dx = Hx(1391),
-       Gx = Hx(2809),
-       ux = Hx(2812),
-       ax = Hx(42499),
-       Rx = Hx(42605),
-       tx = Hx(42562),
-       Ax = Hx(40215),
-       bx = Hx(42529),
-       Qx = Hx(40225),
- ... (28 more removed lines; see GitHub link above)
+     class YT {
+       constructor(TT) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
+           this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L427-L468` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L173-L175) · [Before (L427-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L427-L468)

```diff
-       const vx = (0, jx.i)(xx),
-         Bx = Yx.c.getDefinition(xx);
-       return vx && Bx ? {
-         key: xx,
-         scope: vx.scope,
-         id: vx.name,
-         title: Bx.title,
-         description: Bx.description,
-         difficulty: (0, Sx.K)(Bx),
-         claimXp: (0, Sx._)(Bx),
-         reward: Yx.c.getReward(xx),
-         creatorGameName: null,
-         companion: Kx
-       } : (console.warn(`No achievement ${xx} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       show(TT) {
+         var wT;
+         this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L470-L512` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L177-L182) · [Before (L470-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L470-L512)

```diff
-       const ox = function(xx, Ex, Hx, Kx) {
-           const rx = Hx.filter((xx => Kx.unclaimed.includes(xx.key)));
-           let vx = 0;
-           for (const fx of rx) vx += fx.claimXp;
-           const Bx = xx => Kx.rewardScopes.includes(xx.scope),
-             [ox] = rx;
-           if (1 === rx.length && ox.reward && !Bx(ox)) return (0, Qx.H)(xx, Ex, vx, [ox.reward], ox.scope);
-           const cx = (0, fx.h)(rx.map((xx => Bx(xx) ? xx.reward : null)));
-           return (0, Qx.H)(xx, Ex, vx, cx, null)
-         }(xx, Ex, Kx, rx),
-         cx = vx && null !== ox ? xx("achievements:toastToClaim", {
-           what: ox
-         }) : ox;
-       if ("backfill" === Hx.kind) return {
-         name: (0, Qx.D)(xx, Ex, Hx.backfill.scope, Hx.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       resize(TT, wT) {
+         var NT;
+         this.size = {
+           width: TT,
+           height: wT
+         }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L514-L520` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L184-L186) · [Before (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L514-L520)

```diff
-       return {
-         name: xx("achievements:toastMoreUnlocked", {
-           count: Bx
-         }),
-         happened: null,
-         gains: cx,
-         description: null
+       close() {
+         var TT;
+         this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L523-L610` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L189) · [Before (L523-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L523-L610)

```diff
- 
-     function Vx(xx, Ex) {
-       return "claimed" !== xx.kind && cx(xx).some((xx => Ex.claimable.includes(xx)))
-     }
- 
-     function Ix(xx) {
-       const Ex = function(xx, Ex) {
-         const Hx = cx(xx).flatMap((xx => {
-           var Hx;
-           return Ex.claimable.includes(xx) && null !== (Hx = Fx(xx, Ex)) && void 0 !== Hx ? Hx : []
-         }));
-         return Hx.length > 0 ? Xx(Hx).key : null
-       }(xx, Bx.achievementClientState.getSnapshot());
-       null !== Ex && (0, Rx.k)(Ex), vx.d.set({
-         openEverythingMenuName: rx.t
-       })
- ... (72 more removed lines; see GitHub link above)
+     class GT {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L612` → after: `L191-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L191-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L191-L198) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L612)

```diff
-         this.options = xx, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
+           if (this.closed) TT.close();
+           else {
+             this.opened = TT, null !== this.size && TT.resize(...this.size);
+             for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
+             null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
+           }
+         }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L614-L629` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L200-L201) · [Before (L614-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L614-L629)

```diff
-       attach(xx) {
-         const Ex = [xx.onUnlock((xx => {
-           this.push(xx)
-         })), xx.onBackfill((xx => {
-           this.pushBackfill(xx)
-         })), xx.onClaimed((xx => {
-           this.pushClaimed(xx)
-         })), xx.subscribe((() => {
-           !0 === xx.getSnapshot().hidden && this.clear()
-         })), ox.l.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const xx of Ex) xx();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L631-L632` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L203-L205) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L631-L632)

```diff
-       setHeld(xx) {
-         this.isHeld = xx, this.feed()
+       isReady() {
+         var TT, wT;
+         return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L634-L635` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L207-L209) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L634-L635)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((xx => "claimed" === xx.kind)), ox.l.hideAchievements((xx => "claimed" !== xx.kind))
+       setCosmetic(TT, wT) {
+         var NT;
+         this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L637-L640` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L211-L213) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L637-L640)

```diff
-       push(xx) {
-         this.pending.push(xx), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(TT) {
+         var wT;
+         null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L642-L646` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L215-L217) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L642-L646)

```diff
-       pushBackfill(xx) {
-         !this.options.isAchievementsMenuOpen() && xx.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: xx
-         })
+       playEmote(TT) {
+         var wT;
+         null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L648-L652` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L219-L221) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L648-L652)

```diff
-       pushClaimed(xx) {
-         xx.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: xx
-         })
+       setArmour(TT) {
+         var wT;
+         this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L654-L655` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L223-L225) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L654-L655)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], ox.l.hideAchievements((() => !0))
+       setParked(TT) {
+         var wT;
+         this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L657-L673` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L227-L229) · [Before (L657-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L657-L673)

```diff
-       flush() {
-         const xx = this.pending.filter((xx => {
-           var Ex, Hx, Kx;
-           return this.options.isAnnounceable(xx.key) && (null === (Ex = null === (Hx = (Kx = this.options).announcesUnlock) || void 0 === Hx ? void 0 : Hx.call(Kx, xx.key)) || void 0 === Ex || Ex)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const Ex of xx) {
-             const xx = this.getCards(),
-               Hx = xx.filter((xx => "unlock" === xx.kind)).length < 3 && !xx.some((xx => "moreUnlocks" === xx.kind));
-             this.enqueue(Hx ? {
-               kind: "unlock",
-               event: Ex
-             } : {
-               kind: "moreUnlocks",
-               events: [Ex]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setStill(TT) {
+         var wT;
+         this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L675-L676` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L231-L233) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L675-L676)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       setOrbit(TT) {
+         var wT;
+         null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L678-L679` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L235-L237) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L678-L679)

```diff
-       getShownCards() {
-         return ox.l.getToasts().flatMap((xx => "achievement" === xx.kind ? [xx.card] : []))
+       resetCamera() {
+         var TT;
+         null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L681-L686` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L239-L241) · [Before (L681-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L681-L686)

```diff
-       enqueue(xx) {
-         for (const [Ex, Hx] of this.waiting.entries()) {
-           const Kx = Tx(Hx, xx);
-           if (Kx) return void(this.waiting[Ex] = Kx)
-         }
-         this.waiting.push(xx), this.feed()
+       async untilDrawn(TT) {
+         var wT;
+         await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L688-L691` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L243-L245) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L688-L691)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       resize() {
+         for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
+         this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L693-L701` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L247-L249) · [Before (L693-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L693-L701)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((xx => !ox.l.joinAchievement((Ex => Tx(Ex, xx))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && ox.l.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [xx, ...Ex] = this.waiting;
-             this.waiting = Ex, ox.l.showAchievement("moreUnlocks" === xx.kind && 1 === xx.events.length ? {
-               kind: "unlock",
-               event: xx.events[0]
-             } : xx)
-           }
+       close() {
+         var TT;
+         this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L757-L759` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L253-L257) · [Before (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L757-L759)

```diff
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = xx, this.now = Ex, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.host = null, this.makeDefault = null
+       }
+       setHost(TT) {
+         this.host = TT
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L761-L762` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L259-L260) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L761-L762)

```diff
-       get() {
-         return this.rarities
+       setDefaultHost(TT) {
+         this.makeDefault = TT
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L766` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L262-L265) · [Before (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L764-L766)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L769-L777` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L269-L270) · [Before (L769-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L769-L777)

```diff
-       load() {
-         const xx = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && xx - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = xx, this.fetchRarities().then((xx => {
-           this.mocked || this.set(vx(xx))
-         }), (xx => {
-           console.error("Failed to load achievement rarities", xx)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(TT) {
+         return new YT(this.current().openMob(TT))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L779-L780` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L272-L273) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L779-L780)

```diff
-       setMock(xx) {
-         this.mocked = !0, this.set(vx(xx))
+       openPet(TT) {
+         return new YT(this.current().openPet(TT))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L782-L784` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L275-L276) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L782-L784)

```diff
-       set(xx) {
-         this.rarities = xx;
-         for (const Ex of this.listeners) Ex()
+       openMobLineup(TT) {
+         return new YT(this.current().openMobLineup(TT))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L786-L999` → after: `L278-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L278-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L278-L285) · [Before (L786-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L786-L999)

```diff
-     }((async () => Bx.d.makeSocialApiRequest("/social/get-achievement-rarity", await ox.userContextManager.getCurrentUserContext())));
- 
-     function px() {
-       const [xx, Ex] = (0, Kx.useState)((() => Tx.get()));
-       return (0, Kx.useEffect)((() => (Tx.load(), Ex(Tx.get()), Tx.subscribe((() => {
-         Ex(Tx.get())
-       })))), []), xx
-     }
-     const hx = (0, Kx.createContext)(null);
- 
-     function Px() {
-       const xx = (0, Kx.useContext)(hx),
-         {
-           gameState: Ex
-         } = (0, fx.j)(["gameState"]),
-         {
- ... (198 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(TT, wT) {
+         return new GT(this.current().openCharacter(TT, wT))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1011` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L289) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1011)

```diff
-   42579: (xx, Ex, Hx) => {
+   37413: (TT, wT, NT) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1013-L1014` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L291-L293) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1013-L1014)

```diff
-       d: () => Bx,
-       e: () => vx
+       c: () => dT.c,
+       f: () => xT,
+       j: () => dT.g
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1016-L1022` → after: `L295-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L295-L303) · [Before (L1016-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1016-L1022)

```diff
-     var Kx = Hx(4199);
- 
-     function rx(xx, Ex) {
-       let Hx = 0;
-       for (const vx in xx.unlocks) {
-         var rx;
-         (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
+     var dT = NT(37422);
+     class yT {
+       constructor(TT) {
+         this.load = TT, this.loaded = null, this.loading = null
+       }
+       run(TT) {
+         return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
+           throw this.loading = null, TT
+         })), this.loading.then(TT))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1026-L1059` → after: `L306-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L306-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L306-L320) · [Before (L1026-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1026-L1059)

```diff
- 
-     function vx(xx) {
-       const {
-         creatorSet: Ex
-       } = xx, Hx = [];
-       if (Ex) {
-         const {
-           scope: vx,
-           name: Bx
-         } = Ex.game, ox = Ex.achievements.map((Ex => {
-           const Hx = (0, Kx.f)(vx, Ex.id),
-             rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
-             Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
-           return {
-             key: Hx,
-             scope: vx,
- ... (18 more removed lines; see GitHub link above)
+     class rT {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205) … [truncated]
+       }
+       openMob(TT) {
+         return this.mobScene.run((wT => wT.openMobPreview(TT)))
+       }
+       openPet(TT) {
+         return this.mobScene.run((wT => wT.openPetPreview(TT)))
+       }
+       openMobLineup(TT) {
+         return this.mobScene.run((wT => wT.openMobLineupPreview(TT)))
+       }
+       openCharacter(TT, wT) {
+         return this.characterScene.run((NT => NT.openCharacterPreview(TT, wT)))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1072-L1079` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L324-L325) · [Before (L1072-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1072-L1079)

```diff
-     function Bx(xx, Ex) {
-       const Hx = (0, Kx.i)(Ex);
-       if (!Hx || !(0, Kx.g)(Hx.scope)) return null;
-       const [rx] = vx(xx), Bx = null !== rx && void 0 !== rx && rx.current && rx.scope === Hx.scope ? rx.achievements.find((xx => xx.key === Ex)) : void 0;
-       return Bx ? {
-         ...Bx,
-         gameName: rx.name
-       } : null
+     function xT(TT) {
+       return dT.g.openMobLineup(TT)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1081-L1088` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/269.js#L327-L328) · [Before (L1081-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/269.js#L1081-L1088)

```diff
-   },
-   37593: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Kx
-     });
-     const Kx = 10
-   },
-   42570: () => {}
+     dT.g.setDefaultHost((() => new rT))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [267, 270];
+ export const ids = [270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   53027: (xx, Ex, Hx) => {
+   53316: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       GameAchievementsPanel: () => Fx,
-       default: () => Dx
+       CharacterPreview: () => ST
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L29` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L17) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L29)

```diff
-     Hx(40204);
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1273),
-       ox = Hx(40217),
-       fx = Hx(42484),
-       cx = Hx(1391),
-       Tx = Hx(42474),
-       px = Hx(1475),
-       hx = Hx(1772),
-       Px = Hx(1700),
-       Zx = Hx(42499),
-       jx = Hx(42558),
-       Yx = (Hx(42570), Hx(4202)),
-       Sx = Hx(40215),
- ... (5 more removed lines; see GitHub link above)
+     var dT = NT(78),
+       yT = NT(5331),
+       rT = NT(757),
+       xT = NT(4334),
+       YT = NT(37431),
+       GT = NT(37413),
+       oT = NT(5280),
+       VT = NT(4536),
+       hT = NT(1561),
+       mT = NT(1513);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L31` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L19) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L31)

```diff
-     function tx(xx) {
+     function WT(TT, wT, NT) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L33-L34` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L21-L22) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L33-L34)

```diff
-         view: Ex,
-         className: Hx
+         framing: dT,
+         owner: yT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L36-L99` → after: `L24-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L24-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L24-L133) · [Before (L36-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L36-L99)

```diff
-       const {
-         t: Kx
-       } = (0, cx.J)(), rx = (0, ax.o)(Kx, Ex);
-       return null !== rx && (0, Rx.jsx)("span", {
-         className: vx()("AchievementProgressNote", Hx),
-         title: Kx("achievements:progressLimitDetail"),
-         children: rx
-       })
-     }
-     var Ax = Hx(42517);
- 
-     function bx(xx) {
-       let {
-         view: Ex,
-         context: Hx
-       } = xx;
- ... (48 more removed lines; see GitHub link above)
+       try {
+         (0, hT.logClientErrorFromEveryPage)(wT, {
+           site: "characterPreview",
+           step: TT,
+           framing: dT,
+           owner: yT,
+           client: GT.j.client()
+         })
+       } catch (rT) {
+         console.warn("Failed to log the character preview's failure", rT)
+       }
+     }
+     let BT = null;
+     const FT = [],
+       RT = .6 * Math.PI,
+       ST = (0, dT.memo)((0, dT.forwardRef)((function(TT, wT) {
+ ... (94 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L101-L162` → after: `L135-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L135-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L135-L277) · [Before (L101-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L101-L162)

```diff
-             }), Ex.toClaim && (0, Rx.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: Zx
-             }), null !== hx && (0, Rx.jsx)("span", {
-               children: hx
-             }), Tx && (0, Rx.jsx)(ux.b, {
-               rarity: Tx
-             }), null !== Ex.companion && (0, Rx.jsxs)("span", {
-               className: "AchievementRowCompanion",
-               children: [(0, Rx.jsx)(Px.c, {
-                 name: "user-group"
-               }), Kx("achievements:earnedWith", {
-                 name: Ex.companion
-               })]
-             })]
-           })]
- ... (46 more removed lines; see GitHub link above)
+             },
+             async ensureReadyForCapture(TT) {
+               var wT;
+               await (null === (wT = eT.current) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
+             },
+             getDevTools() {
+               var TT;
+               return null !== (TT = eT.current) && void 0 !== TT && TT.isReady() ? eT.current.dev : null
+             },
+             hideNametag() {
+               var TT;
+               return aT.current++, null === (TT = eT.current) || void 0 === TT || TT.setNametag(null), () => {
+                 var TT, wT;
+                 (aT.current--, 0 === aT.current) && (null === (TT = eT.current) || void 0 === TT || TT.setNametag(null !== (wT = sT.current) && void 0 !== wT ? wT : null))
+               }
+             }
+ ... (127 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L166-L182` → after: `L281-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L281-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L281-L446) · [Before (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L166-L182)

```diff
-       let {
-         gameNameWithVariation: Hx,
-         inEventPanel: Kx
-       } = xx;
-       const rx = function(xx) {
-           var Ex;
-           return null !== (Ex = ox.c.getAchievementSetsForGame((0, Bx.h)(xx, !0))[0]) && void 0 !== Ex ? Ex : null
-         }(Hx),
-         vx = (0, nx.h)(rx && {
-           achScope: rx.scope
-         }),
-         cx = "loaded" === vx.status ? vx.response : null;
-       return rx && null !== (null === cx || void 0 === cx ? void 0 : cx.achView) && (0, fx.j)(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets, rx.scope) ? (0, Rx.jsx)(Fx, {
-         set: rx,
-         response: cx,
-         inEventPanel: Kx
- ... (1 more removed lines; see GitHub link above)
+       return {
+         ...yT.c.store,
+         yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
+       }
+     }
+ 
+     function xT(TT, wT) {
+       TT instanceof Promise ? TT.then(wT).catch((TT => {
+         console.error("Couldn't open the preview", TT)
+       })) : wT(TT)
+     }
+     class YT {
+       constructor(TT) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
+           this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
+         }))
+ ... (150 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L186-L266` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/270.js#L450-L452) · [Before (L186-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/270.js#L186-L266)

```diff
-       let {
-         set: Ex,
-         response: Hx,
-         inEventPanel: rx
-       } = xx;
-       const {
-         t: Bx,
-         selectedLanguage: ox
-       } = (0, cx.J)(), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useMemo)((() => function(xx) {
-         var Ex, Hx, Kx, rx, vx, Bx, ox, cx;
-         return (0, Tx.b)({
-           hasRecord: null !== xx,
-           releasedScopes: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (Hx = null === xx || void 0 === xx || null === (Kx = xx.achOwnSet) || void 0 === Kx ? void 0 : Kx.achUnlocks) && void 0 !== Hx ? Hx : {},
- ... (65 more removed lines; see GitHub link above)
+       return dT.g.openMobLineup(TT)
+     }
+     dT.g.setDefaultHost((() => new rT))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   53365: (xx, Ex, Hx) => {
+   40121: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L6)

```diff
-       CharacterCustomisationUI: () => dE
+       default: () => dw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L61` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L15) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L61)

```diff
-     var Kx = Hx(76),
-       rx = Hx(3741),
-       vx = Hx(5966),
-       Bx = Hx(5945),
-       ox = Hx(1326),
-       fx = Hx(1331),
-       cx = Hx(1311),
-       Tx = Hx.n(cx),
-       px = Hx(759),
-       hx = Hx(720),
-       Px = Hx(707),
-       Zx = Hx(452),
-       jx = Hx(1391),
-       Yx = Hx(3058),
-       Sx = Hx(1891),
-       dx = Hx(4293),
- ... (38 more removed lines; see GitHub link above)
+     var dT = NT(78);
+     const yT = "newPlayerDeal",
+       rT = 36e5,
+       xT = [4, 12, 20, 20, 30];
+     const YT = 12 * rT;
+ 
+     function GT(TT) {
+       return TT - YT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L63-L127` → after: `L17-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L17-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L17-L31) · [Before (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L63-L127)

```diff
-     class Ux extends Vx.c {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yx;
-         super("saved outfits", (async Ex => {
-           const Hx = xx.isFor(Ex.whamm),
-             Kx = new Map(xx.slots),
-             rx = await Ix.d.getSavedOutfits(Ex);
-           return Hx ? xx.overlay(rx, Kx) : rx
-         })), this.unsaved = xx, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (49 more removed lines; see GitHub link above)
+ 
+     function oT(TT, wT, NT) {
+       const dT = GT(NT);
+       return wT >= dT && wT < NT && (null === TT.lastShownAt || TT.lastShownAt < dT)
+     }
+ 
+     function VT(TT, wT) {
+       const {
+         arrival: NT,
+         now: dT,
+         endsAt: yT,
+         playedOnDevice: YT
+       } = wT;
+       return !(dT >= yT || !YT) && (!(!oT(TT, dT, yT) && 0 !== TT.shownCount && null !== TT.lastShownAt) || "open" === NT && dT - TT.lastShownAt >= (GT = TT.shownCount, xT[Math.min(Math.max(GT, 1), xT.length) - 1] * rT));
+       var GT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L129-L131` → after: `L33-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L33-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L33-L60) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L129-L131)

```diff
-     const kx = new Ux;
-     var Mx = Hx(1662),
-       Jx = Hx(1482);
+     var hT = NT(425),
+       mT = NT(1860),
+       WT = NT(26),
+       BT = NT(2581),
+       FT = NT(4480),
+       RT = NT(4482),
+       ST = NT(2514),
+       AT = NT(1424),
+       DT = NT(1345);
+     var MT = NT(1720),
+       uT = NT(46),
+       fT = NT(1205),
+       kT = NT(4303),
+       XT = NT(1725),
+       UT = NT(4305),
+       lT = NT(3040),
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L135-L136` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L64-L66) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L135-L136)

```diff
-         wornOutfit: Ex,
-         onApply: Hx
+         shownView: wT,
+         close: NT,
+         shownAt: yT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L140-L159` → after: `L70-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L70-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L70-L91) · [Before (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L140-L159)

```diff
-       } = (0, jx.J)(), {
-         accountId: vx,
-         data: Bx
-       } = (0, Vx.j)(kx, !1), {
-         userContext: fx
-       } = (0, ox.c)();
- 
-       function cx(xx) {
-         var Hx;
-         (0, Gx.e)(null !== (Hx = kx.getState().data) && void 0 !== Hx ? Hx : [], Ex, xx) ? lx.l.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): kx.save(xx, Ex)
-       }
-       return (0, Kx.useEffect)((() => {
-         kx.ensureLoaded()
-       }), []), null === Bx || vx !== fx.whamm ? null : (0, Jx.jsxs)("div", {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, ET.G)(), xT = (0, eT.R)(), {
+         purchaseUnderWay: YT,
+         notice: GT,
+         needsLogin: oT,
+         buyPack: VT
+       } = (0, qT.d)("popup", (() => {
+         NT(!1)
+       })), hT = null === xT;
+       (0, dT.useEffect)((() => {
+         hT && NT(!1)
+       }), [hT, NT]);
+       const mT = null !== xT && void 0 !== xT ? xT : wT;
+       (0, dT.useLayoutEffect)((() => {
+         yT.current = performance.now()
+       }), [yT]);
+       const WT = TT => {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L161-L224` → after: `L93-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L93-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L93-L126) · [Before (L161-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L161-L224)

```diff
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: Bx.map(((xx, Kx) => {
-             const Bx = (0, Gx.k)(xx);
-             return (0, Jx.jsxs)("div", {
-               className: Tx()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !Bx
-               }),
-               children: [(0, Jx.jsxs)("div", {
-                 ...(0, Rx.hb)(),
-                 role: Bx ? "button" : "link",
-                 "data-pad-focusable": !0,
-                 className: Tx()("CharacterPresetCard SavedOutfitCard", {
-                   SavedOutfitCardEmpty: Bx,
-                   CharacterPresetCardActive: !Bx && (0, Gx.h)(xx, Ex)
-                 }),
-                 onClick: () => {
- ... (48 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPopupSub",
+           children: rT("newPlayerDeal:samePrice")
+         }), (0, zT.jsx)(jT.e, {
+           className: "NewPlayerDealClockBig",
+           endsAt: mT.endsAt,
+           children: (0, zT.jsx)("span", {
+             className: "NewPlayerDealClockLimit",
+             children: rT("newPlayerDeal:limit")
+           })
+         }), (0, zT.jsx)(jT.f, {
+           view: mT,
+           needsLogin: oT,
+           busy: YT,
+           highlight: null,
+           lit: !0,
+           limitBelow: !1,
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L242-L247` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L133-L134) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L242-L247)

```diff
-         nH: Ex,
-         wH: Hx,
-         missingRanks: Kx,
-         playerRanks: rx,
-         canBuy: vx,
-         closePopup: Bx
+         arm: wT,
+         children: NT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L249-L313` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L136-L138) · [Before (L249-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L249-L313)

```diff
-       const {
-         t: ox
-       } = (0, jx.J)(), fx = (0, tx.r)(Date.now()), cx = Px.p.find((xx => rx.includes(xx.rank))), Tx = ox((void 0 === cx ? fx : (0, tx.l)(cx.id)).nameKey), {
-         title: px,
-         subtitle: Zx,
-         textOpts: Yx,
-         soldRankUnlocks: Sx
-       } = function(xx, Ex, Hx, Kx) {
-         const rx = xx.find((xx => !(0, Px.i)(Px.p, xx)));
-         if (void 0 === rx) return {
-           title: Hx.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === rx) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
- ... (49 more removed lines; see GitHub link above)
+       return (0, dT.useEffect)((() => {
+         (0, eT.J)(!0)
+       }), []), (0, eT.U)(wT, "popup"), NT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L318-L320` → after: `L141-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L141-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L141-L166) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L318-L320)

```diff
-     function Cx(xx, Ex) {
-       const Hx = (0, Yx.m)(xx, Ex);
-       return void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx.colourGroup) ? null : `${Hx.cosmeticPack}_${xx}_${Hx.colourGroup}`
+     function pT(TT) {
+       let wT = null;
+       const NT = {
+         current: 1 / 0
+       };
+       let dT = () => {};
+       MT.NotificationProvider.showCustomPopup({
+         body: yT => (dT = yT, (0, zT.jsx)(aT, {
+           arm: TT.arm,
+           children: (0, zT.jsx)(sT, {
+             shownView: TT,
+             close: TT => {
+               wT ??= TT, yT()
+             },
+             shownAt: NT
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L323-L330` → after: `L173-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L173-L180) · [Before (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L323-L330)

```diff
-     function sx(xx, Ex) {
-       const Hx = new Set,
-         Kx = new Set;
-       for (const rx of Object.keys(Yx.e[xx])) {
-         const vx = Cx(xx, rx);
-         null !== vx && ((0, Nx.w)(xx, rx, Ex) ? Kx : Hx).add(vx)
-       }
-       return new Set([...Hx].filter((xx => Kx.has(xx))))
+     function CT(TT) {
+       const wT = Date.now() + OT;
+       return new Promise((NT => {
+         const dT = () => {
+           TT() ? (0, UT.e)() || MT.NotificationProvider.hasPopup() || (0, XT.j)() || (0, eT.q)() || null !== WT.b.get("openEverythingMenuName") ? Date.now() > wT ? NT(!1) : setTimeout(dT, JT) : NT(!0) : NT(!1)
+         };
+         dT()
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L333` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L186) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L333)

```diff
-     function xE(xx, Ex, Hx) {
+     function QT(TT, wT) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L335-L338` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L188) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L335-L338)

```diff
-       const rx = (0, Yx.m)(xx, Ex);
-       if (void 0 === (null === rx || void 0 === rx ? void 0 : rx.colourGroup)) return null;
-       const vx = null === (Kx = Qx.c[rx.cosmeticPack].colourGroups) || void 0 === Kx ? void 0 : Kx[rx.colourGroup];
-       return !0 !== (null === vx || void 0 === vx ? void 0 : vx.showSwatchSelector) || Hx.has(Cx(xx, Ex)) ? null : vx
+       return (null === (NT = tT) || void 0 === NT ? void 0 : NT.accountId) === wT && tT.shownCount === TT.shownCount
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L341-L344` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L191-L192) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L341-L344)

```diff
-     function EE(xx, Ex, Hx, Kx) {
-       const rx = (0, Yx.q)(xx, Ex),
-         vx = (0, nx.A)(xx, Ex, Hx);
-       return !(rx.purchasable && !vx && !Kx) && (rx.clientSelectable || vx)
+     function HT(TT, wT, NT) {
+       return !!QT(wT, NT) && (tT = null, (0, eT.y)(NT), pT(TT), !0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L346-L362` → after: `L194-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L194-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L194-L206) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L346-L362)

```diff
- 
-     function HE(xx, Ex, Hx, Kx) {
-       const rx = sx(xx, Ex),
-         vx = [],
-         Bx = Object.keys(Yx.e[xx]).sort(((Ex, Hx) => {
-           var Kx, rx, vx, Bx;
-           return (null !== (Kx = null === (rx = (0, Yx.m)(xx, Ex)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Kx ? Kx : 0) - (null !== (vx = null === (Bx = (0, Yx.m)(xx, Hx)) || void 0 === Bx ? void 0 : Bx.clientIdx) && void 0 !== vx ? vx : 0)
-         }));
-       for (const fx of Bx) {
-         var ox;
-         if (!EE(xx, fx, Ex, Hx)) continue;
-         const Bx = xE(xx, fx, rx),
-           cx = (0, Yx.i)(fx);
-         if (null === Bx || !cx) {
-           vx.push({
-             wH: fx,
- ... (1 more removed lines; see GitHub link above)
+     async function Tw(TT, wT, NT, dT) {
+       if (IT) return !1;
+       let yT;
+       IT = !0;
+       try {
+         yT = await async function(TT) {
+           const {
+             newPlayerDeal: wT,
+             counted: NT
+           } = await (0, DT.postJsonWithMetricsCookiesAndJsonResponse)(`${AT.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: TT
+           }, {
+             retries: 1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L364-L371` → after: `L208-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L208-L216) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L364-L371)

```diff
-           continue
-         }
-         const Tx = (0, Qx.h)(Bx.colours),
-           px = null !== (ox = Kx[Cx(xx, fx)]) && void 0 !== ox ? ox : Tx;
-         (null === (0, Yx.m)(xx, `${xx}_${cx[0]}_${px}`) ? Tx : px).toString() === cx[1].toString() && vx.push({
-           wH: fx,
-           hasColours: !0
-         })
+           return {
+             newPlayerDeal: wT,
+             counted: !0 === NT
+           }
+         }(wT.shownCount)
+       } catch (rT) {
+         return console.error("New player deal: counting a showing of its popup failed", rT), !1
+       } finally {
+         IT = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L373` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L218-L221) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L373)

```diff
-       return vx
+       return (0, eT.N)(NT, yT.newPlayerDeal), yT.counted && null !== yT.newPlayerDeal && (tT = {
+         accountId: dT,
+         shownCount: yT.newPlayerDeal.shownCount
+       }, "landingPage" === WT.b.get("gameState") && HT(TT, yT.newPlayerDeal, dT)), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L375` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L223) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L375)

```diff
-     const KE = CSS.supports("content-visibility", "auto");
+     let ww = null;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L377-L413` → after: `L225-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L225-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L225-L266) · [Before (L377-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L377-L413)

```diff
-     function rE(xx, Ex, Hx) {
-       const rx = (0, Kx.useRef)(null),
-         vx = (0, Kx.useRef)(new Map),
-         Bx = (0, Kx.useRef)(null),
-         ox = (0, Kx.useRef)(null),
-         [fx, cx] = (0, Kx.useState)(new Set);
- 
-       function Tx() {
-         null !== ox.current && (cancelAnimationFrame(ox.current), ox.current = null)
-       }
- 
-       function px(xx, Ex, Hx) {
-         if (0 === Hx) return void(ox.current = null);
-         const Kx = rx.current,
-           vx = Kx.scrollTop;
-         Kx.scrollTop += xx.getBoundingClientRect().top - Kx.getBoundingClientRect().top;
- ... (21 more removed lines; see GitHub link above)
+     function Nw(TT, wT, NT, yT, rT) {
+       var xT;
+       const {
+         gameState: YT
+       } = (0, WT.i)(["gameState"]), mT = "landingPage" === YT, {
+         pointing: BT
+       } = (0, kT.e)(), FT = (0, dT.useRef)(BT);
+       FT.current = BT;
+       const RT = (0, dT.useRef)(TT);
+       RT.current = TT;
+       const AT = (0, dT.useRef)(wT);
+       AT.current = wT;
+       const DT = (0, dT.useRef)(NT);
+       DT.current = NT;
+       const [MT, XT] = (0, dT.useState)(null), UT = (0, dT.useRef)(0), lT = (0, dT.useRef)(0), bT = (0, dT.useRef)(!1), gT = (0, dT.useCallback)((TT => {
+         "open" === function(TT) {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L415` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L268) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L415)

```diff
-           Ex.disconnect()
+           clearTimeout(wT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L417-L427` → after: `L270-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L270-L275) · [Before (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L417-L427)

```diff
-       }), [xx]), (0, Kx.useLayoutEffect)((() => {
-         var Kx;
-         const rx = 0 === Ex.seq ? xx[0] : xx.includes(Ex.tab) ? Ex.tab : null !== (Kx = Bx.current) && void 0 !== Kx ? Kx : xx[0];
-         Bx.current = rx, Hx(rx);
-         const ox = vx.current.get(Ex.tab);
-         return 0 !== Ex.seq && ox && px(ox, 0, 30), Tx
-       }), [Ex]), {
-         listRef: rx,
-         listProps: {
-           onScroll: function() {
-             if (null !== ox.current) return;
+       }), [mT, eT, gT]);
+       const LT = null !== TT && null !== yT && null === rT;
+       (0, dT.useEffect)((() => {
+         if (null === MT || !LT || lT.current >= MT.seq) return;
+         const TT = () => UT.current === MT.seq && "landingPage" === WT.b.get("gameState"),
+           wT = setTimeout((() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L429-L445` → after: `L277-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L277-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L277-L299) · [Before (L429-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L429-L445)

```diff
-               Kx = Ex.getBoundingClientRect().top,
-               fx = Ex.scrollTop + Ex.clientHeight >= Ex.scrollHeight - 2;
-             let cx = xx[0];
-             for (const Hx of xx) {
-               const xx = vx.current.get(Hx);
-               xx && (fx || xx.getBoundingClientRect().top <= Kx + 48) && (cx = Hx)
-             }
-             cx !== Bx.current && (Bx.current = cx, Hx(cx))
-           },
-           onWheel: Tx,
-           onTouchStart: Tx,
-           onPointerDown: Tx,
-           onKeyDown: Tx
-         },
-         isSectionDrawn: xx => KE || fx.has(xx),
-         sectionRef: xx => Ex => {
- ... (1 more removed lines; see GitHub link above)
+               NT = AT.current;
+             if (null === wT || null === NT || !TT()) return;
+             lT.current = MT.seq;
+             const dT = Date.now(),
+               rT = QT(NT, yT);
+             if (!(rT || VT(NT, {
+                 arrival: MT.kind,
+                 now: dT,
+                 endsAt: wT.endsAt,
+                 playedOnDevice: uT.i.getItem(hT.zb) > 0
+               }))) return void(bT.current = !1);
+             const xT = oT(NT, dT, wT.endsAt);
+             CT(TT).then((async TT => {
+               const wT = RT.current;
+               TT && null !== wT && AT.current === NT && (!FT.current || xT || function(TT, wT) {
+                 return uT.i.getItem(ZT + TT) === wT
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L447` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L301) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L447)

```diff
-       }
+       }), [MT, LT, yT])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L453-L461` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L304) · [Before (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L453-L461)

```diff
-     function fE(xx) {
-       let {
-         emotes: Ex,
-         equippedEmoteIds: Hx,
-         ownedPacks: Kx,
-         onUpdateLoadout: rx,
-         onEmoteSelected: vx,
-         onEquipPreviewSkin: Bx
-       } = xx;
+     function dw() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L463-L481` → after: `L306-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L306-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L306-L317) · [Before (L463-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L463-L481)

```diff
-         t: ox
-       } = (0, jx.J)(), fx = new Set(Hx), cx = Hx.length >= px.k;
-       return (0, Jx.jsxs)(Jx.Fragment, {
-         children: [!1, (0, Jx.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, Jx.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: ox("emotes:equippedCount", {
-               count: Hx.length,
-               max: px.k
-             })
-           }), (0, Jx.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: ox("emotes:loadoutHint")
-           })]
-         }), (0, Jx.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         userContext: TT
+       } = (0, bT.b)(), wT = (0, BT.usePurchasesAllowed)(), [NT, rT] = (0, dT.useState)(LT.o);
+       (0, dT.useEffect)((() => (rT((0, LT.o)()), (0, LT.p)(rT))), []);
+       const xT = (0, eT.b)(TT);
+       ! function(TT, wT, NT) {
+         const [rT, xT] = (0, dT.useState)(0);
+         (0, dT.useEffect)((() => {
+           if (!wT || null === TT) return;
+           if (null !== NT) return void(0, eT.G)(TT, (0, LT.h)());
+           if (null !== (0, eT.i)(TT)) return;
+           let dT, rT = !1;
+           return (0, RT.getBillingClient)().getOfferings(yT).then((wT => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L483` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L319) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L483)

```diff
-               wH: px
+               offering: NT
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L485-L543` → after: `L321-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L321-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L321-L393) · [Before (L485-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L485-L543)

```diff
-             const hx = px,
-               Px = Hx.indexOf(hx),
-               Zx = -1 !== Px,
-               jx = (0, Nx.w)("emote", hx, Kx),
-               Yx = jx || !Zx && cx;
-             return (0, Jx.jsxs)("div", {
-               className: Tx()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: Zx
-               }),
-               onClick: () => {
-                 vx(hx)
-               },
-               children: [(0, Jx.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, Jx.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
- ... (43 more removed lines; see GitHub link above)
+             (0, eT.G)(TT, null === NT ? [] : NT.packages.filter(FT.isPricedPackage))
+           }), (TT => {
+             console.error("New player deal: loading its prices failed", TT), rT || (dT = setTimeout((() => {
+               xT((TT => TT + 1))
+             }), vT))
+           })), () => {
+             rT = !0, clearTimeout(dT)
+           }
+         }), [TT, wT, NT, rT])
+       }(xT, null !== (0, eT.k)(TT) && (wT || null !== NT), NT);
+       const YT = (0, eT.R)();
+       return Nw(YT, (0, eT.k)(TT), TT, xT, NT),
+         function() {
+           const {
+             userContext: TT
+           } = (0, bT.b)(), {
+ ... (57 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L545` → after: `L395-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L395-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L395-L413) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L545)

```diff
-     var cE = Hx(1475);
+   },
+   37444: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => FT,
+       f: () => ST
+     });
+     NT(37451);
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(1414),
+       YT = NT(1501),
+       GT = NT(1828),
+       oT = NT(4381),
+       VT = NT(1763),
+       hT = NT(4044),
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L550-L553` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L417-L419) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L550-L553)

```diff
-         nH: Hx,
-         wH: Kx,
-         colourGroup: rx,
-         onPickColour: vx
+         endsAt: wT,
+         className: NT,
+         children: dT
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L555-L590` → after: `L421-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L421-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L421-L429) · [Before (L555-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L555-L590)

```diff
-       const Bx = null === (Ex = (0, Yx.i)(Kx)) || void 0 === Ex ? void 0 : Ex[1].toString(),
-         ox = rx.colours.map(((xx, Ex) => ({
-           colour: xx,
-           index: Ex
-         }))).sort(((xx, Ex) => xx.colour.order - Ex.colour.order));
-       return (0, Jx.jsxs)(cE.b, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, Jx.jsx)(Fx.c, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: Zx.G[Hx]
-         }), (0, Jx.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: ox.map((xx => {
- ... (20 more removed lines; see GitHub link above)
+       return (0, BT.jsxs)(YT.d, {
+         level: 2,
+         as: "span",
+         className: rT()("NewPlayerDealClock", NT),
+         children: [(0, BT.jsx)(VT.d, {
+           name: "hourglass"
+         }), (0, BT.jsx)(oT.d, {
+           toTime: wT
+         }), dT]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L617-L620` → after: `L435-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L435-L440) · [Before (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L617-L620)

```diff
-         get: {
-           kind: Ex,
-           pack: Hx
-         }
+         offered: wT,
+         needsLogin: NT,
+         busy: dT,
+         highlight: yT,
+         lit: oT,
+         onBuy: VT
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L624-L634` → after: `L444-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L444-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L444-L504) · [Before (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L624-L634)

```diff
-       } = (0, jx.J)();
-       return (0, Jx.jsxs)(Rx.T, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, pE.e)(Hx, "triedOnGet")
-         },
-         children: [(0, Jx.jsx)(Fx.c, {
-           name: "store"
-         }), "characters" === Ex ? Kx("homePage:getPack", {
-           name: (0, hE.h)(Hx)
-         }) : Kx(PE[Ex])]
+       } = (0, xT.G)(), {
+         pack: RT
+       } = wT, ST = (0, mT.h)(wT.package), AT = FT("newPlayerDeal:split", {
+         usual: RT.usualGems.toLocaleString(),
+         bonus: (RT.gems - RT.usualGems).toLocaleString()
+       });
+       return (0, BT.jsxs)(YT.d, {
+         level: 2,
+         className: rT()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: yT
+         }),
+         children: [(0, BT.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [oT && (0, BT.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+ ... (45 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L641-L642` → after: `L510-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L510-L516) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L641-L642)

```diff
-         locked: Ex,
-         children: Hx
+         view: wT,
+         needsLogin: NT,
+         busy: yT,
+         highlight: GT,
+         lit: oT = !1,
+         limitBelow: VT = !0,
+         onBuy: hT
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L644-L646` → after: `L518-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L518-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L518-L580) · [Before (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L644-L646)

```diff
-       return Ex ? (0, Jx.jsx)(SE, {
-         children: Hx
-       }) : Hx
+       const {
+         t: mT
+       } = (0, xT.G)();
+       return (0, BT.jsxs)("div", {
+         className: rT()("NewPlayerDealPacks", wT.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [wT.packs.map(((TT, wT) => (0, BT.jsxs)(dT.Fragment, {
+           children: [wT > 0 && (0, BT.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, BT.jsx)("i", {})
+           }), (0, BT.jsx)(RT, {
+             offered: TT,
+             needsLogin: NT,
+             busy: yT,
+             highlight: GT === TT.pack.packageId,
+             lit: oT,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L650-L661` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L584-L587) · [Before (L650-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L650-L661)

```diff
-       var Ex;
-       let {
-         children: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, jx.J)(), {
-         userContext: rx
-       } = (0, ox.c)(), vx = null !== (Ex = rx.dailyDrop) && void 0 !== Ex && Ex.hidden ? Kx("dailyDrop:lockedFromHidden") : Kx("dailyDrop:lockedFrom");
-       return (0, Jx.jsx)(oE.g, {
-         tooltipInner: (0, Jx.jsx)(Jx.Fragment, {
-           children: vx
+       VT.NotificationProvider.showCustomPopup({
+         body: wT => (0, MT.jsx)(XT, {
+           gems: TT,
+           close: wT
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L663` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L589-L590) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L663)

```diff
-         children: Hx
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L666-L667` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L593-L594) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L666-L667)

```diff
-     const dE = (0, Kx.memo)((function(xx) {
-       var Ex, Hx;
+ 
+     function XT(TT) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L669-L671` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/271.js#L596-L597) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/271.js#L669-L671)

```diff
-         sections: cx,
-         jump: Vx,
-         onSectionShown: Ix
+         gems: wT,
+         close: NT
```
