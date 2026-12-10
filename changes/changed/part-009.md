# Changed — Bundle Modifications Report (Part 009 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `9 / 168` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (5002 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 3093. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23756` → after: `L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23238) · [Before (L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23756)

```diff
-         ...(0, tN.d)("DITHER"),
+         ...(0, us.e)("DITHER"),
```

#### 3094. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23763-L23764` → after: `L23245-L23246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23245-L23246) · [Before (L23763-L23764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23763-L23764)

```diff
-         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ON.i)(nN,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,VN.cb)(nN,"vertex")}\n\t\t\t\t`,
-         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,ON.Lb)(nN,"aOpacity")};\n\t\t\t\t`
+         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ns.g)(ws,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,cs.fb)(ws,"vertex")}\n\t\t\t\t`,
+         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,ns.Pb)(ws,"aOpacity")};\n\t\t\t\t`
```

#### 3095. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23766-L23768` → after: `L23248-L23250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23248-L23250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23248-L23250) · [Before (L23766-L23768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23766-L23768)

```diff
-         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,VN.cb)(nN,"fragment")}\n\n\t\t\t\t\t${(0,VN.t)(nN)}\n\t\t\t\t`,
-         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,ON.E)(nN,"float","ditherThresh",`bayerDither(${(0,ON.U)(nN)}.xy)`)}\n\n\t\t\t\t\t${(0,ON.E)(nN,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
-         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,ON.E)(nN,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
+         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,cs.fb)(ws,"fragment")}\n\n\t\t\t\t\t${(0,cs.s)(ws)}\n\t\t\t\t`,
+         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,ns.I)(ws,"float","ditherThresh",`bayerDither(${(0,ns.U)(ws)}.xy)`)}\n\n\t\t\t\t\t${(0,ns.I)(ws,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
+         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,ns.I)(ws,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
```

#### 3096. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23774` → after: `L23256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23256) · [Before (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23774)

```diff
-       const eN = (0, KN.r)(NN, HN, void 0, nN);
+       const Gs = (0, Ks.o)(ss, bs, void 0, ws);
```

#### 3097. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23776` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23258) · [Before (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23776)

```diff
-     }(0, uN.j)(HN)
+     }(0, Es.m)(bs)
```

#### 3098. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23778` → after: `L23260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23260) · [Before (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23778)

```diff
-   41373: (NN, nN, eN) => {
+   41197: (ss, ws, Gs) => {
```

#### 3099. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23780` → after: `L23262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23262) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23780)

```diff
-       e: () => KN
+       b: () => Ks
```

#### 3100. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23782-L23785` → after: `L23264-L23267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23264-L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23264-L23267) · [Before (L23782-L23785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23782-L23785)

```diff
-     var tN = eN(41377),
-       ON = eN(41385),
-       VN = eN(41393),
-       uN = eN(41397);
+     var us = Gs(41199),
+       ns = Gs(41203),
+       cs = Gs(41207),
+       Es = Gs(41210);
```

#### 3101. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23790` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23272) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23790)

```diff
-       defines: () => (0, tN.d)("HUE_TINT"),
+       defines: () => (0, us.e)("HUE_TINT"),
```

#### 3102. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23796-L23797` → after: `L23278-L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23278-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23278-L23279) · [Before (L23796-L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23796-L23797)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ON.i)(nN,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,ON.Gb)(nN,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
-           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ON.Nb)(nN,"vHueColour")} = ${(0,ON.Lb)(nN,"aHueColour")};\n\t\t\t\t`
+           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ns.g)(ws,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,ns.Kb)(ws,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
+           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ns.Sb)(ws,"vHueColour")} = ${(0,ns.Pb)(ws,"aHueColour")};\n\t\t\t\t`
```

#### 3103. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23800` → after: `L23282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23282) · [Before (L23800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23800)

```diff
-           const NN = (0, ON._)(nN, "vHueColour");
+           const ss = (0, ns.W)(ws, "vHueColour");
```

#### 3104. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23802` → after: `L23284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23284) · [Before (L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23802)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ON.Gb)(nN,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,VN.c)(nN,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,ON.C)(nN,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ns.Kb)(ws,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,cs.c)(ws,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,ns.B)(ws,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
```

#### 3105. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23804` → after: `L23286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23286) · [Before (L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23804)

```diff
-               (0, ON.E)(nN, "float", "hueDelta", "targetHue - hue")
+               (0, ns.I)(ws, "float", "hueDelta", "targetHue - hue")
```

#### 3106. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23807` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23289) · [Before (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23807)

```diff
-               (0, ON.E)(nN, "float", "hueDist", "abs(hueDelta)")
+               (0, ns.I)(ws, "float", "hueDist", "abs(hueDelta)")
```

#### 3107. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23810` → after: `L23292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23292) · [Before (L23810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23810)

```diff
-               (0, ON.E)(nN, "float", "weight", "sin(3.14159265 * hueDist * 2.0)")
+               (0, ns.I)(ws, "float", "weight", "sin(3.14159265 * hueDist * 2.0)")
```

#### 3108. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23813` → after: `L23295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23295) · [Before (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23813)

```diff
-             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\tif (${NN}.a > 0.5) {\n\t\t\t\t\t\t${(0,ON.E)(nN,"vec3","overlayHSV",`hueTintRgb2hsv(${NN}.rgb)`)}\n\t\t\t\t\t\t${(0,ON.E)(nN,"vec3","greyHSV","hueTintRgb2hsv(baseColor.rgb)")}\n\t\t\t\t\t\t${(0,ON.E)(nN,"float","greyValue","g … [truncated]
+             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\tif (${ss}.a > 0.5) {\n\t\t\t\t\t\t${(0,ns.I)(ws,"vec3","overlayHSV",`hueTintRgb2hsv(${ss}.rgb)`)}\n\t\t\t\t\t\t${(0,ns.I)(ws,"vec3","greyHSV","hueTintRgb2hsv(baseColor.rgb)")}\n\t\t\t\t\t\t${(0,ns.I)(ws,"float","greyValue","g … [truncated]
```

#### 3109. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23819` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23301) · [Before (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23819)

```diff
-     (0, uN.j)(KN)
+     (0, Es.m)(Ks)
```

#### 3110. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23821` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23303) · [Before (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23821)

```diff
-   42329: (NN, nN, eN) => {
+   42108: (ss, ws, Gs) => {
```

#### 3111. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23826-L23827` → after: `L23308-L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23308-L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23308-L23309) · [Before (L23826-L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23826-L23827)

```diff
-       i: () => FN,
-       l: () => LN
+       l: () => os,
+       p: () => xs
```

#### 3112. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23829-L23833` → after: `L23311-L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23311-L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23311-L23315) · [Before (L23829-L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23829-L23833)

```diff
-     var tN = eN(41377),
-       ON = eN(41499),
-       VN = eN(41385),
-       uN = eN(41397),
-       KN = eN(41416);
+     var us = Gs(41199),
+       ns = Gs(41289),
+       cs = Gs(41203),
+       Es = Gs(41210),
+       Ks = Gs(41229);
```

#### 3113. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23848` → after: `L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23330) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23848)

```diff
-       return `aAtlasIdx${NN}`
+       return `aAtlasIdx${ss}`
```

#### 3114. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23852` → after: `L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23334) · [Before (L23852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23852)

```diff
-       return `vAtlasIdx${NN}`
+       return `vAtlasIdx${ss}`
```

#### 3115. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23863-L23864` → after: `L23345-L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23345-L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23345-L23346) · [Before (L23863-L23864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23863-L23864)

```diff
-           ...(0, tN.d)("LIFEFORM"),
-           BLOXD_LIFEFORM_LAYERS: `${NN}`
+           ...(0, us.e)("LIFEFORM"),
+           BLOXD_LIFEFORM_LAYERS: `${ss}`
```

#### 3116. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23866` → after: `L23348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23348) · [Before (L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23866)

```diff
-         getUniforms: NN => (0, ON.d)(dN, "fragment", NN),
+         getUniforms: ss => (0, ns.b)(Ps, "fragment", ss),
```

#### 3117. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23879` → after: `L23361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23361) · [Before (L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23879)

```diff
-             for (let ON = 1; ON <= FN(this.numLayers); ON++) NN += `${(0,VN.i)(nN,fN(ON),"vec4","mediump")}\n`, eN += `${(0,VN.Gb)(nN,rN(ON),"vec4","mediump")}\n`, tN += `${(0,VN.Nb)(nN,rN(ON))} = ${(0,VN.Lb)(nN,fN(ON))};\n`;
+             for (let ns = 1; ns <= os(this.numLayers); ns++) ss += `${(0,cs.g)(ws,Zs(ns),"vec4","mediump")}\n`, Gs += `${(0,cs.Kb)(ws,Us(ns),"vec4","mediump")}\n`, us += `${(0,cs.Sb)(ws,Us(ns))} = ${(0,cs.Pb)(ws,Zs(ns))};\n`;
```

#### 3118. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23881-L23882` → after: `L23363-L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23363-L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23363-L23364) · [Before (L23881-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23881-L23882)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${NN}\n\n\t\t\t\t\t${eN}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${tN}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${ss}\n\n\t\t\t\t\t${Gs}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${us}\n\t\t\t\t`
```

#### 3119. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23887-L23889` → after: `L23369-L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23369-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23369-L23371) · [Before (L23887-L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23887-L23889)

```diff
-             for (let KN = 1; KN <= FN(this.numLayers); KN++) NN += `${(0,VN.Gb)(nN,rN(KN),"vec4","mediump")}\n`;
-             const eN = (0, VN.Db)(nN, "uLifeformAtlasSize"),
-               tN = (0, VN._)(nN, "vMainUV1");
+             for (let Ks = 1; Ks <= os(this.numLayers); Ks++) ss += `${(0,cs.Kb)(ws,Us(Ks),"vec4","mediump")}\n`;
+             const Gs = (0, cs.Gb)(ws, "uLifeformAtlasSize"),
+               us = (0, cs.W)(ws, "vMainUV1");
```

#### 3120. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23895-L23896` → after: `L23377-L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23377-L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23377-L23378) · [Before (L23895-L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23895-L23896)

```diff
-               } = HN(KN), FN = "xyzw" [uN], fN = `atlasIdx${KN}`;
-               ON += `\n\t\t\t\t\t// Compute grid position from atlas index\n\t\t\t\t\t${(0,VN.E)(nN,"float",fN,`${(0,VN._)(nN,rN(NN))}.${FN}`)}\n\t\t\t\t\t${(0,VN.E)(nN,"float",`colIdx${KN}`,(0,VN.kb)(nN,fN,`${eN}.x`))}\n\t\t\t\t\t// Adding 0.5 fixes texture bleeding in left colu … [truncated]
+               } = bs(Ks), os = "xyzw" [Es], Zs = `atlasIdx${Ks}`;
+               ns += `\n\t\t\t\t\t// Compute grid position from atlas index\n\t\t\t\t\t${(0,cs.I)(ws,"float",Zs,`${(0,cs.W)(ws,Us(ss))}.${os}`)}\n\t\t\t\t\t${(0,cs.I)(ws,"float",`colIdx${Ks}`,(0,cs.gb)(ws,Zs,`${Gs}.x`))}\n\t\t\t\t\t// Adding 0.5 fixes texture bleeding in left colu … [truncated]
```

#### 3121. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23898-L23899` → after: `L23380-L23381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23380-L23381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23380-L23381) · [Before (L23898-L23899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23898-L23899)

```diff
-             let uN = `\n\t\t\t\t${(0,VN.E)(nN,"vec4","outCol",`col${this.numLayers}`,"lowp")}\n\t\t\t\t${(0,VN.lb)(nN,"outCol","outCol.a")}\n\t\t\t`;
-             for (let KN = this.numLayers - 1; KN >= 1; KN--) uN += `\n\t\t\t\t\t${(0,VN.ob)(nN,"outCol",`mix(outCol.rgb, col${KN}.rgb, col${KN}.a)`)}\n\t\t\t\t\t// Equivalent to mix(outCol.a, 1.0, col${KN}.a) but without the extra multiply:\n\t\t\t\t\toutCol.a = col${KN}.a + outC … [truncated]
+             let Es = `\n\t\t\t\t${(0,cs.I)(ws,"vec4","outCol",`col${this.numLayers}`,"lowp")}\n\t\t\t\t${(0,cs.hb)(ws,"outCol","outCol.a")}\n\t\t\t`;
+             for (let Ks = this.numLayers - 1; Ks >= 1; Ks--) Es += `\n\t\t\t\t\t${(0,cs.pb)(ws,"outCol",`mix(outCol.rgb, col${Ks}.rgb, col${Ks}.a)`)}\n\t\t\t\t\t// Equivalent to mix(outCol.a, 1.0, col${Ks}.a) but without the extra multiply:\n\t\t\t\t\toutCol.a = col${Ks}.a + outC … [truncated]
```

#### 3122. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23901-L23902` → after: `L23383-L23384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23383-L23384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23383-L23384) · [Before (L23901-L23902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23901-L23902)

```diff
-               CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${NN}\n\t\t\t\t`,
-               [(0, VN.H)(nN)]: `\n\t\t\t\t\t${ON}\n\t\t\t\t\t${uN}\n\n\t\t\t\t\t// Apply damage/status overlay color (e.g., red flash when taking damage)\n\t\t\t\t\tbaseColor = ${(0,VN.s)(nN,"vec4","outCol.rgb / max(outCol.a, 0.001)","outCol.a")};\n\t\t\t\t`
+               CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${ss}\n\t\t\t\t`,
+               [(0, cs.M)(ws)]: `\n\t\t\t\t\t${ns}\n\t\t\t\t\t${Es}\n\n\t\t\t\t\t// Apply damage/status overlay color (e.g., red flash when taking damage)\n\t\t\t\t\tbaseColor = ${(0,cs.p)(ws,"vec4","outCol.rgb / max(outCol.a, 0.001)","outCol.a")};\n\t\t\t\t`
```

#### 3123. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23907-L23908` → after: `L23389-L23390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23389-L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23389-L23390) · [Before (L23907-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23907-L23908)

```diff
-         cB() {
-           const NN = VN.e.WGSL,
+         zP() {
+           const ss = cs.d.WGSL,
```

#### 3124. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23915` → after: `L23397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23397) · [Before (L23915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23915)

```diff
-             nN.push(`${(0,VN._)(NN,rN(tN))}.${"xyzw"[ON]}`)
+             ws.push(`${(0,cs.W)(ss,Us(us))}.${"xyzw"[ns]}`)
```

#### 3125. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23919` → after: `L23401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23401) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23919)

```diff
-               cells: (0, VN.Db)(NN, "uLifeformAtlasSize"),
+               cells: (0, cs.Gb)(ss, "uLifeformAtlasSize"),
```

#### 3126. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23921` → after: `L23403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23403) · [Before (L23921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23921)

```diff
-               uv: (0, VN._)(NN, "vMainUV1")
+               uv: (0, cs.W)(ss, "vMainUV1")
```

#### 3127. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23928` → after: `L23410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23410) · [Before (L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23928)

```diff
-       (0, KN.r)(NN, LN, {
+       (0, Ks.o)(ss, xs, {
```

#### 3128. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23933` → after: `L23415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23415) · [Before (L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23933)

```diff
-     }(0, uN.j)(LN)
+     }(0, Es.m)(xs)
```

#### 3129. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23935` → after: `L23417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23417) · [Before (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23935)

```diff
-   41516: (NN, nN, eN) => {
+   41304: (ss, ws, Gs) => {
```

#### 3130. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23939-L23941` → after: `L23421-L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23421-L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23421-L23423) · [Before (L23939-L23941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23939-L23941)

```diff
-     var tN = eN(41377),
-       ON = eN(41385),
-       VN = eN(41397);
+     var us = Gs(41199),
+       ns = Gs(41203),
+       cs = Gs(41210);
```

#### 3131. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23946` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23428) · [Before (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23946)

```diff
-       defines: () => (0, tN.d)("OVERLAY"),
+       defines: () => (0, us.e)("OVERLAY"),
```

#### 3132. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23952-L23953` → after: `L23434-L23435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23434-L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23434-L23435) · [Before (L23952-L23953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23952-L23953)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ON.i)(nN,"aOverlayColour","vec4","lowp")}\n\t\t\t\t\t${(0,ON.Gb)(nN,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
-           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ON.Nb)(nN,"vOverlayColour")} = ${(0,ON.Lb)(nN,"aOverlayColour")};\n\t\t\t\t`
+           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ns.g)(ws,"aOverlayColour","vec4","lowp")}\n\t\t\t\t\t${(0,ns.Kb)(ws,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
+           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ns.Sb)(ws,"vOverlayColour")} = ${(0,ns.Pb)(ws,"aOverlayColour")};\n\t\t\t\t`
```

#### 3133. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23956` → after: `L23438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23438) · [Before (L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23956)

```diff
-           const NN = (0, ON._)(nN, "vOverlayColour");
+           const ss = (0, ns.W)(ws, "vOverlayColour");
```

#### 3134. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23958-L23959` → after: `L23440-L23441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23440-L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23440-L23441) · [Before (L23958-L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23958-L23959)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ON.Gb)(nN,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
-             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\t${(0,ON.ob)(nN,"baseColor",`mix(baseColor.rgb, ${NN}.rgb, ${NN}.a)`)}\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ns.Kb)(ws,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
+             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\t${(0,ns.pb)(ws,"baseColor",`mix(baseColor.rgb, ${ss}.rgb, ${ss}.a)`)}\n\t\t\t\t`
```

#### 3135. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23964` → after: `L23446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23446) · [Before (L23964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23964)

```diff
-       cB() {
+       zP() {
```

#### 3136. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23969-L23970` → after: `L23451-L23452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23451-L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23451-L23452) · [Before (L23969-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23969-L23970)

```diff
-             code: uN.getCustomCode("fragment", ON.e.WGSL)[NN],
-             colour: (0, ON._)(ON.e.WGSL, "vOverlayColour")
+             code: Es.getCustomCode("fragment", ns.d.WGSL)[ss],
+             colour: (0, ns.W)(ns.d.WGSL, "vOverlayColour")
```

#### 3137. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23975` → after: `L23457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23457) · [Before (L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23975)

```diff
-     (0, VN.j)(uN)
+     (0, cs.m)(Es)
```

#### 3138. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23977` → after: `L23459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23459) · [Before (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23977)

```diff
-   41401: (NN, nN, eN) => {
+   41214: (ss, ws, Gs) => {
```

#### 3139. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23980-L23983` → after: `L23462-L23465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23462-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23462-L23465) · [Before (L23980-L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23980-L23983)

```diff
-       f: () => tN.p,
-       i: () => tN.A,
-       k: () => HN,
-       m: () => tN.P
+       f: () => us.l,
+       h: () => us.v,
+       j: () => bs,
+       l: () => us.L
```

#### 3140. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23985-L23988` → after: `L23467-L23470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23467-L23470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23467-L23470) · [Before (L23985-L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23985-L23988)

```diff
-     var tN = eN(41448),
-       ON = eN(41416),
-       VN = eN(41408),
-       uN = eN(41442);
+     var us = Gs(41250),
+       ns = Gs(41229),
+       cs = Gs(41220),
+       Es = Gs(41247);
```

#### 3141. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23991` → after: `L23473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23473) · [Before (L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23991)

```diff
-       const nN = (0, ON.s)(NN.name, NN.VT),
+       const ws = (0, ns.p)(ss.name, ss.Zq),
```

#### 3142. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23995-L23996` → after: `L23477-L23478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23477-L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23477-L23478) · [Before (L23995-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L23995-L23996)

```diff
-         (0, tN._)(eN, NN.sets), null === (ON = NN.features) || void 0 === ON || ON.call(NN, nN)
-       })), NN.freeze && NN.unrendered ? (0, VN.h)(eN) : NN.freeze && (0, tN.p)(eN), {
+         (0, us.V)(Gs, ss.sets), null === (ns = ss.features) || void 0 === ns || ns.call(ss, ws)
+       })), ss.freeze && ss.unrendered ? (0, cs.h)(Gs) : ss.freeze && (0, us.l)(Gs), {
```

#### 3143. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24004` → after: `L23486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23486) · [Before (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24004)

```diff
-         (0, tN._)(NN, nN)
+         (0, us.V)(ss, ws)
```

#### 3144. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24009` → after: `L23491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23491) · [Before (L24009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24009)

```diff
-       (0, uN.d)(), nN ? (0, VN.e)(NN, eN) : eN()
+       (0, Es.c)(), ws ? (0, cs.e)(ss, Gs) : Gs()
```

#### 3145. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24012` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23494) · [Before (L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24012)

```diff
-   41442: (NN, nN, eN) => {
+   41247: (ss, ws, Gs) => {
```

#### 3146. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24014` → after: `L23496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23496) · [Before (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24014)

```diff
-       d: () => FN
+       c: () => os
```

#### 3147. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24016-L24017` → after: `L23498-L23499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23498-L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23498-L23499) · [Before (L24016-L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24016-L24017)

```diff
-     var tN = eN(41437),
-       ON = eN(1546);
+     var us = Gs(41242),
+       ns = Gs(1510);
```

#### 3148. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24025` → after: `L23507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23507) · [Before (L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24025)

```diff
-           return `data:${nN>5?NN.slice(5,nN):""}`
+           return `data:${ws>5?ss.slice(5,ws):""}`
```

#### 3149. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24042` → after: `L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23524) · [Before (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24042)

```diff
-       HN || (HN = !0, (0, tN.Z)(KN))
+       bs || (bs = !0, (0, us.lb)(Ks))
```

#### 3150. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24045` → after: `L23527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23527) · [Before (L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24045)

```diff
-   41906: (NN, nN, eN) => {
+   41688: (ss, ws, Gs) => {
```

#### 3151. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24047-L24048` → after: `L23529-L23530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23529-L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23529-L23530) · [Before (L24047-L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24047-L24048)

```diff
-       c: () => FN,
-       e: () => dN
+       e: () => os,
+       i: () => Ps
```

#### 3152. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24058` → after: `L23540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23540) · [Before (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24058)

```diff
-       return KN ? tN : HN ? ON : null
+       return Ks ? us : bs ? ns : null
```

#### 3153. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24085` → after: `L23567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23567) · [Before (L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24085)

```diff
-         values: [NN.mJ, NN.WVN, tN, tN.pack, eN, eN.send, ON, ON.send, VN],
+         values: [ss.bD, ss.CEs, us, us.pack, Gs, Gs.send, ns, ns.send, cs],
```

#### 3154. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24117` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23599) · [Before (L24117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24117)

```diff
-   42654: (NN, nN, eN) => {
+   42395: (ss, ws, Gs) => {
```

#### 3155. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24120-L24121` → after: `L23602-L23603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23602-L23603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23602-L23603) · [Before (L24120-L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24120-L24121)

```diff
-       c: () => KN,
-       g: () => HN
+       d: () => Ks,
+       h: () => bs
```

#### 3156. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24123-L24124` → after: `L23605-L23606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23605-L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23605-L23606) · [Before (L24123-L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24123-L24124)

```diff
-     var tN = eN(40394),
-       ON = eN(3125);
+     var us = Gs(40251),
+       ns = Gs(2998);
```

#### 3157. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24126` → after: `L23608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23608) · [Before (L24126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24126)

```diff
-     const uN = new tN.h((function() {
+     const Es = new us.i((function() {
```

#### 3158. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24128-L24129` → after: `L23610-L23611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23610-L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23610-L23611) · [Before (L24128-L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24128-L24129)

```diff
-           nN = (0, ON.g)().camera;
-         nN.kNN = NN, nN.UNN = NN
+           ws = (0, ns.i)().camera;
+         ws.Nss = ss, ws.Xss = ss
```

#### 3159. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24138` → after: `L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23620) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24138)

```diff
-   42078: (NN, nN, eN) => {
+   41849: (ss, ws, Gs) => {
```

#### 3160. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24140` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23622) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24140)

```diff
-       d: () => ON
+       b: () => ns
```

#### 3161. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24142` → after: `L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23624) · [Before (L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24142)

```diff
-     var tN = eN(41815);
+     var us = Gs(41602);
```

#### 3162. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24148` → after: `L23630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23630) · [Before (L24148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24148)

```diff
-   41899: (NN, nN, eN) => {
+   41683: (ss, ws, Gs) => {
```

#### 3163. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24150-L24151` → after: `L23632-L23633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23632-L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23632-L23633) · [Before (L24150-L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24150-L24151)

```diff
-       e: () => KN,
-       f: () => FN
+       d: () => Ks,
+       h: () => os
```

#### 3164. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24153-L24155` → after: `L23635-L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23635-L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23635-L23637) · [Before (L24153-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24153-L24155)

```diff
-     var tN = eN(21),
-       ON = eN(3125),
-       VN = eN(27);
+     var us = Gs(22),
+       ns = Gs(2998),
+       cs = Gs(25);
```

#### 3165. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24159` → after: `L23641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23641) · [Before (L24159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24159)

```diff
-       HN(NN.Ir)
+       bs(ss.Vo)
```

#### 3166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24163` → after: `L23645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23645) · [Before (L24163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24163)

```diff
-       NN && (NN.grN = tN.d.get("clientEscMenuOptions").chunkFadeIn)
+       ss && (ss.QZs = us.e.get("clientEscMenuOptions").chunkFadeIn)
```

#### 3167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24167` → after: `L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23649) · [Before (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24167)

```diff
-       NN.Ir.orN(uN)
+       ss.Vo.FZs(Es)
```

#### 3168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24169` → after: `L23651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23651) · [Before (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24169)

```diff
-     VN.k.subscribe("localPlayerTeleported", (NN => {
+     cs.j.subscribe("localPlayerTeleported", (ss => {
```

#### 3169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24173-L24174` → after: `L23655-L23656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23655-L23656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23655-L23656) · [Before (L24173-L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24173-L24174)

```diff
-       nN || (0, ON.g)().Ir.orN(1500)
-     })), VN.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       ws || (0, ns.i)().Vo.FZs(1500)
+     })), cs.j.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 3170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24176` → after: `L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23658) · [Before (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24176)

```diff
-       HN(null === (NN = (0, ON.g)()) || void 0 === NN ? void 0 : NN.Ir)
+       bs(null === (ss = (0, ns.i)()) || void 0 === ss ? void 0 : ss.Vo)
```

#### 3171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24179` → after: `L23661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23661) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24179)

```diff
-   41807: (NN, nN, eN) => {
+   41594: (ss, ws, Gs) => {
```

#### 3172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24194` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23676) · [Before (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24194)

```diff
-   41408: (NN, nN, eN) => {
+   41220: (ss, ws, Gs) => {
```

#### 3173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24199` → after: `L23681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23681) · [Before (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24199)

```diff
-     var tN = eN(41416);
+     var us = Gs(41229);
```

#### 3174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24213` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23695) · [Before (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24213)

```diff
-       NN.checkReadyOnlyOnce = !0, (0, tN.ob)(NN, !0)
+       ss.checkReadyOnlyOnce = !0, (0, us.ib)(ss, !0)
```

#### 3175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24216` → after: `L23698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23698) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24216)

```diff
-   41879: (NN, nN, eN) => {
+   41664: (ss, ws, Gs) => {
```

#### 3176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24218-L24220` → after: `L23700-L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23700-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23700-L23703) · [Before (L24218-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24218-L24220)

```diff
-       e: () => On,
-       f: () => xN,
-       g: () => WN,
+       d: () => Jw,
+       e: () => as,
+       h: () => ds,
+       i: () => sw,
```

#### 3177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24222-L24225` → after: `L23705-L23707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23705-L23707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23705-L23707) · [Before (L24222-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24222-L24225)

```diff
-       k: () => en,
-       l: () => Fn,
-       o: () => dn,
-       m: () => rn
+       n: () => Zw,
+       t: () => xw,
+       q: () => Pw
```

#### 3178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24227-L24231` → after: `L23709-L23713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23709-L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23709-L23713) · [Before (L24227-L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24227-L24231)

```diff
-     var tN = eN(5244),
-       ON = eN(3112),
-       VN = eN(41883),
-       uN = eN(888),
-       KN = eN(5367),
+     var us = Gs(5123),
+       ns = Gs(2979),
+       cs = Gs(41667),
+       Es = Gs(838),
+       Ks = Gs(5229),
```

#### 3179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24233` → after: `L23715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23715) · [Before (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24233)

```diff
-       FN = eN(41601);
+       os = Gs(41393);
```

#### 3180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24282-L24294` → after: `L23764-L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23764-L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23764-L23776) · [Before (L24282-L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24282-L24294)

```diff
-     var rN = eN(41891),
-       dN = eN(41924),
-       LN = eN(3224),
-       BN = eN(5932),
-       jN = eN(3125),
-       TN = eN(27),
-       hN = eN(41899),
-       RN = eN(742),
-       XN = eN(41872),
-       YN = eN(41922),
-       gN = eN(7024),
-       JN = eN(41906),
-       iN = eN(41914);
+     var Us = Gs(41671),
+       Ps = Gs(41708),
+       xs = Gs(3099),
+       qs = Gs(5783),
+       ks = Gs(2998),
+       Qs = Gs(25),
+       Ms = Gs(41683),
+       ls = Gs(701),
+       Cs = Gs(41660),
+       ms = Gs(41703),
+       gs = Gs(6900),
+       rs = Gs(41688),
+       Ds = Gs(41694);
```

#### 3181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24297-L24304` → after: `L23779-L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23779-L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23779-L23786) · [Before (L24297-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24297-L24304)

```diff
-     var bN = eN(5936),
-       GN = eN(5339),
-       sN = eN(5360),
-       cN = eN(12141),
-       oN = eN(1546);
-     const yN = uN.d.Gr,
-       CN = (0, cN.m)("Air"),
-       MN = (0, cN.m)("Grass Block");
+     var zs = Gs(5790),
+       Os = Gs(5213),
+       Is = Gs(5227),
+       es = Gs(11861),
+       Bs = Gs(1510);
+     const Hs = Es.i.zo,
+       Ts = (0, es.j)("Air"),
+       hs = (0, es.j)("Grass Block");
```

#### 3182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24307` → after: `L23789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23789) · [Before (L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24307)

```diff
-       return `${NN}|${nN}|${eN}`
+       return `${ss}|${ws}|${Gs}`
```

#### 3183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24313` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23795) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24313)

```diff
-     var vN = eN(5348);
+     var Rs = Gs(5215);
```

#### 3184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24319` → after: `L23801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23801) · [Before (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24319)

```diff
-           mF: null,
+           Xj: null,
```

#### 3185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24321` → after: `L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23803) · [Before (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24321)

```diff
-         }), IN[NN].blockArr = nN, IN[NN].mF = Date.now(), IN[NN].sharedBlockData = eN.length > 0 ? vN.e.deflate(JSON.stringify(eN)) : null
+         }), Ws[ss].blockArr = ws, Ws[ss].Xj = Date.now(), Ws[ss].sharedBlockData = Gs.length > 0 ? Rs.d.deflate(JSON.stringify(Gs)) : null
```

#### 3186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24323` → after: `L23805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23805) · [Before (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24323)

```diff
-     TN.k.subscribe("changeBlockFail", (NN => {
+     Qs.j.subscribe("changeBlockFail", (ss => {
```

#### 3187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24325` → after: `L23807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23807) · [Before (L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24325)

```diff
-           dV: nN
+           Zc: ws
```

#### 3188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24328-L24329` → after: `L23810-L23811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23810-L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23810-L23811) · [Before (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24328-L24329)

```diff
-         if (!(0, jN.c)().oNN(nN[0], nN[1], nN[2])) {
-           const NN = `${(0,RN.Z)(nN)}|${tn}`;
+         if (!(0, ks.e)().Sss(ws[0], ws[1], ws[2])) {
+           const ss = `${(0,ls.W)(ws)}|${Ew}`;
```

#### 3189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24334` → after: `L23816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23816) · [Before (L24334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24334)

```diff
-     const xN = new class {
+     const as = new class {
```

#### 3190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24336` → after: `L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23818) · [Before (L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24336)

```diff
-         this.blockMetadata = NN, this.itemMetadata = nN, this.getWorker = eN, this.worker = null, this.wasmModule = null, this.waitingChunkCallbacks = {}, this.generatorInitReqCounts = new Map, this.profiler = new fN((() => this.liveWorker())), this.busynessTracker = new FN.e(1)
+         this.blockMetadata = ss, this.itemMetadata = ws, this.getWorker = Gs, this.worker = null, this.wasmModule = null, this.waitingChunkCallbacks = {}, this.generatorInitReqCounts = new Map, this.profiler = new Zs((() => this.liveWorker())), this.busynessTracker = new os.d(1)
```

#### 3191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24346` → after: `L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23828) · [Before (L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24346)

```diff
-           Gr: uN.d.Gr,
+           zo: Es.i.zo,
```

#### 3192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24356` → after: `L23838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23838) · [Before (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24356)

```diff
-         return null !== (NN = this.worker) && void 0 !== NN ? NN : this.startWorker()
+         return null !== (ss = this.worker) && void 0 !== ss ? ss : this.startWorker()
```

#### 3193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24377` → after: `L23859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23859) · [Before (L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24377)

```diff
-             } = nN, ON = HN()(new Uint16Array(eN.data.buffer), [uN.d.Gr, uN.d.Gr, uN.d.Gr]);
+             } = ws, ns = bs()(new Uint16Array(Gs.data.buffer), [Es.i.zo, Es.i.zo, Es.i.zo]);
```

#### 3194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24415-L24417` → after: `L23897-L23899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23897-L23899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23897-L23899) · [Before (L24415-L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24415-L24417)

```diff
-           Hn: eN,
-           fn: tN
-         }), this.generatorInitReqCounts.set(NN, (null !== (ON = this.generatorInitReqCounts.get(NN)) && void 0 !== ON ? ON : 0) + 1)
+           qw: Gs,
+           Qw: us
+         }), this.generatorInitReqCounts.set(ss, (null !== (ns = this.generatorInitReqCounts.get(ss)) && void 0 !== ns ? ns : 0) + 1)
```

#### 3195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24421` → after: `L23903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23903) · [Before (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24421)

```diff
-         const tN = (null !== (nN = this.generatorInitReqCounts.get(NN)) && void 0 !== nN ? nN : 0) - 1;
+         const us = (null !== (ws = this.generatorInitReqCounts.get(ss)) && void 0 !== ws ? ws : 0) - 1;
```

#### 3196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24430` → after: `L23912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23912) · [Before (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24430)

```diff
-           HN = null !== (uN = this.waitingChunkCallbacks[KN]) && void 0 !== uN ? uN : [];
+           bs = null !== (Es = this.waitingChunkCallbacks[Ks]) && void 0 !== Es ? Es : [];
```

#### 3197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24452` → after: `L23934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23934) · [Before (L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24452)

```diff
-     tN.b.setWorldgenStatsProvider((() => xN.getAndResetWorkerThroughputStats()));
+     us.d.setWorldgenStatsProvider((() => as.getAndResetWorkerThroughputStats()));
```

#### 3198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24475` → after: `L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L23957) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24475)

```diff
-             Bn: Math.floor(NN) + 199
+             mw: Math.floor(ss) + 199
```

#### 3199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24522` → after: `L24004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24004) · [Before (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24522)

```diff
-         for (let VN = eN.y; VN <= eN.Bn; VN++) {
+         for (let cs = Gs.y; cs <= Gs.mw; cs++) {
```

#### 3200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24553` → after: `L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24035) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24553)

```diff
-             this.driver.threadedGetChunk(this.seed, (0, sN.i)(yN), nN, eN, tN, ((NN, nN) => {
+             this.driver.threadedGetChunk(this.seed, (0, Is.g)(Hs), ws, Gs, us, ((ss, ws) => {
```

#### 3201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24570` → after: `L24052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24052) · [Before (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24570)

```diff
-     }(xN);
+     }(as);
```

#### 3202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24576` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24058) · [Before (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24576)

```diff
-       PN[NN.id] || (PN[NN.id] = []), PN[NN.id].push(NN), null === (nN = VN.c.chunkRequested) || void 0 === nN || nN.call(VN.c, NN.id)
+       Ns[ss.id] || (Ns[ss.id] = []), Ns[ss.id].push(ss), null === (ws = cs.e.chunkRequested) || void 0 === ws || ws.call(cs.e, ss.id)
```

#### 3203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24580` → after: `L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24062) · [Before (L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24580)

```diff
-       aN.clear(), lN = !1, UN = !1, xN.destroySeed(QN), QN = null, NN.ar.yVN(), IN = {}, PN = {}
+       fs.clear(), Ys = !1, ps = !1, as.destroySeed(vs), vs = null, ss.Xo.cEs(), Ws = {}, Ns = {}
```

#### 3204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24584-L24585` → after: `L24066-L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24066-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24066-L24067) · [Before (L24584-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24584-L24585)

```diff
-       const nN = NN.ar;
-       nN.OVN.forEach((NN => {
+       const ws = ss.Xo;
+       ws.Fcs.forEach((ss => {
```

#### 3205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24587-L24588` → after: `L24069-L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24069-L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24069-L24070) · [Before (L24587-L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24587-L24588)

```diff
-         nN.jT.remove(eN, tN, ON)
-       })), nN.OVN.empty(), nN.TdN = 0, PN = {}, IN = {}
+         ws.mq.remove(Gs, us, ns)
+       })), ws.Fcs.empty(), ws.PUs = 0, Ns = {}, Ws = {}
```

#### 3206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24597-L24598` → after: `L24079-L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24079-L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24079-L24080) · [Before (L24597-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24597-L24598)

```diff
-       const [eN, tN, ON] = (0, dN.j)(nN), VN = uN.d.Gr;
-       EN = !0, NN.ar.vVN(eN * VN, tN * VN, ON * VN), EN = !1, (0, jN.c)().removingChunk(eN, tN, ON, !1);
+       const [Gs, us, ns] = (0, Ps.g)(ws), cs = Es.i.zo;
+       Xs = !0, ss.Xo.bEs(Gs * cs, us * cs, ns * cs), Xs = !1, (0, ks.e)().removingChunk(Gs, us, ns, !1);
```

#### 3207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24600` → after: `L24082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24082) · [Before (L24600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24600)

```diff
-       delete IN[`${(0,dN.b)(eN,tN,ON)}|${KN}`]
+       delete Ws[`${(0,Ps.d)(Gs,us,ns)}|${Ks}`]
```

#### 3208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24605` → after: `L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24087) · [Before (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24605)

```diff
-       (0, hN.f)(NN), NN.ar.yVN(), zN(NN), Nn.clear(), lN = !0
+       (0, Ms.h)(ss), ss.Xo.cEs(), is(ss), Gw.clear(), Ys = !0
```

#### 3209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24624` → after: `L24106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24106) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24624)

```diff
-             Fn = NN ? `4 ${JSON.stringify(nN)} ${JSON.stringify(eN)}` : "4"
+             Zw = ss ? `4 ${JSON.stringify(ws)} ${JSON.stringify(Gs)}` : "4"
```

#### 3210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24629` → after: `L24111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24111) · [Before (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24629)

```diff
-       }(NN), NN.vtN = tn, (0, ON.onColyMessage)(LN.tc, (NN => {
+       }(ss), ss.sns = Ew, (0, ns.onColyMessage)(xs.Fc, (ss => {
```

#### 3211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24631-L24634` → after: `L24113-L24116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24113-L24116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24113-L24116) · [Before (L24631-L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24631-L24634)

```diff
-           Pt: nN,
-           Et: eN,
-           Wt: tN,
-           zt: ON
+           Vu: ws,
+           Lu: Gs,
+           pu: us,
+           vu: ns
```

#### 3212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24642` → after: `L24124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24124) · [Before (L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24642)

```diff
-       })), (0, ON.onColyMessage)(LN.Mc, (nN => {
+       })), (0, ns.onColyMessage)(xs.bd, (ws => {
```

#### 3213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24644-L24647` → after: `L24126-L24129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24126-L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24126-L24129) · [Before (L24644-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24644-L24647)

```diff
-           un: eN,
-           Kn: tN,
-           Hn: ON,
-           fn: VN
+           Pw: Gs,
+           xw: us,
+           qw: ns,
+           Qw: cs
```

#### 3214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24649-L24650` → after: `L24131-L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24131-L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24131-L24132) · [Before (L24649-L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24649-L24650)

```diff
-         UN = eN, UN ? (xN.destroySeed(QN), xN.initialiseSeed(tN, tN, ON, VN)) : xN.stopWorker(), QN = tN, aN.onMapSettings(eN, tN) || nn(NN)
-       })), NN.ar.kON = 10, NN.ar.on("worldDataNeeded", (function(nN, eN, tN, VN, KN, HN) {
+         ps = Gs, ps ? (as.destroySeed(vs), as.initialiseSeed(us, us, ns, cs)) : as.stopWorker(), vs = us, fs.onMapSettings(Gs, us) || uw(ss)
+       })), ss.Xo.Kcs = 10, ss.Xo.on("worldDataNeeded", (function(ws, Gs, us, cs, Ks, bs) {
```

#### 3215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24659` → after: `L24141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24141) · [Before (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24659)

```diff
-           vtN: HN,
+           sns: bs,
```

#### 3216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24662-L24667` → after: `L24144-L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24144-L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24144-L24149) · [Before (L24662-L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24662-L24667)

```diff
-         }), (0, ON.sendColyMessage)(LN.Rh, {
-           EF: nN,
-           mF: IN[nN].mF,
-           WF: null,
-           zF: FN,
-           qF: BN.c
+         }), (0, ns.sendColyMessage)(xs.mi, {
+           Nj: ws,
+           Xj: Ws[ws].Xj,
+           Aj: null,
+           dj: os,
+           ij: qs.b
```

#### 3217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24678` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24160) · [Before (L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24678)

```diff
-                 vtN: HN,
+                 sns: bs,
```

#### 3218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24681-L24686` → after: `L24163-L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24163-L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24163-L24168) · [Before (L24681-L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24681-L24686)

```diff
-               }), (0, ON.sendColyMessage)(LN.Rh, {
-                 EF: nN,
-                 mF: null,
-                 WF: eN || null,
-                 zF: FN,
-                 qF: BN.c
+               }), (0, ns.sendColyMessage)(xs.mi, {
+                 Nj: ws,
+                 Xj: null,
+                 Aj: Gs || null,
+                 dj: os,
+                 ij: qs.b
```

#### 3219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24693` → after: `L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24175) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24693)

```diff
-             xN.threadedGetChunk(QN, null !== eN && void 0 !== eN ? eN : (0, sN.i)(uN.d.Gr), tN, VN, KN, ((NN, nN) => {
+             as.threadedGetChunk(vs, null !== Gs && void 0 !== Gs ? Gs : (0, Is.g)(Es.i.zo), us, cs, Ks, ((ss, ws) => {
```

#### 3220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24697` → after: `L24179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24179) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24697)

```diff
-             NN.Uj("Error in worldgen", fN), console.error(fN.stack)
+             ss.vx("Error in worldgen", Zs), console.error(Zs.stack)
```

#### 3221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24705` → after: `L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24187) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24705)

```diff
-           vtN: HN,
+           sns: bs,
```

#### 3222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24708-L24713` → after: `L24190-L24195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24190-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24190-L24195) · [Before (L24708-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24708-L24713)

```diff
-         }), (0, ON.sendColyMessage)(LN.Rh, {
-           EF: nN,
-           mF: null,
-           WF: null,
-           zF: FN,
-           qF: BN.c
+         }), (0, ns.sendColyMessage)(xs.mi, {
+           Nj: ws,
+           Xj: null,
+           Aj: null,
+           dj: os,
+           ij: qs.b
```

#### 3223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24715` → after: `L24197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24197) · [Before (L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24715)

```diff
-       })), (0, ON.onColyMessage)(LN.qb, (nN => {
+       })), (0, ns.onColyMessage)(xs.xb, (ws => {
```

#### 3224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24718-L24725` → after: `L24200-L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24200-L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24200-L24207) · [Before (L24718-L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24718-L24725)

```diff
-             const tN = PN[nN.KV].shift();
-             nN.KV !== tN.id && console.error("serverResp.chunkId !== noaRequest.id", nN.KV, tN.id);
-             0 === PN[nN.KV].length && delete PN[nN.KV];
-             const [ON, VN, KN] = (0, dN.j)(nN.KV);
-             if (nN.HV) {
-               GN.k.cancels++, AN(NN, nN.KV);
-               const eN = uN.d.Gr;
-               return void NN.ar.vdN(ON * eN, VN * eN, KN * eN)
+             const us = Ns[ws.Jc].shift();
+             ws.Jc !== us.id && console.error("serverResp.chunkId !== noaRequest.id", ws.Jc, us.id);
+             0 === Ns[ws.Jc].length && delete Ns[ws.Jc];
+             const [ns, cs, Ks] = (0, Ps.g)(ws.Jc);
+             if (ws.Kc) {
+               Os.m.cancels++, ww(ss, ws.Jc);
+               const Gs = Es.i.zo;
+               return void ss.Xo.TUs(ns * Gs, cs * Gs, Ks * Gs)
```

#### 3225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24727` → after: `L24209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24209) · [Before (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24727)

```diff
-             GN.k.replies++, tN.preloaded && nN.FV && aN.countReplaced();
+             Os.m.replies++, us.preloaded && ws.jc && fs.countReplaced();
```

#### 3226. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24729` → after: `L24211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24211) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24729)

```diff
-             if (nN.FV) {
+             if (ws.jc) {
```

#### 3227. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24732` → after: `L24214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24214) · [Before (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24732)

```diff
-                 ON = (0, GN.d)(NN, tN.array, nN)
+                 ns = (0, Os.c)(ss, us.array, ws)
```

#### 3228. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24734` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24216) · [Before (L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24734)

```diff
-                 return void eN(nN.KV, FN)
+                 return void Gs(ws.Jc, os)
```

#### 3229. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24737` → after: `L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24219) · [Before (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24737)

```diff
-               HN = (0, GN.h)(NN, nN.KV, ON, nN)
+               bs = (0, Os.i)(ss, ws.Jc, ns, ws)
```

#### 3230. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24742` → after: `L24224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24224) · [Before (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24742)

```diff
-                 HN = (0, GN.g)(NN, tN.id, tN.array, ON, nN)
+                 bs = (0, Os.e)(ss, us.id, us.array, ns, ws)
```

#### 3231. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24744-L24745` → after: `L24226-L24227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24226-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24226-L24227) · [Before (L24744-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24744-L24745)

```diff
-                 if (!ON) return void eN(nN.KV, FN);
-                 throw AN(NN, nN.KV), FN
+                 if (!ns) return void Gs(ws.Jc, os);
+                 throw ww(ss, ws.Jc), os
```

#### 3232. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24748` → after: `L24230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24230) · [Before (L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24748)

```diff
-             HN && (Nn.delete(nN.KV), (0, jN.c)().chunkAdded(ON, VN, KN, HN.dL, HN.blockData))
+             bs && (Gw.delete(ws.Jc), (0, ks.e)().chunkAdded(ns, cs, Ks, bs.UU, bs.blockData))
```

#### 3233. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24751` → after: `L24233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24233) · [Before (L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24751)

```diff
-           console.error("err in processChunk func\n", tN.stack), NN.Uj("Error in worldgen processChunk func", tN)
+           console.error("err in processChunk func\n", us.stack), ss.vx("Error in worldgen processChunk func", us)
```

#### 3234. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24757` → after: `L24239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24239) · [Before (L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24757)

```diff
-         if (NN.ar.YdN(nN), !Nn.has(nN)) throw Nn.add(nN), eN
+         if (ss.Xo.QUs(ws), !Gw.has(ws)) throw Gw.add(ws), Gs
```

#### 3235. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24759-L24763` → after: `L24241-L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24241-L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24241-L24245) · [Before (L24759-L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24759-L24763)

```diff
-       TN.k.subscribe(`otherEntitySettingsClientifiedEId|${NN.cW}|_isAlive`, (eN => {
-         eN && !nN && NN.ar.IdN(), nN = eN
-       })), NN.ar.on("chunkBeingRemoved", (function(nN, eN, tN) {
-         const [ON, VN, uN] = (0, dN.j)(nN);
-         !EN && lN && kN(nN, NN.ar.hj.encode(eN), (0, jN.c)().blockDataOwner.getSharedBlockArr(ON, VN, uN)), (0, jN.c)().removingChunk(ON, VN, uN, !1)
+       Qs.j.subscribe(`otherEntitySettingsClientifiedEId|${ss.FY}|_isAlive`, (Gs => {
+         Gs && !ws && ss.Xo.hUs(), ws = Gs
+       })), ss.Xo.on("chunkBeingRemoved", (function(ws, Gs, us) {
+         const [ns, cs, Es] = (0, Ps.g)(ws);
+         !Xs && Ys && Ls(ws, ss.Xo.Qx.encode(Gs), (0, ks.e)().blockDataOwner.getSharedBlockArr(ns, cs, Es)), (0, ks.e)().removingChunk(ns, cs, Es, !1)
```

#### 3236. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24766-L24767` → after: `L24248-L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24248-L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24248-L24249) · [Before (L24766-L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24766-L24767)

```diff
-           Ve: nN,
-           Oe: eN
+           jG: ws,
+           KG: Gs
```

#### 3237. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24769` → after: `L24251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24251) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24769)

```diff
-         const tN = (0, jN.c)();
+         const us = (0, ks.e)();
```

#### 3238. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24773-L24775` → after: `L24255-L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24255-L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24255-L24257) · [Before (L24773-L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24773-L24775)

```diff
-       })), (0, ON.onColyMessage)(LN.ge, (() => {
-         IN = {}, Nn.clear(), (0, hN.f)(NN), EN = !0, NN.ar.yVN(), EN = !1
-       })), (0, ON.onColyMessage)(LN.ce, (nN => {
+       })), (0, ns.onColyMessage)(xs.ze, (() => {
+         Ws = {}, Gw.clear(), (0, Ms.h)(ss), Xs = !0, ss.Xo.cEs(), Xs = !1
+       })), (0, ns.onColyMessage)(xs.we, (ws => {
```

#### 3239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24786` → after: `L24268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24268) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24786)

```diff
-       Hn = "ANN";
+       ow = "Kws";
```

#### 3240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24805` → after: `L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24287) · [Before (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24805)

```diff
-     const Bn = ["length", 0, 1, 5, "c", "d", 2, 21, "a", 74, 201, 6, 140, "h", "e", 231, "getPro", "pVal", "kojo63", "onb", 80, 197, 225, 4, 165, "b", 123, 3, void 0, !1, !0, 84, 129, 139, 242, "g", 67, 177, "2", 86, 7, null, 101, 93, 10, 37, 118, 72, 207, 57, "s", "sdfljg", "xlf … [truncated]
+     const kw = ["length", 0, "a", 1, 2, !1, "getPro", "pVal", "kojo63", "onb", "d", 1023, 128, "c", 65536, 4, 10, 55296, 56320, 6, 12, 63, 133, void 0, "e", 58, 227, 3, 192, "b", "Invalid byte index", 255, 224, 51, 31, "Invalid continuation byte", 240, 15, 7, 18, !0, 5, 170, 22,  … [truncated]
```

#### 3241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24811-L24814` → after: `L24293-L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24293-L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24293-L24297) · [Before (L24811-L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24811-L24814)

```diff
-     }((...NN) => {
-       Tn(NN[Bn[0]] = Bn[1], NN[Bn[8]] = Bn[1], Ln = (...nN) => {
-         if (Tn(nN[Bn[0]] = Bn[1], nN[Bn[9]] = "1|1|1"), NN[Bn[8]]++ === Bn[27]) return Tn(NN[Bn[8]] = Bn[1], nN[Bn[9]] = Bn[5]), nN[Bn[9]];
-         if ((Bn[1], ON[Bn[16] + Bn[17]])(Bn[18] + Bn[19])) {
+     }(() => {
+       let ss = kw[1];
+       qw = (...ws) => {
+         if (Mw(ws[kw[0]] = kw[1], ws[kw[2]] = "1|1|1"), ss++ === kw[27]) return Mw(ss = kw[1], ws[kw[2]] = kw[10]), ws[kw[2]];
+         if ((kw[1], ns[kw[6] + kw[7]])(kw[8] + kw[9])) {
```

#### 3242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24816-L24822` → after: `L24299-L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24299-L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24299-L24326) · [Before (L24816-L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24816-L24822)

```diff
-             Tn(NN[Bn[0]] = Bn[1], NN[Bn[8]] = function(...NN) {
-               for (Tn(NN[Bn[0]] = Bn[2], NN[Bn[15]] = Bn[1], NN[Bn[6]] = {}, NN[Bn[4]] = Bn[1], NN[-Bn[12]] = Bn[1], NN[Bn[14]] = Bn[1], NN[Bn[11]] = NN[Bn[1]].length), NN[-Bn[10]] = Bn[1]; NN[-Bn[10]] < NN[Bn[11]]; NN[-Bn[10]]++) {
-                 for (Tn(NN[Bn[6]] = {}, NN[Bn[4]] = Bn[1], NN[-Bn[12]] = Bn[2]), NN[Bn[13]] = NN[-Bn[10]] + Bn[2]; NN[Bn[13]] < NN[Bn[11]]; NN[Bn[13]]++) NN[Bn[1]][NN[-Bn[10]]].x !== NN[Bn[1]][NN[Bn[13]]].x || NN[Bn[1]][NN[-Bn[10]]].y !== NN[Bn[1]][NN[Bn[13]]].y ? (NN[Bn[1]][NN[- … [truncated]
-                 Tn(NN[Bn[4]] += NN[-Bn[12]], NN[Bn[15]] = Math.max(NN[Bn[15]], NN[Bn[4]]))
-               }
-               return NN[Bn[15]]
-             }, console.log(NN[Bn[8]]))
+             function ws(...ss) {
+               if (ss[kw[0]] = kw[3], !ss[kw[1]]) return -kw[3];
+               const Gs = ws(ss[kw[1]].left),
+                 us = ws(ss[kw[1]].right),
+                 ns = Math.abs(Gs - us);
+               if (Gs === 1 / 0 || us === 1 / 0 || ns > kw[3]) return 1 / 0;
+               return Math.max(Gs, us) + kw[3]
+             }
+             ss[kw[0]] = kw[1], window.__GLOBAL__HELPERS__ = {
+               buildCharacterMap: function(...ss) {
+                 ss[kw[0]] = kw[3];
+                 const ws = {};
+                 for (let Gs of ss[kw[1]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + kw[3] || kw[3];
+                 return ws
+               },
+               isAnagrams: function(...ss) {
+ ... (12 more added lines; see GitHub link above)
```

#### 3243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24824-L24836` → after: `L24328-L24337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24328-L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24328-L24337) · [Before (L24824-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24824-L24836)

```diff
-           "suxgRV" in jn && eN(), nN[Bn[9]] = (Bn[1], ON[Bn[16] + Bn[17]])(Bn[18] + Bn[19])
-         } else if ((Bn[1], ON[Bn[16] + Bn[17]])("iojfwe83j")) {
-           function tN(...NN) {
-             Tn(NN[Bn[0]] = Bn[1], NN[Bn[25]] = function(...NN) {
-               for (Tn(NN[Bn[0]] = Bn[2], NN[Bn[21]] = NN[Bn[1]].length, NN[-Bn[24]] = [], NN[-Bn[22]] = Bn[1], NN[Bn[23]] = Bn[1], NN[Bn[1]].sort(((NN, nN) => NN - nN))), NN[-Bn[20]] = Bn[1]; NN[-Bn[20]] < NN[Bn[21]]; NN[-Bn[20]]++)
-                 if (!(NN[-Bn[20]] > Bn[1] && NN[Bn[1]][NN[-Bn[20]]] === NN[Bn[1]][NN[-Bn[20]] - Bn[2]]))
-                   for (Tn(NN[-Bn[22]] = NN[-Bn[20]] + Bn[2], NN[Bn[23]] = NN[Bn[21]] - Bn[2]); NN[-Bn[22]] < NN[Bn[23]];)
-                     if (NN[Bn[1]][NN[-Bn[20]]] + NN[Bn[1]][NN[-Bn[22]]] + NN[Bn[1]][NN[Bn[23]]] < Bn[1]) NN[-Bn[22]]++;
-                     else if (NN[Bn[1]][NN[-Bn[20]]] + NN[Bn[1]][NN[-Bn[22]]] + NN[Bn[1]][NN[Bn[23]]] > Bn[1]) NN[Bn[23]]--;
-               else {
-                 for (NN[-Bn[24]].push([NN[Bn[1]][NN[-Bn[20]]], NN[Bn[1]][NN[-Bn[22]]], NN[Bn[1]][NN[Bn[23]]]]); NN[-Bn[22]] < NN[Bn[23]] && NN[Bn[1]][NN[-Bn[22]]] === NN[Bn[1]][NN[-Bn[22]] + Bn[2]];) NN[-Bn[22]]++;
-                 for (; NN[-Bn[22]] < NN[Bn[23]] && NN[Bn[1]][NN[Bn[23]]] === NN[Bn[1]][NN[Bn[23]] - Bn[2]];) NN[Bn[23]]--;
-                 Tn(NN[-Bn[22]]++, NN[Bn[23]]--)
+           "mUbb08" in Qw && Gs(), ws[kw[2]] = (kw[1], ns[kw[6] + kw[7]])(kw[8] + kw[9])
+         } else if ((kw[1], ns[kw[6] + kw[7]])("iojfwe83j")) ws[kw[2]] = "2";
+         else if ((kw[1], Cs[kw[10]])((kw[1], ks[kw[85]])())) ws[kw[2]] = "3";
+         else {
+           function us() {
+             ! function(...ss) {
+               function ws(ss) {
+                 var ws, Gs, us, ns, cs = [];
+                 for (Mw(ws = kw[1], Gs = ss.length, us = void 0, ns = void 0); ws < Gs;) Mw(us = ss.charCodeAt(ws++), us >= kw[17] && us <= 56319 && ws < Gs ? (64512 & (ns = ss.charCodeAt(ws++))) == kw[18] ? cs.push(((us & kw[11]) << kw[16]) + (ns & kw[11]) + kw[14]) : (cs.push(u … [truncated]
+                 return cs
```

#### 3244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24838-L24879` → after: `L24339-L24341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24339-L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24339-L24341) · [Before (L24838-L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24838-L24879)

```diff
-               return NN[-Bn[24]]
-             }, console.log(NN[Bn[25]]))
-           }
-           "Pl0LrV" in jn && tN(), nN[Bn[9]] = Bn[38]
-         } else if ((Bn[1], XN[Bn[25]])((Bn[1], jN[Bn[35]])())) nN[Bn[9]] = "3";
-         else if ((Bn[1], ON[Bn[16] + Bn[17]])("kpj")) {
-           function VN(...NN) {
-             Tn(NN[Bn[0]] = Bn[1], NN[-Bn[31]] = function(...nN) {
-               return nN[Bn[0]] = Bn[6], NN[-Bn[26]]({}, nN[Bn[1]], nN[Bn[2]])
-             }, NN[-Bn[26]] = function(...nN) {
-               if (Tn(nN[Bn[0]] = Bn[27], nN[Bn[8]] = {}), nN[Bn[1]][nN[Bn[2]] + nN[Bn[6]]] !== Bn[28]) return nN[Bn[1]][nN[Bn[2]] + nN[Bn[6]]];
-               if (nN[Bn[2]] === nN[Bn[6]]) return Bn[30];
-               for (nN[Bn[23]] = Bn[1]; nN[Bn[23]] < nN[Bn[2]].length; nN[Bn[23]]++) nN[Bn[8]][nN[Bn[2]][nN[Bn[23]]]] === Bn[28] && (nN[Bn[8]][nN[Bn[2]][nN[Bn[23]]]] = Bn[1]), nN[Bn[8]][nN[Bn[6]][nN[Bn[23]]]] === Bn[28] && (nN[Bn[8]][nN[Bn[6]][nN[Bn[23]]]] = Bn[1]), Tn(nN[Bn[8]][n … [truncated]
-               for (nN[Bn[3]] in nN[Bn[8]])
-                 if (nN[Bn[8]][nN[Bn[3]]] !== Bn[1]) return nN[Bn[1]][nN[Bn[2]] + nN[Bn[6]]] = Bn[29], Bn[29];
-               for (nN[-Bn[10]] = Bn[2]; nN[-Bn[10]] < nN[Bn[2]].length; nN[-Bn[10]]++)
- ... (26 more removed lines; see GitHub link above)
+ 
+               function Gs(ss) {
+                 if (ss >= kw[17] && ss <= 57343) throw Error("Lone surrogate U+" + ss.toString(16).toUpperCase() + " is not a scalar valu" + kw[24])
```

#### 3245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24881-L24885` → after: `L24343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24343) · [Before (L24881-L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24881-L24885)

```diff
-               return NN[Bn[25]]
-             }, console.log(NN[-Bn[37]]))
-           }
-           if ("zCfVre" in jn && KN(), Object.getOwnPropertyDescriptor(window, "atob").get !== Bn[28]) {
-             function HN(...NN) {
+ 
```

#### 3246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24887-L24892` → after: `L24345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24345) · [Before (L24887-L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24887-L24892)

```diff
-                 if (NN[Bn[0]] = Bn[2], !NN[Bn[1]]) return -Bn[2];
-                 const eN = nN(NN[Bn[1]].left),
-                   tN = nN(NN[Bn[1]].right),
-                   ON = Math.abs(eN - tN);
-                 if (eN === 1 / 0 || tN === 1 / 0 || ON > Bn[2]) return 1 / 0;
-                 return Math.max(eN, tN) + Bn[2]
+                 return ws[kw[0]] = kw[4], ss[kw[2]](ws[kw[1]] >> ws[kw[3]] & kw[21] | kw[12])
```

#### 3247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24894-L24912` → after: `L24347-L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24347-L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24347-L24349) · [Before (L24894-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24894-L24912)

```diff
-               NN[Bn[0]] = Bn[1], window.__GLOBAL__HELPERS__ = {
-                 buildCharacterMap: function(...NN) {
-                   NN[Bn[0]] = Bn[2];
-                   const nN = {};
-                   for (let eN of NN[Bn[1]].replace(/[^w]/g, "").toLowerCase()) nN[eN] = nN[eN] + Bn[2] || Bn[2];
-                   return nN
-                 },
-                 isAnagrams: function(...NN) {
-                   NN[Bn[0]] = Bn[6];
-                   const nN = buildCharMap(NN[Bn[1]]),
-                     eN = buildCharMap(NN[Bn[2]]);
-                   for (let tN in nN)
-                     if (nN[tN] !== eN[tN]) return Bn[29];
-                   return Object.keys(nN).length !== Object.keys(eN).length ? Bn[29] : Bn[30]
-                 },
-                 isBalanced: function(...NN) {
- ... (3 more removed lines; see GitHub link above)
+ 
+               function ns(...ws) {
+                 return ws[kw[0]] = kw[3], (4294967168 & ws[kw[1]]) == kw[1] ? ss[kw[2]](ws[kw[1]]) : (ws[kw[3]] = "", (4294965248 & ws[kw[1]]) == kw[1] ? ws[kw[3]] = ss[kw[2]](ws[kw[1]] >> kw[19] & kw[34] | kw[28]) : (4294901760 & ws[kw[1]]) == kw[1] ? Mw(Gs(ws[kw[1]]), ws[kw[3]] … [truncated]
```

#### 3248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24914-L24953` → after: `L24351-L24364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24351-L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24351-L24364) · [Before (L24914-L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24914-L24953)

```diff
-             }
-             "clGmSAW" in jn && HN(), nN[Bn[9]] = Bn[62]
-           } else {
-             function FN(...NN) {
-               NN[Bn[0]] = Bn[1];
-               const nN = require("big-integer");
-               Tn(NN[Bn[8]] = class {
-                 static randomPrime(...NN) {
-                   NN[Bn[0]] = Bn[2];
-                   const eN = nN.one.shiftLeft(NN[Bn[1]] - Bn[2]),
-                     tN = nN.one.shiftLeft(NN[Bn[1]]).prev();
-                   for (; Bn[30];) {
-                     let NN = nN.randBetween(eN, tN);
-                     if (NN.isProbablePrime(Bn[70])) return NN
-                   }
-                 }
- ... (24 more removed lines; see GitHub link above)
+ 
+               function cs(...ws) {
+                 if (ws[kw[0]] = kw[1], ss[kw[4]] >= ss[kw[27]]) throw Error(kw[30]);
+                 if (Mw(ws[kw[2]] = ss[kw[25]][ss[kw[4]]] & kw[31], ss[kw[4]]++), (ws[kw[2]] & kw[28]) == kw[12]) return ws[kw[2]] & kw[21];
+                 throw Error(kw[35])
+               }
+ 
+               function Es(...ws) {
+                 if (Mw(ws[kw[0]] = kw[1], ws[kw[2]] = kw[23], ws[kw[29]] = kw[23], ws[kw[4]] = kw[23], ws[kw[27]] = kw[23], ws[-kw[33]] = kw[23]), ss[kw[4]] > ss[kw[27]]) throw Error(kw[30]);
+                 if (ss[kw[4]] == ss[kw[27]]) return kw[5];
+                 if (Mw(ws[kw[2]] = ss[kw[25]][ss[kw[4]]] & kw[31], ss[kw[4]]++), (ws[kw[2]] & kw[12]) == kw[1]) return ws[kw[2]];
+                 if ((ws[kw[2]] & kw[32]) == kw[28]) {
+                   if (Mw(ws[kw[29]] = cs(), ws[-kw[33]] = (ws[kw[2]] & kw[34]) << kw[19] | ws[kw[29]]), ws[-kw[33]] >= kw[12]) return ws[-kw[33]];
+                   throw Error(kw[35])
```

#### 3249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24955-L24963` → after: `L24366-L24368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24366-L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24366-L24368) · [Before (L24955-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24955-L24963)

```diff
-                 static decode(...NN) {
-                   NN[Bn[0]] = Bn[2];
-                   const nN = NN[Bn[1]].toString();
-                   NN[Bn[2]] = "";
-                   for (let eN = Bn[1]; eN < nN.length; eN += Bn[6]) {
-                     let tN = Number(nN.substr(eN, Bn[6]));
-                     tN <= Bn[73] ? (NN[Bn[2]] += String.fromCharCode(Number(nN.substr(eN, Bn[27]))), eN++) : NN[Bn[2]] += String.fromCharCode(tN)
-                   }
-                   return NN[Bn[2]]
+                 if ((ws[kw[2]] & kw[36]) == kw[32]) {
+                   if (Mw(ws[kw[29]] = cs(), ws[kw[4]] = cs(), ws[-kw[33]] = (ws[kw[2]] & kw[37]) << kw[20] | ws[kw[29]] << kw[19] | ws[kw[4]]), ws[-kw[33]] >= 2048) return Gs(ws[-kw[33]]), ws[-kw[33]];
+                   throw Error(kw[35])
```

#### 3250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24965` → after: `L24370-L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24370-L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24370-L24394) · [Before (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24965)

```diff
-               }, module.exports = NN[Bn[8]])
+                 if ((248 & ws[kw[2]]) == kw[36] && (Mw(ws[kw[29]] = cs(), ws[kw[4]] = cs(), ws[kw[27]] = cs(), ws[-kw[33]] = (ws[kw[2]] & kw[38]) << kw[39] | ws[kw[29]] << kw[20] | ws[kw[4]] << kw[19] | ws[kw[27]]), ws[-kw[33]] >= kw[14] && ws[-kw[33]] <= 1114111)) return ws[-kw[ … [truncated]
+                 throw Error("Invalid UTF-8 detected")
+               }
+               Mw(ss[kw[0]] = kw[3], ss[kw[2]] = String.fromCharCode), Mw(ss[kw[25]] = kw[23], ss[kw[27]] = kw[23], ss[kw[4]] = kw[23]), Mw(ss[kw[1]].version = "3.0.0", ss[kw[1]].encode = function(...ss) {
+                 for (Mw(ss[kw[0]] = kw[3], ss[-kw[22]] = ws(ss[kw[1]]), ss[-kw[26]] = ss[-kw[22]].length, ss[kw[25]] = -kw[3], ss[kw[15]] = kw[23], ss[kw[24]] = ""); ++ss[kw[25]] < ss[-kw[26]];) Mw(ss[kw[15]] = ss[-kw[22]][ss[kw[25]]], ss[kw[24]] += ns(ss[kw[15]]));
+                 return ss[kw[24]]
+               }, ss[kw[1]].decode = function(Gs) {
+                 var us, ns;
+                 for (Mw(ss[kw[25]] = ws(Gs), ss[kw[27]] = ss[kw[25]].length, ss[kw[4]] = kw[1], us = [], ns = void 0);
+                   (ns = Es()) !== kw[5];) us.push(ns);
+                 return function(...ws) {
+                   for (Mw(ws[kw[0]] = kw[3], ws[kw[3]] = ws[kw[1]].length, ws[-kw[12]] = -kw[3], ws[kw[13]] = kw[23], ws[kw[15]] = ""); ++ws[-kw[12]] < ws[kw[3]];) ws[kw[13]] = ws[kw[1]][ws[-kw[12]]], ws[kw[13]] > 65535 && Mw(ws[kw[13]] -= kw[14], ws[kw[15]] += ss[kw[2]](ws[kw[13 … [truncated]
+                   return ws[kw[15]]
+                 }(us)
+               })
+             }("undefined" === typeof exports ? this.utf8 = {} : exports)
+ ... (9 more added lines; see GitHub link above)
```

#### 3251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24967-L24969` → after: `L24396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24396) · [Before (L24967-L24969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24967-L24969)

```diff
-             if ("M3h5Ap" + Bn[38] in jn && FN(), (Bn[1], ON[Bn[16] + Bn[17]])("y4ynb")) nN[Bn[9]] = "p";
-             else if ((Bn[1], ON[Bn[16] + Bn[17]])("y4ynl")) nN[Bn[9]] = "o";
-             else {
+             if ("QOKcHCO" in Qw && cs(), (kw[1], ns[kw[6] + kw[7]])("urhrff")) {
```

#### 3252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24971-L24974` → after: `L24398-L24401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24398-L24401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24398-L24401) · [Before (L24971-L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24971-L24974)

```diff
-                 function nN() {}
-                 NN[Bn[0]] = Bn[1], Tn(NN[Bn[45]] = function(...NN) {
-                   for (Tn(NN[Bn[0]] = Bn[6], NN[Bn[6]] = Bn[1], NN[Bn[42]] = Bn[1], NN[Bn[23]] = new nN(Bn[1]), NN[Bn[43]] = NN[Bn[23]], NN[Bn[11]] = NN[Bn[1]], NN[Bn[40]] = NN[Bn[2]]); NN[Bn[11]] !== Bn[41] || NN[Bn[40]] !== Bn[41];) Tn(NN[Bn[42]] = (NN[Bn[11]] ? NN[Bn[11]].val  … [truncated]
-                   return NN[Bn[6]] && (NN[Bn[43]].next = new nN(NN[Bn[6]])), NN[Bn[23]].next
+                 Mw(ss[kw[0]] = kw[1], ss[kw[45]] = function(...ss) {
+                   for (Mw(ss[kw[0]] = kw[3], ss[-kw[43]] = ss[kw[1]].length, ss[kw[4]] = [], ss[kw[27]] = kw[1]), ss[kw[10]] = kw[1]; ss[kw[10]] < ss[-kw[43]]; ss[kw[10]]++) ss[kw[4]].push(ss[kw[10]] !== kw[1] && ss[kw[1]][ss[kw[10]]] > ss[kw[1]][ss[kw[10]] - kw[3]] ? ss[kw[4]][s … [truncated]
+                   for (ss[-kw[44]] = ss[-kw[43]] - kw[3]; ss[-kw[44]] >= kw[1]; ss[-kw[44]]--) ss[-kw[44]] !== ss[-kw[43]] - kw[3] && ss[kw[1]][ss[-kw[44]]] > ss[kw[1]][ss[-kw[44]] + kw[3]] && (ss[kw[4]][ss[-kw[44]]] = Math.max(ss[kw[4]][ss[-kw[44]]], ss[kw[4]][ss[-kw[44]] + kw[3 … [truncated]
+                   return ss[kw[27]]
```

#### 3253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24977-L25021` → after: `L24404-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24404-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24404-L24424) · [Before (L24977-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L24977-L25021)

```diff
-               if ("TgFp4w" in jn && fN(), (Bn[1], ON[Bn[16] + Bn[17]])("y4yns")) nN[Bn[9]] = "v";
-               else {
-                 function rN(...NN) {
-                   Tn(NN[Bn[0]] = Bn[1], NN[Bn[8]] = function(...nN) {
-                     return Tn(nN[Bn[0]] = Bn[2], nN[Bn[8]] = []), (nN[Bn[1]] === Bn[2] || nN[Bn[1]] >= Bn[23]) && NN[Bn[25]](nN[Bn[8]], [], nN[Bn[1]], Bn[1]), nN[Bn[8]]
-                   }, NN[Bn[25]] = function(...nN) {
-                     for (nN[Bn[0]] = Bn[23], nN[-Bn[46]] = nN[Bn[27]]; nN[-Bn[46]] < nN[Bn[6]]; nN[-Bn[46]]++) {
-                       if (nN[Bn[2]].length !== nN[-Bn[46]]) return;
-                       for (nN[Bn[25]] = Bn[1]; nN[Bn[25]] < nN[Bn[6]]; nN[Bn[25]]++) NN[Bn[4]](nN[Bn[2]], [nN[-Bn[46]], nN[Bn[25]]]) && (Tn(nN[Bn[2]].push([nN[-Bn[46]], nN[Bn[25]]]), NN[Bn[25]](nN[Bn[1]], nN[Bn[2]], nN[Bn[6]], nN[-Bn[46]] + Bn[2])), nN[Bn[2]].length === nN[Bn[6]] … [truncated]
-                     }
-                   }, NN[Bn[5]] = function(...NN) {
-                     for (Tn(NN[Bn[0]] = Bn[2], NN[Bn[8]] = [], NN[Bn[25]] = NN[Bn[1]].length), NN[Bn[27]] = Bn[1]; NN[Bn[27]] < NN[Bn[25]]; NN[Bn[27]]++)
-                       for (NN[Bn[8]][NN[Bn[27]]] = "", NN[Bn[23]] = Bn[1]; NN[Bn[23]] < NN[Bn[25]]; NN[Bn[23]]++) NN[Bn[8]][NN[Bn[27]]] += NN[Bn[1]][NN[Bn[27]]][Bn[2]] === NN[Bn[23]] ? Bn[57] : Bn[58];
-                     return NN[Bn[8]]
-                   }, NN[Bn[4]] = function(...NN) {
-                     for (Tn(NN[Bn[0]] = Bn[6], NN[Bn[6]] = NN[Bn[1]].length), NN[Bn[27]] = Bn[1]; NN[Bn[27]] < NN[Bn[6]]; NN[Bn[27]]++) {
- ... (29 more removed lines; see GitHub link above)
+               "sAwKpA" in Qw && Es(), ws[kw[2]] = "5"
+             } else {
+               function Ks(...ss) {
+                 ss[kw[0]] = kw[1];
+                 const ws = require("path"),
+                   {
+                     version: Gs
+                   } = require("../../package"),
+                   {
+                     version: us
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: ns
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: cs
+ ... (5 more added lines; see GitHub link above)
```

#### 3254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25024-L25039` → after: `L24427-L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24427-L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24427-L24430) · [Before (L25024-L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25024-L25039)

```diff
-                     Tn(NN[Bn[0]] = Bn[1], NN[Bn[8]] = function(...nN) {
-                       return Tn(nN[Bn[0]] = Bn[2], nN[-Bn[53]] = []), (nN[Bn[1]] === Bn[2] || nN[Bn[1]] >= Bn[23]) && NN[Bn[25]](nN[-Bn[53]], [], nN[Bn[1]], Bn[1]), nN[-Bn[53]]
-                     }, NN[Bn[25]] = function(...nN) {
-                       for (nN[Bn[0]] = Bn[23], nN[Bn[8]] = nN[Bn[27]]; nN[Bn[8]] < nN[Bn[6]]; nN[Bn[8]]++) {
-                         if (nN[Bn[2]].length !== nN[Bn[8]]) return;
-                         for (nN[Bn[3]] = Bn[1]; nN[Bn[3]] < nN[Bn[6]]; nN[Bn[3]]++) NN[Bn[4]](nN[Bn[2]], [nN[Bn[8]], nN[Bn[3]]]) && (Tn(nN[Bn[2]].push([nN[Bn[8]], nN[Bn[3]]]), NN[Bn[25]](nN[Bn[1]], nN[Bn[2]], nN[Bn[6]], nN[Bn[8]] + Bn[2])), nN[Bn[2]].length === nN[Bn[6]] && nN[Bn … [truncated]
-                       }
-                     }, NN[-Bn[54]] = function(...NN) {
-                       for (Tn(NN[Bn[0]] = Bn[2], NN[Bn[8]] = [], NN[-Bn[55]] = NN[Bn[1]].length), NN[Bn[47]] = Bn[1]; NN[Bn[47]] < NN[-Bn[55]]; NN[Bn[47]]++)
-                         for (NN[Bn[8]][NN[Bn[47]]] = "", NN[Bn[56]] = Bn[1]; NN[Bn[56]] < NN[-Bn[55]]; NN[Bn[56]]++) NN[Bn[8]][NN[Bn[47]]] += NN[Bn[1]][NN[Bn[47]]][Bn[2]] === NN[Bn[56]] ? Bn[57] : Bn[58];
-                       return NN[Bn[8]]
-                     }, NN[Bn[4]] = function(NN, nN) {
-                       var eN, tN = NN.length;
-                       for (eN = Bn[1]; eN < tN; eN++) {
-                         if (NN[eN][Bn[1]] === nN[Bn[1]] || NN[eN][Bn[2]] === nN[Bn[2]]) return Bn[29];
-                         if (Math.abs((NN[eN][Bn[1]] - nN[Bn[1]]) / (NN[eN][Bn[2]] - nN[Bn[2]])) === Bn[2]) return Bn[29]
+                     Mw(ss[kw[0]] = kw[1], ss[kw[13]] = function(...ss) {
+                       for (Mw(ss[kw[0]] = kw[3], ss[kw[2]] = kw[1], ss[kw[4]] = {}, ss[kw[13]] = kw[1], ss[-kw[51]] = kw[1], ss[-kw[53]] = kw[1], ss[kw[50]] = ss[kw[1]].length), ss[kw[49]] = kw[1]; ss[kw[49]] < ss[kw[50]]; ss[kw[49]]++) {
+                         for (Mw(ss[kw[4]] = {}, ss[kw[13]] = kw[1], ss[-kw[51]] = kw[3]), ss[kw[52]] = ss[kw[49]] + kw[3]; ss[kw[52]] < ss[kw[50]]; ss[kw[52]]++) ss[kw[1]][ss[kw[49]]].x !== ss[kw[1]][ss[kw[52]]].x || ss[kw[1]][ss[kw[49]]].y !== ss[kw[1]][ss[kw[52]]].y ? (ss[kw[1] … [truncated]
+                         Mw(ss[kw[13]] += ss[-kw[51]], ss[kw[2]] = Math.max(ss[kw[2]], ss[kw[13]]))
```

#### 3255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25041-L25042` → after: `L24432-L24433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24432-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24432-L24433) · [Before (L25041-L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25041-L25042)

```diff
-                       return Bn[30]
-                     }, console.log(NN[Bn[8]]))
+                       return ss[kw[2]]
+                     }, console.log(ss[kw[13]]))
```

#### 3256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25044-L25060` → after: `L24435-L24442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24435-L24442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24435-L24442) · [Before (L25044-L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25044-L25060)

```diff
-                   if ("SO45IW" in jn && BN(), (Bn[1], ON[Bn[16] + Bn[17]])("lasedkhas")) {
-                     function hN(...NN) {
-                       function nN(...NN) {
-                         return NN[Bn[0]] = Bn[2], NN[Bn[1]][Bn[2]] * Bn[60] + (NN[Bn[1]][Bn[1]] < Bn[1] ? Bn[59] | NN[Bn[1]][Bn[1]] : NN[Bn[1]][Bn[1]])
-                       }
- 
-                       function eN(NN) {
-                         switch (((NN & Bn[59]) !== Bn[1]) * Bn[2] + (NN < Bn[1]) * Bn[6]) {
-                           case Bn[1]:
-                             return [NN % Bn[59], Math.trunc(NN / Bn[60])];
-                           case Bn[2]:
-                             return [NN % Bn[59] - Bn[59], Math.trunc(NN / Bn[60]) + Bn[2]];
-                           case Bn[6]:
-                             return [((NN + Bn[59]) % Bn[59] + Bn[59]) % Bn[59], Math.round(NN / Bn[60])];
-                           case Bn[27]:
-                             return [NN % Bn[59], Math.trunc(NN / Bn[60])]
- ... (1 more removed lines; see GitHub link above)
+                   if ("d6fofr" + kw[65] in Qw && bs(), (kw[1], ns[kw[6] + kw[7]])("y4ynb")) {
+                     "vVsess" in Qw && (module.exports = async (ss = () => {
+                       throw new Error(kw[69])
+                     }) => {
+                       const ws = new Set(process.argv.slice(kw[4]));
+                       if (!ws.has(kw[70])) {
+                         if (ws.size !== kw[3]) return kw[5];
+                         if (!ws.has(kw[71])) return kw[5]
```

#### 3257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25062-L25068` → after: `L24444-L24447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24444-L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24444-L24447) · [Before (L25062-L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25062-L25068)

```diff
-                       NN[Bn[0]] = Bn[1], Tn(NN[Bn[25]] = nN([Bn[6], Bn[23]]), NN[Bn[4]] = nN([Bn[2], Bn[6]]), NN[Bn[61]] = NN[Bn[25]] + NN[Bn[4]], NN[-Bn[63]] = NN[Bn[61]] - NN[Bn[4]], NN[Bn[62]] = NN[-Bn[63]] * Bn[6], NN[Bn[35]] = NN[Bn[62]] / Bn[6], console.log(eN(NN[Bn[61]])), … [truncated]
-                     }
-                     "hhO5J0O" in jn && hN(), nN[Bn[9]] = "u"
-                   } else if ((Bn[1], ON[Bn[16] + Bn[17]])("qmzf8k3n")) nN[Bn[9]] = Bn[8];
-                   else if ((Bn[1], ON[Bn[16] + Bn[17]])("nb7fq2")) {
-                     nN[Bn[9]] = Bn[25]
-                   } else {
+                       return await (async () => void 0 === await ss() ? kw[75] + kw[76] : "")(), kw[40]
+                     }), ws[kw[2]] = "p"
+                   } else if ((kw[1], ns[kw[6] + kw[7]])("y4ynl")) ws[kw[2]] = "o";
+                   else {
```

#### 3258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25070-L25082` → after: `L24449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24449) · [Before (L25070-L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25070-L25082)

```diff
-                       Tn(NN[Bn[0]] = Bn[1], NN[Bn[25]] = function(...NN) {
-                         for (Tn(NN[Bn[0]] = Bn[2], NN[Bn[65]] = NN[Bn[1]].length, NN[Bn[6]] = [], NN[Bn[4]] = Bn[1], NN[-Bn[66]] = Bn[1], NN[Bn[1]].sort(((NN, nN) => NN - nN))), NN[-Bn[64]] = Bn[1]; NN[-Bn[64]] < NN[Bn[65]]; NN[-Bn[64]]++)
-                           if (!(NN[-Bn[64]] > Bn[1] && NN[Bn[1]][NN[-Bn[64]]] === NN[Bn[1]][NN[-Bn[64]] - Bn[2]]))
-                             for (Tn(NN[Bn[4]] = NN[-Bn[64]] + Bn[2], NN[-Bn[66]] = NN[Bn[65]] - Bn[2]); NN[Bn[4]] < NN[-Bn[66]];)
-                               if (NN[Bn[1]][NN[-Bn[64]]] + NN[Bn[1]][NN[Bn[4]]] + NN[Bn[1]][NN[-Bn[66]]] < Bn[1]) NN[Bn[4]]++;
-                               else if (NN[Bn[1]][NN[-Bn[64]]] + NN[Bn[1]][NN[Bn[4]]] + NN[Bn[1]][NN[-Bn[66]]] > Bn[1]) NN[-Bn[66]]--;
-                         else {
-                           for (NN[Bn[6]].push([NN[Bn[1]][NN[-Bn[64]]], NN[Bn[1]][NN[Bn[4]]], NN[Bn[1]][NN[-Bn[66]]]]); NN[Bn[4]] < NN[-Bn[66]] && NN[Bn[1]][NN[Bn[4]]] === NN[Bn[1]][NN[Bn[4]] + Bn[2]];) NN[Bn[4]]++;
-                           for (; NN[Bn[4]] < NN[-Bn[66]] && NN[Bn[1]][NN[-Bn[66]]] === NN[Bn[1]][NN[-Bn[66]] - Bn[2]];) NN[-Bn[66]]--;
-                           Tn(NN[Bn[4]]++, NN[-Bn[66]]--)
-                         }
-                         return NN[Bn[6]]
-                       }, console.log(NN[Bn[25]]))
+                       ss[kw[0]] = kw[1]
```

#### 3259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25084` → after: `L24451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24451) · [Before (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25084)

```diff
-                     if ("eJQVa1" in jn && RN(), (Bn[1], ON[Bn[16] + Bn[17]])("lkq3m")) {
+                     if ("E1JnNd" in Qw && os(), (kw[1], ns[kw[6] + kw[7]])("y4yns")) {
```

#### 3260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25086-L25102` → after: `L24453-L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24453-L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24453-L24457) · [Before (L25086-L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25086-L25102)

```diff
-                         function nN(...NN) {
-                           return NN[Bn[0]] = Bn[2], NN[Bn[1]][Bn[2]] * Bn[60] + (NN[Bn[1]][Bn[1]] < Bn[1] ? Bn[59] | NN[Bn[1]][Bn[1]] : NN[Bn[1]][Bn[1]])
-                         }
- 
-                         function eN(...NN) {
-                           switch (NN[Bn[0]] = Bn[2], ((NN[Bn[1]] & Bn[59]) !== Bn[1]) * Bn[2] + (NN[Bn[1]] < Bn[1]) * Bn[6]) {
-                             case Bn[1]:
-                               return [NN[Bn[1]] % Bn[59], Math.trunc(NN[Bn[1]] / Bn[60])];
-                             case Bn[2]:
-                               return [NN[Bn[1]] % Bn[59] - Bn[59], Math.trunc(NN[Bn[1]] / Bn[60]) + Bn[2]];
-                             case Bn[6]:
-                               return [((NN[Bn[1]] + Bn[59]) % Bn[59] + Bn[59]) % Bn[59], Math.round(NN[Bn[1]] / Bn[60])];
-                             case Bn[27]:
-                               return [NN[Bn[1]] % Bn[59], Math.trunc(NN[Bn[1]] / Bn[60])]
-                           }
-                         }
- ... (1 more removed lines; see GitHub link above)
+                         function ws() {}
+                         ss[kw[0]] = kw[1], Mw(ss[kw[2]] = function(...ss) {
+                           for (Mw(ss[kw[0]] = kw[4], ss[-kw[64]] = kw[1], ss[-kw[63]] = kw[1], ss[-kw[61]] = new ws(kw[1]), ss[kw[41]] = ss[-kw[61]], ss[kw[19]] = ss[kw[1]], ss[kw[62]] = ss[kw[3]]); ss[kw[19]] !== kw[60] || ss[kw[62]] !== kw[60];) Mw(ss[-kw[63]] = (ss[kw[19]] ? s … [truncated]
+                           return ss[-kw[64]] && (ss[kw[41]].next = new ws(ss[-kw[64]])), ss[-kw[61]].next
+                         }, console.log(ss[kw[2]]))
```

#### 3261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25104-L25106` → after: `L24459-L24460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24459-L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24459-L24460) · [Before (L25104-L25106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25104-L25106)

```diff
-                       "n1OMwS" in jn && GN(), nN[Bn[9]] = "mk:lk"
-                     } else if ((Bn[1], ON[Bn[16] + Bn[17]])(Bn[69])) nN[Bn[9]] = (Bn[1], ON[Bn[16] + Bn[17]])(Bn[69]);
-                     else {
+                       "OnI3jQk" in Qw && Zs(), ws[kw[2]] = "v"
+                     } else {
```

#### 3262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25108-L25143` → after: `L24462-L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24462-L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24462-L24467) · [Before (L25108-L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25108-L25143)

```diff
-                         NN[Bn[0]] = Bn[1];
-                         const nN = require("big-integer");
-                         Tn(NN[Bn[8]] = class {
-                           static randomPrime(...NN) {
-                             NN[Bn[0]] = Bn[2];
-                             const eN = nN.one.shiftLeft(NN[Bn[1]] - Bn[2]),
-                               tN = nN.one.shiftLeft(NN[Bn[1]]).prev();
-                             for (; Bn[30];) {
-                               let NN = nN.randBetween(eN, tN);
-                               if (NN.isProbablePrime(Bn[70])) return NN
-                             }
-                           }
-                           static generate(...NN) {
-                             NN[Bn[0]] = Bn[2];
-                             const eN = nN(Bn[71]);
-                             let tN, ON;
- ... (20 more removed lines; see GitHub link above)
+                         Mw(ss[kw[0]] = kw[1], ss[kw[2]] = function(...ws) {
+                           return Mw(ws[kw[0]] = kw[3], ws[kw[66]] = []), (ws[kw[1]] === kw[3] || ws[kw[1]] >= kw[15]) && ss[kw[29]](ws[kw[66]], [], ws[kw[1]], kw[1]), ws[kw[66]]
+                         }, ss[kw[29]] = function(...ws) {
+                           for (ws[kw[0]] = kw[15], ws[kw[15]] = ws[kw[27]]; ws[kw[15]] < ws[kw[4]]; ws[kw[15]]++) {
+                             if (ws[kw[3]].length !== ws[kw[15]]) return;
+                             for (ws[kw[67]] = kw[1]; ws[kw[67]] < ws[kw[4]]; ws[kw[67]]++) ss[kw[13]](ws[kw[3]], [ws[kw[15]], ws[kw[67]]]) && (Mw(ws[kw[3]].push([ws[kw[15]], ws[kw[67]]]), ss[kw[29]](ws[kw[1]], ws[kw[3]], ws[kw[4]], ws[kw[15]] + kw[3])), ws[kw[3]].length === ws[kw … [truncated]
```

#### 3263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25145-L25153` → after: `L24469-L24476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24469-L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24469-L24476) · [Before (L25145-L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25145-L25153)

```diff
-                           static decode(...NN) {
-                             NN[Bn[0]] = Bn[2];
-                             const nN = NN[Bn[1]].toString();
-                             NN[Bn[2]] = "";
-                             for (let eN = Bn[1]; eN < nN.length; eN += Bn[6]) {
-                               let tN = Number(nN.substr(eN, Bn[6]));
-                               tN <= Bn[73] ? (NN[Bn[2]] += String.fromCharCode(Number(nN.substr(eN, Bn[27]))), eN++) : NN[Bn[2]] += String.fromCharCode(tN)
-                             }
-                             return NN[Bn[2]]
+                         }, ss[kw[27]] = function(...ss) {
+                           for (Mw(ss[kw[0]] = kw[3], ss[kw[68]] = [], ss[kw[29]] = ss[kw[1]].length), ss[kw[13]] = kw[1]; ss[kw[13]] < ss[kw[29]]; ss[kw[13]]++)
+                             for (ss[kw[68]][ss[kw[13]]] = "", ss[kw[10]] = kw[1]; ss[kw[10]] < ss[kw[29]]; ss[kw[10]]++) ss[kw[68]][ss[kw[13]]] += ss[kw[1]][ss[kw[13]]][kw[3]] === ss[kw[10]] ? kw[89] : kw[90];
+                           return ss[kw[68]]
+                         }, ss[kw[13]] = function(...ss) {
+                           for (Mw(ss[kw[0]] = kw[4], ss[kw[4]] = ss[kw[1]].length), ss[kw[29]] = kw[1]; ss[kw[29]] < ss[kw[4]]; ss[kw[29]]++) {
+                             if (ss[kw[1]][ss[kw[29]]][kw[1]] === ss[kw[3]][kw[1]] || ss[kw[1]][ss[kw[29]]][kw[3]] === ss[kw[3]][kw[3]]) return kw[5];
+                             if (Math.abs((ss[kw[1]][ss[kw[29]]][kw[1]] - ss[kw[3]][kw[1]]) / (ss[kw[1]][ss[kw[29]]][kw[3]] - ss[kw[3]][kw[3]])) === kw[3]) return kw[5]
```

#### 3264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25155` → after: `L24478-L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24478-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24478-L24479) · [Before (L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25155)

```diff
-                         }, module.exports = NN[Bn[8]])
+                           return kw[40]
+                         }, console.log(ss[kw[2]]))
```

#### 3265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25157-L25158` → after: `L24481-L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24481-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24481-L24495) · [Before (L25157-L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25157-L25158)

```diff
-                       if ("RVywU9m" in jn && sN(), (Bn[1], TN[Bn[5]])()) nN[Bn[9]] = "mk:em";
-                       else {
+                       if ("JAjO1L" + kw[65] in Qw && Us(), (kw[1], ns[kw[6] + kw[7]])("hteyje" + kw[65])) {
+                         "NfyV8B9" in Qw && (module.exports = async (ss = () => {
+                           throw new Error(kw[69])
+                         }) => {
+                           const ws = new Set(process.argv.slice(kw[4]));
+                           if (!ws.has(kw[70])) {
+                             if (ws.size !== kw[3]) return kw[5];
+                             if (!ws.has(kw[71])) return kw[5]
+                           }
+                           return await (async () => void 0 === await ss() ? kw[75] + kw[76] : "")(), kw[40]
+                         }), ws[kw[2]] = "q"
+                       } else if ((kw[1], ns[kw[6] + kw[7]])("ksafdu")) ws[kw[2]] = "r";
+                       else if ((kw[1], ns[kw[6] + kw[7]])("dfgaasdas")) {
+                         ws[kw[2]] = "s"
+                       } else if ((kw[1], ns[kw[6] + kw[7]])(kw[80] + kw[81])) {
```

#### 3266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25160` → after: `L24497-L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24497-L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24497-L24528) · [Before (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25160)

```diff
-                           NN[Bn[0]] = Bn[1]
+                           ss[kw[0]] = kw[1];
+                           const ws = require("path"),
+                             {
+                               version: Gs
+                             } = require("../../package"),
+                             {
+                               version: us
+                             } = require("@redacted/enterprise-plugin/package"),
+                             {
+                               version: ns
+                             } = require("@redacted/components/package"),
+                             {
+                               sdkVersion: cs
+                             } = require("@redacted/enterprise-plugin");
+                           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ws.resolve(__dirname, kw[77] + kw[78] + kw[79])
+                         }
+ ... (16 more added lines; see GitHub link above)
```

#### 3267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25162-L25169` → after: `L24530-L24599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24530-L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24530-L24599) · [Before (L25162-L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25162-L25169)

```diff
-                         "ExJg0NR" in jn && cN(), nN[Bn[2]] = Bn[28];
-                         const oN = (Bn[1], gN[Bn[62]])();
-                         nN[Bn[9]] = (nN[Bn[2]] = function(NN, nN, eN, tN, ON, VN) {
-                           if (null !== NN && nN) return NN;
-                           if (null === wN && null !== tN) try {
-                             wN = (0, iN.d)(tN)
-                           } catch {
-                             wN = (0, YN.i)("unknown")
+                         "L62wjA" in Qw && xs(), ws[kw[2]] = kw[92]
+                       } else if ((kw[1], ns[kw[6] + kw[7]])("qmzf8k3n")) ws[kw[2]] = kw[2];
+                       else if ((kw[1], ns[kw[6] + kw[7]])("nb7fq2")) ws[kw[2]] = kw[29];
+                       else {
+                         function qs() {
+                           var ss;
+                           Mw(ss = function(...ws) {
+                             if (Mw(ws[kw[0]] = kw[19], ws[kw[2]] = kw[60]), !(ws[kw[41]] < kw[1])) {
+                               if (ws[kw[41]] === kw[1]) return ws[kw[1]].push(ws[kw[3]]);
+                               for (ws[kw[84]] = ws[kw[4]]; ws[kw[84]] < ws[kw[27]] && !(ws[kw[15]][ws[kw[84]]] > ws[kw[41]]); ws[kw[84]]++) ws[kw[84]] > ws[kw[4]] && ws[kw[15]][ws[kw[84]]] === ws[kw[15]][ws[kw[84]] - kw[3]] || Mw(ws[kw[2]] = Array.from(ws[kw[3]]), ws[kw[2]].push( … [truncated]
+                             }
+                           }, console.log((function(ws, Gs) {
+                             var us, ns = [];
+                             return Mw(us = ws.length, ws.sort(((ss, ws) => ss - ws)), ss(ns, [], kw[1], us, ws, Gs)), ns
+                           })))
+                         }
+ ... (54 more added lines; see GitHub link above)
```

#### 3268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25171-L25176` → after: `L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24601) · [Before (L25171-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25171-L25176)

```diff
-                           const uN = (0, iN.i)(ON, VN),
-                             KN = (null === NN ? 0 : 1) + (null === eN ? 0 : 1) + (null === wN ? 0 : 1) + (null === uN ? 0 : 1);
-                           if (0 === KN) return null;
-                           let HN = ZN++ % KN;
-                           return null !== NN && 0 === HN-- ? NN : null !== eN && 0 === HN-- ? eN : null !== wN && 0 === HN-- ? wN : uN
-                         }(oN, oN !== Bn[41] && (Bn[1], gN[Bn[74]])(oN), (Bn[1], JN[Bn[4]])(), bN[Bn[35]], bN[Bn[13]], bN.j)) !== Bn[41] && nN[Bn[2]] !== void Bn[1] ? nN[Bn[2]] : nN[Bn[9]]
+                         }
```

#### 3269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25190-L25191` → after: `L24619-L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24619-L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24619-L24620) · [Before (L25190-L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25190-L25191)

```diff
-         return nN[Bn[9]]
-       })
+         return ws[kw[2]]
+       }
```

#### 3270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25194` → after: `L24623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24623) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25194)

```diff
-   42095: (NN, nN, eN) => {
+   41859: (ss, ws, Gs) => {
```

#### 3271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25197` → after: `L24626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24626) · [Before (L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25197)

```diff
-       d: () => tN
+       e: () => us
```

#### 3272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25205` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24634) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25205)

```diff
-   41883: (NN, nN, eN) => {
+   41667: (ss, ws, Gs) => {
```

#### 3273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25207` → after: `L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24636) · [Before (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25207)

```diff
-       c: () => tN
+       e: () => us
```

#### 3274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25218` → after: `L24647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24647) · [Before (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25218)

```diff
-   42589: (NN, nN, eN) => {
+   42349: (ss, ws, Gs) => {
```

#### 3275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25220-L25221` → after: `L24649-L24650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24649-L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24649-L24650) · [Before (L25220-L25221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25220-L25221)

```diff
-       b: () => tN,
-       c: () => ON
+       d: () => us,
+       e: () => ns
```

#### 3276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25244` → after: `L24673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24673) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25244)

```diff
-   40316: (NN, nN, eN) => {
+   40176: (ss, ws, Gs) => {
```

#### 3277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25246` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24675) · [Before (L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25246)

```diff
-       e: () => bN
+       c: () => zs
```

#### 3278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25248-L25255` → after: `L24677-L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24677-L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24677-L24684) · [Before (L25248-L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25248-L25255)

```diff
-     var tN = eN(40324),
-       ON = eN(888),
-       VN = eN(7287),
-       uN = eN(40327),
-       KN = eN(40333),
-       HN = eN(40394),
-       FN = eN(40340),
-       fN = eN(456),
+     var us = Gs(40179),
+       ns = Gs(838),
+       cs = Gs(7143),
+       Es = Gs(40181),
+       Ks = Gs(40187),
+       bs = Gs(40251),
+       os = Gs(40192),
+       Zs = Gs(431),
```

#### 3279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25257-L25267` → after: `L24686-L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24686-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24686-L24696) · [Before (L25257-L25267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25257-L25267)

```diff
-       dN = eN(3125),
-       LN = eN(40391),
-       BN = eN(27),
-       jN = eN(21),
-       TN = eN(40342),
-       hN = eN(40344),
-       RN = eN(40352),
-       XN = eN(40355),
-       YN = eN(40369),
-       gN = eN(40378),
-       JN = eN(40387);
+       Ps = Gs(2998),
+       xs = Gs(40245),
+       qs = Gs(25),
+       ks = Gs(22),
+       Qs = Gs(40200),
+       Ms = Gs(40206),
+       ls = Gs(40213),
+       Cs = Gs(40221),
+       ms = Gs(40235),
+       gs = Gs(40238),
+       rs = Gs(40242);
```

#### 3280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25285-L25286` → after: `L24714-L24715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24714-L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24714-L24715) · [Before (L25285-L25286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25285-L25286)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new HN.h, this._howl = (0, KN.countDecodesAs)(new VN.Howl({
-           src: [...(0, tN.q)(NN).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new bs.i, this._howl = (0, Ks.countDecodesAs)(new cs.Howl({
+           src: [...(0, us.r)(ss).src],
```

#### 3281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25294` → after: `L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24723) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25294)

```diff
-         const nN = this._howl.play(uN.b);
+         const ws = this._howl.play(Es.e);
```

#### 3282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25322` → after: `L24751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24751) · [Before (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25322)

```diff
-             return eN = jN.d.get("soundOnFromAd") ? NN : 0, null === (ON = this.liveHowl()) || void 0 === ON || ON.volume(Math.min(1, eN * this._volumeMultiplier.getTotalMultipliedVal()), nN), tN
+             return Gs = ks.e.get("soundOnFromAd") ? ss : 0, null === (ns = this.liveHowl()) || void 0 === ns || ns.volume(Math.min(1, Gs * this._volumeMultiplier.getTotalMultipliedVal()), ws), us
```

#### 3283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25353` → after: `L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24782) · [Before (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25353)

```diff
-             return eN && (0, JN.e)(eN, nN, NN), tN
+             return Gs && (0, rs.b)(Gs, ws, ss), us
```

#### 3284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25365` → after: `L24794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24794) · [Before (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25365)

```diff
-         (0, uN.c)(this._howl, (() => {
+         (0, Es.h)(this._howl, (() => {
```

#### 3285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25381` → after: `L24810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24810) · [Before (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25381)

```diff
-           refDistance: HN = LN.g,
+           refDistance: bs = xs.j,
```

#### 3286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25404` → after: `L24833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24833) · [Before (L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25404)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new TN.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BN.k.subscribe("appManagerUpdated|soundVolume", (NN => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Qs.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
```

#### 3287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25411` → after: `L24840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24840) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25411)

```diff
-         let VN, uN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eN = (0, dN.g)()) || void 0 === eN ? void 0 : eN.cW,
+         let cs, Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Gs = (0, Ps.i)()) || void 0 === Gs ? void 0 : Gs.FY,
```

#### 3288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25413` → after: `L24842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24842) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25413)

```diff
-           HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LN.g,
+           bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xs.j,
```

#### 3289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25416-L25417` → after: `L24845-L24846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24845-L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24845-L24846) · [Before (L25416-L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25416-L25417)

```diff
-         (0, dN.g)() ? VN = !!Array.isArray(uN) || (0, FN.c)(uN) !== (null === (BN = (0, dN.g)()) || void 0 === BN ? void 0 : BN.cW): VN = !1;
-         const jN = (0, tN.i)(NN),
+         (0, Ps.i)() ? cs = !!Array.isArray(Es) || (0, os.b)(Es) !== (null === (qs = (0, Ps.i)()) || void 0 === qs ? void 0 : qs.FY): cs = !1;
+         const ks = (0, us.j)(ss),
```

#### 3290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25423-L25425` → after: `L24852-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24852-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24852-L24854) · [Before (L25423-L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25423-L25425)

```diff
-         const RN = (0, dN.g)(),
-           XN = Array.isArray(uN) ? uN : RN.pG.EY(uN),
-           YN = RN.pG.EY(RN.cW);
+         const ls = (0, Ps.i)(),
+           Cs = Array.isArray(Es) ? Es : ls.JF.zC(Es),
+           ms = ls.JF.zC(ls.FY);
```

#### 3291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25431` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24860) · [Before (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25431)

```diff
-               loudness: (0, TN.g)(nN, rN().Uu(XN, YN), HN),
+               loudness: (0, Qs.d)(ws, Us().YE(Cs, ms), bs),
```

#### 3292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25435` → after: `L24864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24864) · [Before (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25435)

```diff
-                 return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.getDurationMs()) && void 0 !== NN ? NN : 0
+                 return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.getDurationMs()) && void 0 !== ss ? ss : 0
```

#### 3293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25453` → after: `L24882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24882) · [Before (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25453)

```diff
-         }), JN.setPosition([XN[0], XN[1] + ON.d.Xh * ON.d.playerEyeToHeightRatio, XN[2]]), !fN && (0, gN.g)() && (0, gN.f)(jN, NN, XN[0] - YN[0], XN[2] - YN[2]), JN
+         }), rs.setPosition([Cs[0], Cs[1] + ns.i.ek * ns.i.playerEyeToHeightRatio, Cs[2]]), !Zs && (0, gs.f)() && (0, gs.c)(ks, ss, Cs[0] - ms[0], Cs[2] - ms[2]), rs
```

#### 3294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25456-L25457` → after: `L24885-L24886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24885-L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24885-L24886) · [Before (L25456-L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25456-L25457)

```diff
-         const nN = (0, tN.l)(NN) ? [NN] : (0, tN.u)(NN);
-         if (0 === nN.length) throw new Error(`Invalid sound name ${NN} (no sound has it or starts with it)`);
+         const ws = (0, us.n)(ss) ? [ss] : (0, us.t)(ss);
+         if (0 === ws.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
```

#### 3295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25461` → after: `L24890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24890) · [Before (L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25461)

```diff
-         let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XN.e;
+         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs.c;
```

#### 3296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25465` → after: `L24894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24894) · [Before (L25465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25465)

```diff
-         (0, RN.c)(eN, {
+         (0, ls.e)(Gs, {
```

#### 3297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25467` → after: `L24896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24896) · [Before (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25467)

```diff
-           HV: () => tN !== this.idlePreloadGeneration,
+           Kc: () => us !== this.idlePreloadGeneration,
```

#### 3298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25482` → after: `L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24911) · [Before (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25482)

```diff
-         for (const uN of null !== (VN = (0, tN.o)(nN)) && void 0 !== VN ? VN : []) {
+         for (const Es of null !== (cs = (0, us.p)(ws)) && void 0 !== cs ? cs : []) {
```

#### 3299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25489` → after: `L24918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24918) · [Before (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25489)

```diff
-         (0, XN.h)(nN);
+         (0, Cs.e)(ws);
```

#### 3300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25491` → after: `L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24920) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25491)

```diff
-         return eN.setGlobalVolume(jN.d.get("soundVolume")), NN[nN] = eN, eN
+         return Gs.setGlobalVolume(ks.e.get("soundVolume")), ss[ws] = Gs, Gs
```

#### 3301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25494` → after: `L24923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24923) · [Before (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25494)

```diff
-         (0, YN.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, ms.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 3302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25498` → after: `L24927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24927) · [Before (L25498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25498)

```diff
-           for (const [nN, eN] of Object.entries(NN)) !hN.e.has((0, tN.i)(nN)) && eN.loaded() && (eN.unloadOnceIdle(), delete NN[nN])
+           for (const [ws, Gs] of Object.entries(ss)) !Ms.b.has((0, us.j)(ws)) && Gs.loaded() && (Gs.unloadOnceIdle(), delete ss[ws])
```

#### 3303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25502` → after: `L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24931) · [Before (L25502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25502)

```diff
-   41914: (NN, nN, eN) => {
+   41694: (ss, ws, Gs) => {
```

#### 3304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25504-L25507` → after: `L24933-L24935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24933-L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24933-L24935) · [Before (L25504-L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25504-L25507)

```diff
-       d: () => CN,
-       f: () => MN,
-       g: () => GN,
-       i: () => DN,
+       b: () => Ts,
+       e: () => hs,
+       h: () => Os,
```

#### 3305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25509-L25510` → after: `L24937-L24939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24937-L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24937-L24939) · [Before (L25509-L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25509-L25510)

```diff
-       m: () => SN,
-       q: () => bN
+       l: () => Ws,
+       p: () => Vs,
+       t: () => zs
```

#### 3306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25512-L25514` → after: `L24941-L24943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24941-L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24941-L24943) · [Before (L25512-L25514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25512-L25514)

```diff
-     var tN = eN(41922),
-       ON = eN(56),
-       VN = eN(12);
+     var us = Gs(41703),
+       ns = Gs(53),
+       cs = Gs(10);
```

#### 3307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25531` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24960) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25531)

```diff
-       return -1 === nN ? NN : "abcdefghijklmnopqrstuvwxyz" [nN]
+       return -1 === ws ? ss : "abcdefghijklmnopqrstuvwxyz" [ws]
```

#### 3308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25563` → after: `L24992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L24992) · [Before (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25563)

```diff
-       return dN(tN, 0, tN.length, KN) ? ON + VN : ON + (LN ? function(NN) {
+       return Ps(us, 0, us.length, Ks) ? ns + cs : ns + (xs ? function(ss) {
```

#### 3309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25575` → after: `L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25004) · [Before (L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25575)

```diff
-         for (let KN = nN - eN === 2 && dN(NN, tN, eN - 1, fN) && -1 !== ON ? ON : tN; KN < nN; KN++) uN += NN[KN];
+         for (let Ks = ws - Gs === 2 && Ps(ss, us, Gs - 1, Zs) && -1 !== ns ? ns : us; Ks < ws; Ks++) Es += ss[Ks];
```

#### 3310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25617` → after: `L25046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25046) · [Before (L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25617)

```diff
-       return 0 === uN(nN[0], ON.d) ? function(NN, nN) {
+       return 0 === Es(ws[0], ns.c) ? function(ss, ws) {
```

#### 3311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25624-L25626` → after: `L25053-L25055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25053-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25053-L25055) · [Before (L25624-L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25624-L25626)

```diff
-           }(NN, nN)) return "blob:" + ON.d;
-         const eN = (0, VN.l)(VN.Q, JN, [iN(NN, nN)]);
-         return ON.d + (null === eN ? "" : eN[1])
+           }(ss, ws)) return "blob:" + ns.c;
+         const Gs = (0, cs.o)(cs.U, rs, [Ds(ss, ws)]);
+         return ns.c + (null === Gs ? "" : Gs[1])
```

#### 3312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25634` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25063) · [Before (L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25634)

```diff
-       const tN = (0, VN.l)(VN.Q, XN, [iN(NN, nN)]),
+       const us = (0, cs.o)(cs.U, Cs, [Ds(ss, ws)]),
```

#### 3313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25652` → after: `L25081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25081) · [Before (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25652)

```diff
-       return (0, tN.I)(sN(NN, nN))
+       return (0, us.y)(Is(ss, ws))
```

#### 3314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25656` → after: `L25085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25085) · [Before (L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25656)

```diff
-       const VN = (0, ON.h)(NN);
+       const cs = (0, ns.g)(ss);
```

#### 3315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25659` → after: `L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25088) · [Before (L25659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25659)

```diff
-       return (0, tN.j)(sN(VN, KN < eN ? nN[KN] : null))
+       return (0, us.h)(Is(cs, Ks < Gs ? ws[Ks] : null))
```

#### 3316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25669` → after: `L25098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25098) · [Before (L25669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25669)

```diff
-         fN = (0, VN.l)(VN.Q, tN, [NN]);
+         Zs = (0, cs.o)(cs.U, us, [ss]);
```

#### 3317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25671` → after: `L25100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25100) · [Before (L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25671)

```diff
-         const eN = (0, VN.l)(VN.Q, ON, [fN[0]]),
+         const Gs = (0, cs.o)(cs.U, ns, [Zs[0]]),
```

#### 3318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25676-L25678` → after: `L25105-L25107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25105-L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25105-L25107) · [Before (L25676-L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25676-L25678)

```diff
-             nN = (0, VN.l)(VN.Q, BN, [fN[0]]),
-             tN = null !== (0, VN.l)(VN.Q, jN, [NN]) ? NN : null === nN ? null : nN[1],
-             ON = null === tN ? null : (0, VN.l)(VN.Q, KN, [tN]);
+             ws = (0, cs.o)(cs.U, qs, [Zs[0]]),
+             us = null !== (0, cs.o)(cs.U, ks, [ss]) ? ss : null === ws ? null : ws[1],
+             ns = null === us ? null : (0, cs.o)(cs.U, Ks, [us]);
```

#### 3319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25681` → after: `L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25110) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25681)

```diff
-         null !== eN && (null === HN ? HN = eN[0] : null === FN && eN[0] !== HN && (FN = wN(fN[0], eN))), fN = (0, VN.l)(VN.Q, tN, [NN])
+         null !== Gs && (null === bs ? bs = Gs[0] : null === os && Gs[0] !== bs && (os = ys(Zs[0], Gs))), Zs = (0, cs.o)(cs.U, us, [ss])
```

#### 3320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25683` → after: `L25112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25112) · [Before (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25683)

```diff
-       return null !== (eN = FN) && void 0 !== eN ? eN : null === HN ? "none" : "own"
+       return null !== (Gs = os) && void 0 !== Gs ? Gs : null === bs ? "none" : "own"
```

#### 3321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25688-L25689` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25117-L25118) · [Before (L25688-L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25688-L25689)

```diff
-       const eN = (0, VN.l)(VN.Q, cN, [nN]);
-       return null === eN ? NN : NN + ":" + eN[1] + ":" + eN[2]
+       const Gs = (0, cs.o)(cs.U, es, [ws]);
+       return null === Gs ? ss : ss + ":" + Gs[1] + ":" + Gs[2]
```

#### 3322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25698` → after: `L25127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25127) · [Before (L25698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25698)

```diff
-         HN = (0, VN.l)(VN.Q, nN, [NN]);
+         bs = (0, cs.o)(cs.U, ws, [ss]);
```

#### 3323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25700-L25702` → after: `L25129-L25131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25129-L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25129-L25131) · [Before (L25700-L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25700-L25702)

```diff
-         const FN = (0, VN.l)(VN.Q, eN, [HN[0]]),
-           fN = null === FN ? (0, VN.l)(VN.Q, BN, [HN[0]]) : null,
-           rN = null !== fN && null !== (0, VN.l)(VN.Q, jN, [fN[1]]) && 0 !== uN(fN[1], "wasm:") ? fN[1] : null;
+         const os = (0, cs.o)(cs.U, Gs, [bs[0]]),
+           Zs = null === os ? (0, cs.o)(cs.U, qs, [bs[0]]) : null,
+           Us = null !== Zs && null !== (0, cs.o)(cs.U, ks, [Zs[1]]) && 0 !== Es(Zs[1], "wasm:") ? Zs[1] : null;
```

#### 3324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25729` → after: `L25158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25158) · [Before (L25729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25729)

```diff
-         HN = (0, VN.l)(VN.Q, nN, [NN])
+         bs = (0, cs.o)(cs.U, ws, [ss])
```

#### 3325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25739` → after: `L25168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25168) · [Before (L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25739)

```diff
-       return (0, tN.i)(LN(yN(NN).reader, NN))
+       return (0, us.g)(xs(Hs(ss).reader, ss))
```

#### 3326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25750` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25179) · [Before (L25750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25750)

```diff
-       return (0, tN.n)(eN, nN)
+       return (0, us.i)(Gs, ws)
```

#### 3327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25762` → after: `L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25191) · [Before (L25762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25762)

```diff
-           if (1 === eN && null !== (0, VN.l)(VN.Q, pN, [KN])) {
+           if (1 === Gs && null !== (0, cs.o)(cs.U, ts, [Ks])) {
```

#### 3328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25772` → after: `L25201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25201) · [Before (L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25772)

```diff
-       return (0, tN.C)(LN(yN(nN).reader, nN))
+       return (0, us.t)(xs(Hs(ws).reader, ws))
```

#### 3329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25776` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25205) · [Before (L25776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25776)

```diff
-       return (0, tN.A)(kN(nN), yN(vN(NN)).frame)
+       return (0, us.s)(Ls(ws), Hs(Rs(ss)).frame)
```

#### 3330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25783` → after: `L25212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25212) · [Before (L25783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25783)

```diff
-       for (let ON = 0; ON <= eN; ON++) nN ^= ON === eN ? NN.length : (0, VN.l)(VN.bb, NN, [ON]), nN = nN + (nN << 1) + (nN << 4) + (nN << 7) + (nN << 8) + (nN << 24) >>> 0;
+       for (let ns = 0; ns <= Gs; ns++) ws ^= ns === Gs ? ss.length : (0, cs.o)(cs.bb, ss, [ns]), ws = ws + (ws << 1) + (ws << 4) + (ws << 7) + (ws << 8) + (ws << 24) >>> 0;
```

#### 3331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25789` → after: `L25218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25218) · [Before (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25789)

```diff
-   39745: (NN, nN, eN) => {
+   39607: (ss, ws, Gs) => {
```

#### 3332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25791` → after: `L25220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25220) · [Before (L25791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25791)

```diff
-       c: () => ON
+       d: () => ns
```

#### 3333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25829` → after: `L25258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25258) · [Before (L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25829)

```diff
-           if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
+           if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
```

#### 3334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25871` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25300) · [Before (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25871)

```diff
-   42540: (NN, nN, eN) => {
+   42300: (ss, ws, Gs) => {
```

#### 3335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25875-L25881` → after: `L25304-L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25304-L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25304-L25310) · [Before (L25875-L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25875-L25881)

```diff
-     var tN = eN(41252),
-       ON = eN(41448),
-       VN = eN(42114),
-       uN = eN(41705),
-       KN = eN(41416),
-       HN = eN(456);
-     const FN = eN.n(HN)().gd(0, -1, 0),
+     var us = Gs(41090),
+       ns = Gs(41250),
+       cs = Gs(41899),
+       Es = Gs(41506),
+       Ks = Gs(41229),
+       bs = Gs(431);
+     const os = Gs.n(bs)().sq(0, -1, 0),
```

#### 3336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25885-L25886` → after: `L25314-L25315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25314-L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25314-L25315) · [Before (L25885-L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25885-L25886)

```diff
-         JON: [0, 0, 0],
-         iON: [0, 0, 0]
+         Rns: [0, 0, 0],
+         Wns: [0, 0, 0]
```

#### 3337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25890-L25891` → after: `L25319-L25320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25319-L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25319-L25320) · [Before (L25890-L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25890-L25891)

```diff
-       const tN = NN.ONN(eN, FN, nN, null, fN);
-       return tN ? tN.position[1] - NN.KL[1] - .01 * tN.normal[1] : null
+       const us = ss.Jss(Gs, os, ws, null, Zs);
+       return us ? us.position[1] - ss.KU[1] - .01 * us.normal[1] : null
```

#### 3338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25897` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25326) · [Before (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25897)

```diff
-           const ON = NN.KL;
+           const ns = ss.KU;
```

#### 3339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25905` → after: `L25334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25334) · [Before (L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25905)

```diff
-                   const tN = NN.Jr.QL(NN.ar.GNN(nN._groundColumnX, eN, nN._groundColumnZ));
+                   const us = ss.Co.LU(ss.Xo.Hss(ws._groundColumnX, Gs, ws._groundColumnZ));
```

#### 3340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25920` → after: `L25349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25349) · [Before (L25920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25920)

```diff
-       const HN = NN.KL,
+       const bs = ss.KU,
```

#### 3341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25923` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25352) · [Before (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25923)

```diff
-       return eN._groundColumnX = FN, eN._groundColumnZ = fN, eN._groundOffsetY = HN[1], eN._groundTopChunk = NN.ar.ydN(FN, Math.floor(tN[1]) + HN[1], fN), eN._groundTopVersion = null !== (ON = null === (VN = eN._groundTopChunk) || void 0 === VN ? void 0 : VN.Bj) && void 0 !== ON  … [truncated]
+       return Gs._groundColumnX = os, Gs._groundColumnZ = Zs, Gs._groundOffsetY = bs[1], Gs._groundTopChunk = ss.Xo.OUs(os, Math.floor(us[1]) + bs[1], Zs), Gs._groundTopVersion = null !== (ns = null === (cs = Gs._groundTopChunk) || void 0 === cs ? void 0 : cs.Px) && void 0 !== ns  … [truncated]
```

#### 3342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25937` → after: `L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25366) · [Before (L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25937)

```diff
-       return null !== NN && !NN.pC && NN.Bj === nN
+       return null !== ss && !ss.IH && ss.Px === ws
```

#### 3343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25947` → after: `L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25376) · [Before (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25947)

```diff
-       const ON = NN.pG.PNN(tN.Z2);
+       const ns = ss.JF.Gws(us.lX);
```

#### 3344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25950` → after: `L25379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25379) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25950)

```diff
-         const eN = NN.pG.QtN(nN.Z2);
+         const Gs = ss.JF.cns(ws.lX);
```

#### 3345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25953` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25382) · [Before (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25953)

```diff
-       if (null !== uN) VN = uN.Md.base[1], BN(tN);
+       if (null !== Es) cs = Es.SZ.base[1], qs(us);
```

#### 3346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25955` → after: `L25384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25384) · [Before (L25955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25955)

```diff
-         const uN = dN(NN, eN, tN, ON.LnN);
+         const Es = Ps(ss, Gs, us, ns.Cws);
```

#### 3347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25961` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25390) · [Before (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25961)

```diff
-       const HN = .7 * tN.size * (1 - (ON.JON[1] - VN) / eN);
+       const bs = .7 * us.size * (1 - (ns.Rns[1] - cs) / Gs);
```

#### 3348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25967-L25968` → after: `L25396-L25397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25396-L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25396-L25397) · [Before (L25967-L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25967-L25968)

```diff
-       const VN = null !== (tN = null === (ON = nN.enabledCombinator) || void 0 === ON ? void 0 : ON.setBooleanType("placeToPutShadowExists", eN)) && void 0 !== tN ? tN : eN;
-       nN._enabled !== VN && (nN._enabled = VN, NN.bJ(nN._thinObjectId, VN))
+       const cs = null !== (us = null === (ns = ws.enabledCombinator) || void 0 === ns ? void 0 : ns.setBooleanType("placeToPutShadowExists", Gs)) && void 0 !== us ? us : Gs;
+       ws._enabled !== cs && (ws._enabled = cs, ss.Rm(ws._thinObjectId, cs))
```

#### 3349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25975` → after: `L25404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25404) · [Before (L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25975)

```diff
-       const eN = (0, VN.q)(NN.Ir, "Qr", (0, uN.d)({
+       const Gs = (0, cs.u)(ss.Vo, "ao", (0, Es.f)({
```

#### 3350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25981-L25982` → after: `L25410-L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25410-L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25410-L25411) · [Before (L25981-L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25981-L25982)

```diff
-         const nN = (0, KN.s)("shadow_component_mat", NN.Ir.VT);
-         (0, KN.wb)(nN, {
+         const ws = (0, Ks.p)("shadow_component_mat", ss.Vo.Zq);
+         (0, Ks.rb)(ws, {
```

#### 3351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25990` → after: `L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25419) · [Before (L25990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25990)

```diff
-         }), eN.material = nN.mirror, (0, ON.p)(eN.material)
+         }), Gs.material = ws.mirror, (0, ns.l)(Gs.material)
```

#### 3352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25992-L25993` → after: `L25421-L25422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25421-L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25421-L25422) · [Before (L25992-L25993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25992-L25993)

```diff
-       const HN = NN.Ir.Fq;
-       return HN.newObjectType("Qr", eN, {
+       const bs = ss.Vo.lN;
+       return bs.newObjectType("ao", Gs, {
```

#### 3353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25999-L26000` → after: `L25428-L25429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25428-L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25428-L25429) · [Before (L25999-L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L25999-L26000)

```diff
-       }), eN.rotationQuaternion.set(0, 0, 0, 1), NN.Ir.mq(eN, !0), eN.bq(), {
-         name: "Qr",
+       }), Gs.rotationQuaternion.set(0, 0, 0, 1), ss.Vo.dN(Gs, !0), Gs.hN(), {
+         name: "ao",
```

#### 3354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26024-L26025` → after: `L25453-L25454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25453-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25453-L25454) · [Before (L26024-L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26024-L26025)

```diff
-         sG: function(NN, nN) {
-           nN._thinObjectId = HN.instantiate("Qr"), HN.setEntityId(nN._thinObjectId, NN), HN.setPickable(nN._thinObjectId, !1)
+         uF: function(ss, ws) {
+           ws._thinObjectId = bs.instantiate("ao"), bs.setEntityId(ws._thinObjectId, ss), bs.setPickable(ws._thinObjectId, !1)
```

#### 3355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26027` → after: `L25456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25456) · [Before (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26027)

```diff
-         FQ: function(NN, nN) {
+         uL: function(ss, ws) {
```

#### 3356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26032` → after: `L25461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25461) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26032)

```diff
-           const uN = null === (ON = null === (VN = NN.cB) || void 0 === VN ? void 0 : VN.showsCircleShadows()) || void 0 === ON || ON;
+           const Es = null === (ns = null === (cs = ss.zP) || void 0 === cs ? void 0 : cs.showsCircleShadows()) || void 0 === ns || ns;
```

#### 3357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26040-L26041` → after: `L25469-L25470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25469-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25469-L25470) · [Before (L26040-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26040-L26041)

```diff
-             const ON = NN.pG.SON(eN.Z2);
-             eN.Z2 === NN.cW || ON && (null !== (KN = null === (FN = ON.nuN) || void 0 === FN ? void 0 : FN.euN) && void 0 !== KN ? KN : null === (fN = ON.mesh) || void 0 === fN ? void 0 : fN.isEnabled()) ? XN(NN, HN, nN, eN) : RN(HN, eN)
+             const ns = ss.JF.Jcs(Gs.lX);
+             Gs.lX === ss.FY || ns && (null !== (Ks = null === (os = ns.yEs) || void 0 === os ? void 0 : os.FEs) && void 0 !== Ks ? Ks : null === (Zs = ns.mesh) || void 0 === Zs ? void 0 : Zs.isEnabled()) ? Cs(ss, bs, ws, Gs) : ls(bs, Gs)
```

#### 3358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26044` → after: `L25473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25473) · [Before (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26044)

```diff
-         vG: function(nN, eN) {
+         jF: function(ws, Gs) {
```

#### 3359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26048` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25477) · [Before (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26048)

```diff
-             const ON = NN.pG.PNN(nN.Z2).LnN;
+             const ns = ss.JF.Gws(ws.lX).Cws;
```

#### 3360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26055` → after: `L25484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25484) · [Before (L26055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26055)

```diff
-   41688: (NN, nN, eN) => {
+   41487: (ss, ws, Gs) => {
```

#### 3361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26057-L26058` → after: `L25486-L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25486-L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25486-L25487) · [Before (L26057-L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26057-L26058)

```diff
-       e: () => ON,
-       f: () => KN
+       b: () => ns,
+       e: () => Ks
```

#### 3362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26060` → after: `L25489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25489) · [Before (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26060)

```diff
-     var tN = eN(41252);
+     var us = Gs(41090);
```

#### 3363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26119` → after: `L25548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25548) · [Before (L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26119)

```diff
-         return ON.matInverseToRef(NN, nN) ? nN : null
+         return ns.matInverseToRef(ss, ws) ? ws : null
```

#### 3364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26156` → after: `L25585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25585) · [Before (L26156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26156)

```diff
-       return tN.Quaternion.RotationYawPitchRollToRef(NN.rotation.y, NN.rotation.x, NN.rotation.z, VN), tN.Matrix.ComposeToRef(NN.pr, VN, NN.position, uN), uN.m
+       return us.Quaternion.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, ss.rotation.z, cs), us.Matrix.ComposeToRef(ss.Ro, cs, ss.position, Es), Es.m
```

#### 3365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26159` → after: `L25588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25588) · [Before (L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26159)

```diff
-   41493: (NN, nN, eN) => {
+   41284: (ss, ws, Gs) => {
```

#### 3366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26175` → after: `L25604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25604) · [Before (L26175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26175)

```diff
-       if ((null === eN || void 0 === eN ? void 0 : eN.frameId) === nN) return eN.kr;
+       if ((null === Gs || void 0 === Gs ? void 0 : Gs.frameId) === ws) return Gs.vo;
```

#### 3367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26179` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25608) · [Before (L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26179)

```diff
-         kr: tN
+         vo: us
```

#### 3368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26183` → after: `L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25612) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26183)

```diff
-   41666: (NN, nN, eN) => {
+   41463: (ss, ws, Gs) => {
```

#### 3369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26186` → after: `L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25615) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26186)

```diff
-         Ir: nN
+         Vo: ws
```

#### 3370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26188` → after: `L25617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25617) · [Before (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26188)

```diff
-       return !!nN.Rj || nN.wj()
+       return !!ws.Mx || ws.yx()
```

#### 3371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26191-L26192` → after: `L25620-L25621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25620-L25621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25620-L25621) · [Before (L26191-L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26191-L26192)

```diff
-       e: () => tN,
-       f: () => KN,
+       b: () => us,
+       d: () => Ks,
```

#### 3372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26194` → after: `L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25623) · [Before (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26194)

```diff
-       k: () => FN,
+       h: () => os,
```

#### 3373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26201-L26204` → after: `L25630-L25633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25630-L25633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25630-L25633) · [Before (L26201-L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26201-L26204)

```diff
-         eeN: nN,
-         teN: eN
-       } = NN, tN = NN.neN;
-       if (NN.Cj || !nN || !eN || !(tN >= 0) || tN !== Math.floor(tN)) return !1;
+         PGs: ws,
+         xGs: Gs
+       } = ss, us = ss.UGs;
+       if (ss.Tx || !ws || !Gs || !(us >= 0) || us !== Math.floor(us)) return !1;
```

#### 3374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26231` → after: `L25660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25660) · [Before (L26231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26231)

```diff
-       const HN = NN.cT;
+       const bs = ss.Wq;
```

#### 3375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26247` → after: `L25676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25676) · [Before (L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26247)

```diff
-       return nN.qnN ? function(NN) {
+       return ws.KGs ? function(ss) {
```

#### 3376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26249` → after: `L25678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25678) · [Before (L26249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26249)

```diff
-       }(eN) : tN(NN) && nN.neN >= 0 && !VN(nN) ? uN(eN) : eN
+       }(Gs) : us(ss) && ws.UGs >= 0 && !cs(ws) ? Es(Gs) : Gs
```

#### 3377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26253` → after: `L25682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25682) · [Before (L26253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26253)

```diff
-       return !nN.qnN && tN(NN) && VN(nN)
+       return !ws.KGs && us(ss) && cs(ws)
```

#### 3378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26257-L26259` → after: `L25686-L25688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25686-L25688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25686-L25688) · [Before (L26257-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26257-L26259)

```diff
-       const tN = NN.Qd.Jr.yj(nN),
-         ON = NN._texURLtoTerrainID[uN(tN.WnN[0])],
-         VN = HN(NN.Qd, tN) ? void 0 === ON ? null : NN.ej(ON) : eN;
+       const us = ss.YZ.Co.Hx(ws),
+         ns = ss._texURLtoTerrainID[Es(us.EGs[0])],
+         cs = bs(ss.YZ, us) ? void 0 === ns ? null : ss.sx(ns) : Gs;
```

#### 3379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26263` → after: `L25692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25692) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26263)

```diff
-   42054: (NN, nN, eN) => {
+   41832: (ss, ws, Gs) => {
```

#### 3380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26268` → after: `L25697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25697) · [Before (L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26268)

```diff
-       l: () => fN
+       m: () => Zs
```

#### 3381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26270-L26274` → after: `L25699-L25703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25699-L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25699-L25703) · [Before (L26270-L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26270-L26274)

```diff
-     var tN = eN(41252),
-       ON = eN(42034),
-       VN = eN(41416),
-       uN = eN(41493);
-     const KN = new tN.AB(0, uN.d, 0),
+     var us = Gs(41090),
+       ns = Gs(41822),
+       cs = Gs(41229),
+       Es = Gs(41284);
+     const Ks = new us.AP(0, Es.c, 0),
```

#### 3382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26297` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25726) · [Before (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26297)

```diff
-       } = ON.g, VN = [eN.call(NN, "vertex", nN), eN.call(NN, "fragment", nN), tN.call(NN, nN), (0, ON.b)(NN).width];
+       } = ns.j, cs = [Gs.call(ss, "vertex", ws), Gs.call(ss, "fragment", ws), us.call(ss, ws), (0, ns.e)(ss).width];
```

#### 3383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26317` → after: `L25746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25746) · [Before (L26317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26317)

```diff
-       ON && (NN.unfreeze(), (0, VN.ob)(NN, !1)), (0, VN.R)(NN), ON && requestAnimationFrame((() => {
+       ns && (ss.unfreeze(), (0, cs.ib)(ss, !1)), (0, cs.M)(ss), ns && requestAnimationFrame((() => {
```

#### 3384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26319` → after: `L25748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25748) · [Before (L26319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26319)

```diff
-           NN.freeze(), (0, VN.ob)(NN, !0)
+           ss.freeze(), (0, cs.ib)(ss, !0)
```

#### 3385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26324` → after: `L25753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25753) · [Before (L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26324)

```diff
-   41679: (NN, nN, eN) => {
+   41478: (ss, ws, Gs) => {
```

#### 3386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26326-L26327` → after: `L25755-L25756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25755-L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25755-L25756) · [Before (L26326-L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26326-L26327)

```diff
-       c: () => ON,
-       g: () => VN
+       b: () => ns,
+       c: () => cs
```

#### 3387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26340` → after: `L25769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25769) · [Before (L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26340)

```diff
-   41356: (NN, nN, eN) => {
+   41183: (ss, ws, Gs) => {
```

#### 3388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26342-L26343` → after: `L25771-L25772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25771-L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25771-L25772) · [Before (L26342-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26342-L26343)

```diff
-       e: () => tN,
-       f: () => ON
+       b: () => us,
+       c: () => ns
```

#### 3389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26371` → after: `L25800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25800) · [Before (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26371)

```diff
-   41644: (NN, nN, eN) => {
+   41435: (ss, ws, Gs) => {
```

#### 3390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26374-L26375` → after: `L25803-L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25803-L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25803-L25804) · [Before (L26374-L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26374-L26375)

```diff
-       g: () => KN,
-       j: () => uN
+       f: () => Ks,
+       h: () => Es
```

#### 3391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26377-L26378` → after: `L25806-L25807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25806-L25807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25806-L25807) · [Before (L26377-L26378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26377-L26378)

```diff
-     var tN = eN(41642),
-       ON = eN(41646);
+     var us = Gs(41431),
+       ns = Gs(41437);
```

#### 3392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26383-L26384` → after: `L25812-L25813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25812-L25813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25812-L25813) · [Before (L26383-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26383-L26384)

```diff
-       eN._noaFaceGroups = null !== nN && void 0 !== nN ? nN : null, eN._noaFaceEpoch = -1, eN._noaFaceMask = -1, eN._noaFaceCount = -1, eN._noaFaceMaterial = null;
-       const tN = NN.vy;
+       Gs._noaFaceGroups = null !== ws && void 0 !== ws ? ws : null, Gs._noaFaceEpoch = -1, Gs._noaFaceMask = -1, Gs._noaFaceCount = -1, Gs._noaFaceMaterial = null;
+       const us = ss.JI;
```

#### 3393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26404` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25833) · [Before (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26404)

```diff
-         KN > eN && nN & 1 << tN.e[uN] && (ON < 0 && (ON = eN), VN = KN)
+         Ks > Gs && ws & 1 << us.d[Es] && (ns < 0 && (ns = Gs), cs = Ks)
```

#### 3394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26410` → after: `L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25839) · [Before (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26410)

```diff
-         this.Gr = NN, this.engine = nN, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+         this.zo = ss, this.engine = ws, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 3395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26420` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25849) · [Before (L26420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26420)

```diff
-           fN = uN ? (0, ON.d)(eN, FN.getRenderWidth(), FN.getRenderHeight()) : 0;
+           Zs = Es ? (0, ns.b)(Gs, os.getRenderWidth(), os.getRenderHeight()) : 0;
```

#### 3396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26425` → after: `L25854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25854) · [Before (L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26425)

```diff
-         } = this, LN = this.Gr / 2, BN = LN * Math.sqrt(3), jN = NN.data, TN = NN.length;
+         } = this, xs = this.zo / 2, qs = xs * Math.sqrt(3), ks = ss.data, Qs = ss.length;
```

#### 3397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26432` → after: `L25861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25861) · [Before (L26432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26432)

```diff
-             const eN = NN.vy,
+             const Gs = ss.JI,
```

#### 3398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26435` → after: `L25864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25864) · [Before (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26435)

```diff
-             if (uN && VN && (0, tN.t)(NN.material)) {
+             if (Es && cs && (0, us.u)(ss.material)) {
```

#### 3399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26444` → after: `L25873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25873) · [Before (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26444)

```diff
-               FN = (0, ON.k)(nN, tN, VN, uN, (0, ON.e)(jN, fN))
+               os = (0, ns.i)(ws, us, cs, Es, (0, ns.e)(ks, Zs))
```

#### 3400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26449` → after: `L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25878) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26449)

```diff
-                 ON = nN[tN.h]; - 1 !== FN && (ON = HN(nN, FN, dN), eN = dN[0]), NN._noaFaceCount = ON, VN.indexStart = 6 * eN, VN.indexCount = 6 * ON, VN.setBoundingInfo(NN.L_())
+                 ns = ws[us.h]; - 1 !== os && (ns = bs(ws, os, Ps), Gs = Ps[0]), ss._noaFaceCount = ns, cs.indexStart = 6 * Gs, cs.indexCount = 6 * ns, cs.setBoundingInfo(ss.P_())
```

#### 3401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26458` → after: `L25887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25887) · [Before (L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26458)

```diff
-   42628: (NN, nN, eN) => {
+   42380: (ss, ws, Gs) => {
```

#### 3402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26460-L26461` → after: `L25889-L25891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25889-L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25889-L25891) · [Before (L26460-L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26460-L26461)

```diff
-       B: () => uN,
-       E: () => ON,
+       A: () => Es,
+       C: () => ns,
+       G: () => os,
```

#### 3403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26465` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25894) · [Before (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26465)

```diff
-       N: () => DN,
+       P: () => Ss,
```

#### 3404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26468-L26474` → after: `L25898-L25903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25898-L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25898-L25903) · [Before (L26468-L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26468-L26474)

```diff
-       W: () => dN,
-       Z: () => TN,
-       bb: () => BN,
-       cb: () => jN,
-       e: () => JN,
-       fb: () => vN,
-       g: () => pN,
+       V: () => Qs,
+       Y: () => qs,
+       ab: () => ks,
+       b: () => rs,
+       d: () => ts,
+       db: () => Rs,
```

#### 3405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26476` → after: `L25905-L25906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25905-L25906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25905-L25906) · [Before (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26476)

```diff
-       ib: () => xN,
+       hb: () => as,
+       jb: () => Ys,
```

#### 3406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26478` → after: `L25908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25908) · [Before (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26478)

```diff
-       mb: () => lN,
+       nb: () => Vs,
```

#### 3407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26483-L26487` → after: `L25914-L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25914-L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25914-L25916) · [Before (L26483-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26483-L26487)

```diff
-       s: () => rN,
-       sb: () => IN,
-       tb: () => kN,
-       v: () => KN,
-       y: () => VN
+       t: () => Us,
+       u: () => Ks,
+       x: () => cs
```

#### 3408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26489` → after: `L25918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25918) · [Before (L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26489)

```diff
-     var tN = eN(5360);
+     var us = Gs(5227);
```

#### 3409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26511` → after: `L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25940) · [Before (L26511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26511)

```diff
-       return NN.kB.get((nN / 9 | 0) - 1, (nN / 3 | 0) % 3 - 1, nN % 3 - 1)
+       return ss.tP.get((ws / 9 | 0) - 1, (ws / 3 | 0) % 3 - 1, ws % 3 - 1)
```

#### 3410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26569` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L25998) · [Before (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26569)

```diff
-         if (tN = NN.size, tN >= eN) throw new Error(`More than ${eN} distinct registry values`);
+         if (us = ss.size, us >= Gs) throw new Error(`More than ${Gs} distinct registry values`);
```

#### 3411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26576` → after: `L26005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26005) · [Before (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26576)

```diff
-       return `${typeof NN}:${String(NN)}`
+       return `${typeof ss}:${String(ss)}`
```

#### 3412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26581` → after: `L26010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26010) · [Before (L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26581)

```diff
-         return Math.max(NN.xL.length, NN.Yj.length, NN.bD.length, NN.pD.length, NN.bj.length, NN.Gj.length, NN.sj.length)
+         return Math.max(ss.vU.length, ss.Cx.length, ss.fT.length, ss.kS.length, ss.zx.length, ss.Ox.length, ss.Ix.length)
```

#### 3413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26588-L26591` → after: `L26017-L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26017-L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26017-L26020) · [Before (L26588-L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26588-L26591)

```diff
-         const eN = NN.Yj[BN],
-           jN = NN.pD[BN],
-           TN = `${LN=NN.bj[BN],LN?`[${Array.from(LN).join()}]`:"none"}|${QN(NN.Gj[BN])}|${QN(NN.sj[BN])}`;
-         dN[BN] = UN(tN, NN.xL[BN], 16) | UN(ON, eN, 16) << 4 | (eN ? uN : 0) | (NN.bD[BN] ? KN : 0) | (jN ? HN : 0) | (jN && (jN.mD || jN.lD) ? FN : 0) | (null !== nN && void 0 !== nN && nN(BN) ? fN : 0) | UN(VN, TN, 65536) << rN >>> 0
+         const Gs = ss.Cx[qs],
+           ks = ss.kS[qs],
+           Qs = `${xs=ss.zx[qs],xs?`[${Array.from(xs).join()}]`:"none"}|${vs(ss.Ox[qs])}|${vs(ss.Ix[qs])}`;
+         Ps[qs] = ps(us, ss.vU[qs], 16) | ps(ns, Gs, 16) << 4 | (Gs ? Es : 0) | (ss.fT[qs] ? Ks : 0) | (ks ? bs : 0) | (ks && (ks.jR || ks.fS) ? os : 0) | (null !== ws && void 0 !== ws && ws(qs) ? Zs : 0) | ps(cs, Qs, 65536) << Us >>> 0
```

#### 3414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26597` → after: `L26026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26026) · [Before (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26597)

```diff
-     function xN(NN, nN, eN) {
+     function as(ss, ws, Gs) {
```

#### 3415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26605` → after: `L26034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26034) · [Before (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26605)

```diff
-       } = nN, fN = null === (ON = NN.Qd.Ir) || void 0 === ON ? void 0 : ON.NT, rN = [];
+       } = ws, Zs = null === (ns = ss.YZ.Vo) || void 0 === ns ? void 0 : ns.Jq, Us = [];
```

#### 3416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26609` → after: `L26038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26038) · [Before (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26609)

```diff
-           ON = null !== (DN = NN.vj.Ij(uN[nN], uN[nN + 1], uN[nN + 2])) && void 0 !== DN ? DN : null;
+           ns = null !== (Ss = ss.Rx.Wx(Es[ws], Es[ws + 1], Es[ws + 2])) && void 0 !== Ss ? Ss : null;
```

#### 3417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26614` → after: `L26043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26043) · [Before (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26614)

```diff
-         ON.nT = !1, ON.Bj += uN[nN + bN];
+         ns.Kq = !1, ns.Px += Es[ws + zs];
```

#### 3418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26616-L26617` → after: `L26045-L26046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26045-L26046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26045-L26046) · [Before (L26616-L26617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26616-L26617)

```diff
-         VN & dN && (ON.oB = !1), VN & LN && (ON.pB = !1), VN & BN && (ON.rM = !0), VN & jN && (ON.Dj = !0, ON.kj = !0);
-         for (let NN = 0; NN < 3; NN++) ON.Mj[NN] += uN[nN + sN + NN];
+         cs & Ps && (ns.OP = !1), cs & xs && (ns.HP = !1), cs & qs && (ns.WH = !0), cs & ks && (ns.Sx = !0, ns.Lx = !0);
+         for (let ss = 0; ss < 3; ss++) ns.hx[ss] += Es[ws + Is + ss];
```

#### 3419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26623` → after: `L26052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26052) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26623)

```diff
-           nN && (FN >>> eN & 1 && (nN.nT = !1), HN >>> eN & 1 && (nN.Dj = !0, nN.kj = !0, nN.jj = !0))
+           ws && (os >>> Gs & 1 && (ws.Kq = !1), bs >>> Gs & 1 && (ws.Sx = !0, ws.Lx = !0, ws.qx = !0))
```

#### 3420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26627-L26629` → after: `L26056-L26058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26056-L26058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26056-L26058) · [Before (L26627-L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26627-L26629)

```diff
-           YN = ON.HB;
-         for (let NN = RN, eN = 0; 0 !== NN; NN >>>= 1, eN++) 0 === (1 & NN) || 0 === (XN >>> eN & 1) && YN[eN] === KN[2 * nN + MN + eN] || (YN[eN] = tN.g);
-         VN & TN && (fN ? (ON.Dj = !0, ON.jj = !0) : ON.Pj = !1), ON.Dj && (ON.jj = !0)
+           ms = ns.JP;
+         for (let ss = ls, Gs = 0; 0 !== ss; ss >>>= 1, Gs++) 0 === (1 & ss) || 0 === (Cs >>> Gs & 1) && ms[Gs] === Ks[2 * ws + hs + Gs] || (ms[Gs] = us.d);
+         cs & Qs && (Zs ? (ns.Sx = !0, ns.qx = !0) : ns.ix = !1), ns.Sx && (ns.qx = !0)
```

#### 3421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26631` → after: `L26060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26060) · [Before (L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26631)

```diff
-       const pN = NN.Qd.Wj;
+       const ts = ss.YZ.uq;
```

#### 3422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26640-L26641` → after: `L26069-L26070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26069-L26070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26069-L26070) · [Before (L26640-L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26640-L26641)

```diff
-           case hN:
-             pN.zD(NN, HN[tN + 1] >>> 16, eN, ON, VN);
+           case Ms:
+             ts.lR(ss, bs[us + 1] >>> 16, Gs, ns, cs);
```

#### 3423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26643-L26644` → after: `L26072-L26073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26072-L26073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26072-L26073) · [Before (L26643-L26644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26643-L26644)

```diff
-           case RN:
-             NN.YM.add(eN, ON, VN);
+           case ls:
+             ss.iH.add(Gs, ns, cs);
```

#### 3424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26646-L26647` → after: `L26075-L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26075-L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26075-L26076) · [Before (L26646-L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26646-L26647)

```diff
-           case XN:
-             NN.YM.remove(eN, ON, VN)
+           case Cs:
+             ss.iH.remove(Gs, ns, cs)
```

#### 3425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26654-L26655` → after: `L26083-L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26083-L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26083-L26084) · [Before (L26654-L26655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26654-L26655)

```diff
-           ON = eN === JN ? nN : iN(nN, eN);
-         ON && NN.pj(ON, !0)
+           ns = Gs === rs ? ws : Ds(ws, Gs);
+         ns && ss.tx(ns, !0)
```

#### 3426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26659` → after: `L26088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26088) · [Before (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26659)

```diff
-   41585: (NN, nN, eN) => {
+   41380: (ss, ws, Gs) => {
```

#### 3427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26662` → after: `L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26091) · [Before (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26662)

```diff
-       f: () => ON
+       g: () => ns
```

#### 3428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26667` → after: `L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26096) · [Before (L26667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26667)

```diff
-       return 6 === (null === NN || void 0 === NN ? void 0 : NN.length) ? NN : tN
+       return 6 === (null === ss || void 0 === ss ? void 0 : ss.length) ? ss : us
```

#### 3429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26682` → after: `L26111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26111) · [Before (L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26682)

```diff
-   41455: (NN, nN, eN) => {
+   41254: (ss, ws, Gs) => {
```

#### 3430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26684-L26685` → after: `L26113-L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26113-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26113-L26114) · [Before (L26684-L26685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26684-L26685)

```diff
-       b: () => KN,
-       f: () => FN
+       d: () => Ks,
+       g: () => os
```

#### 3431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26713` → after: `L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26142) · [Before (L26713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26713)

```diff
-   41654: (NN, nN, eN) => {
+   41445: (ss, ws, Gs) => {
```

#### 3432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26716` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26145) · [Before (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26716)

```diff
-       g: () => VN
+       d: () => cs
```

#### 3433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26718-L26719` → after: `L26147-L26148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26147-L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26147-L26148) · [Before (L26718-L26719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26718-L26719)

```diff
-     var tN = eN(5390),
-       ON = eN(41651);
+     var us = Gs(5245),
+       ns = Gs(41439);
```

#### 3434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26725` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26154) · [Before (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26725)

```diff
-         this.occluders = NN, this.opaque = nN, this.airStamp = eN, this.air = tN, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
+         this.occluders = ss, this.opaque = ws, this.airStamp = Gs, this.air = us, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
```

#### 3435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26731` → after: `L26160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26160) · [Before (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26731)

```diff
-         const HN = (0, tN.f)(NN, nN, eN),
+         const bs = (0, us.g)(ss, ws, Gs),
```

#### 3436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26760` → after: `L26189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26189) · [Before (L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26760)

```diff
-         this.records.delete((0, tN.f)(NN, nN, eN)) && this.recordChanged(NN, nN, eN)
+         this.records.delete((0, us.g)(ss, ws, Gs)) && this.recordChanged(ss, ws, Gs)
```

#### 3437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26796` → after: `L26225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26225) · [Before (L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26796)

```diff
-               if (this.opaque[VN.GNN(KN, NN, nN)]) return !1;
+               if (this.opaque[cs.Hss(Ks, ss, ws)]) return !1;
```

#### 3438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26896` → after: `L26325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26325) · [Before (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26896)

```diff
-                 this.ringRecords[bN] = this.records.get((0, tN.f)(NN - 1 + ON, nN - 1 + VN, eN - 1 + uN)), this.ringAir[3 * bN] = this.ringAir[3 * bN + 1] = this.ringAir[3 * bN + 2] = NaN, this.ringChunks[bN] = this.air ? this.air.chunkAt(NN - 1 + ON, nN - 1 + VN, eN - 1 + uN) :  … [truncated]
+                 this.ringRecords[zs] = this.records.get((0, us.g)(ss - 1 + ns, ws - 1 + cs, Gs - 1 + Es)), this.ringAir[3 * zs] = this.ringAir[3 * zs + 1] = this.ringAir[3 * zs + 2] = NaN, this.ringChunks[zs] = this.air ? this.air.chunkAt(ss - 1 + ns, ws - 1 + cs, Gs - 1 + Es) :  … [truncated]
```

#### 3439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26916` → after: `L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26345) · [Before (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26916)

```diff
-           NN >= 0 && VN >= 0 && uN >= 0 && NN < HN && VN < FN && uN < fN && (this.ringRecords[(NN * FN + VN) * fN + uN] = this.records.get((0, tN.f)(rN[LN], rN[LN + 1], rN[LN + 2])), this.around(NN - 1, VN - 1, uN - 1))
+           ss >= 0 && cs >= 0 && Es >= 0 && ss < bs && cs < os && Es < Zs && (this.ringRecords[(ss * os + cs) * Zs + Es] = this.records.get((0, us.g)(Us[xs], Us[xs + 1], Us[xs + 2])), this.around(ss - 1, cs - 1, Es - 1))
```

#### 3440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26967` → after: `L26396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26396) · [Before (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26967)

```diff
-         return ON < nN && VN < eN && uN < tN ? (ON * eN + VN) * tN + uN : -1
+         return ns < ws && cs < Gs && Es < us ? (ns * Gs + cs) * us + Es : -1
```

#### 3441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26993` → after: `L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26422) · [Before (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26993)

```diff
-           XN = FN === rN ? ON.d : ON.d | hN;
+           Cs = os === Us ? ns.c : ns.c | Ms;
```

#### 3442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26997` → after: `L26426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26426) · [Before (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L26997)

```diff
-             for (let nN = 0; nN < BN; nN++, VN++) RN[VN] = LN ? LN[(0, ON.x)(fN, NN, nN)] : XN
+             for (let ws = 0; ws < qs; ws++, cs++) ls[cs] = xs ? xs[(0, ns.u)(Zs, ss, ws)] : Cs
```

#### 3443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27048-L27050` → after: `L26477-L26479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26477-L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26477-L26479) · [Before (L27048-L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27048-L27050)

```diff
-             TN = nN > 0 ? VN - 1 - HN : HN,
-             gN = eN > 0 ? uN - 1 - FN : FN,
-             JN = tN > 0 ? KN - 1 - fN : fN,
+             Qs = ws > 0 ? cs - 1 - bs : bs,
+             gs = Gs > 0 ? Es - 1 - os : os,
+             rs = us > 0 ? Ks - 1 - Zs : Zs,
```

#### 3444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27072` → after: `L26501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26501) · [Before (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27072)

```diff
-                 if (vN + nN + NN <= 1) eN = vN + nN + NN === 0 ? rN[VN] & hN ? XN : 63 : vN > 0 ? YN(bN[VN - GN], rN[VN - GN], oN, !0, dN) : nN > 0 ? YN(bN[VN - sN], rN[VN - sN], yN, !0, dN) : YN(bN[VN - cN], rN[VN - cN], CN, !0, dN);
+                 if (Rs + ws + ss <= 1) Gs = Rs + ws + ss === 0 ? Us[cs] & Ms ? Cs : 63 : Rs > 0 ? ms(zs[cs - Os], Us[cs - Os], Bs, !0, Ps) : ws > 0 ? ms(zs[cs - Is], Us[cs - Is], Hs, !0, Ps) : ms(zs[cs - es], Us[cs - es], Ts, !0, Ps);
```

#### 3445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27078` → after: `L26507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26507) · [Before (L27078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27078)

```diff
-                       eN = NN & RN || nN & hN ? XN : NN & dN[nN * ON.k + oN] ? MN : 0
+                       Gs = ss & ls || ws & Ms ? Cs : ss & Ps[ws * ns.i + Bs] ? hs : 0
```

#### 3446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27085` → after: `L26514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26514) · [Before (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27085)

```diff
-                       eN |= NN & RN || nN & hN ? XN : NN & dN[nN * ON.k + yN] ? DN : 0
+                       Gs |= ss & ls || ws & Ms ? Cs : ss & Ps[ws * ns.i + Hs] ? Ss : 0
```

#### 3447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27092` → after: `L26521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26521) · [Before (L27092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27092)

```diff
-                       eN |= NN & RN || nN & hN ? XN : NN & dN[nN * ON.k + CN] ? pN : 0
+                       Gs |= ss & ls || ws & Ms ? Cs : ss & Ps[ws * ns.i + Ts] ? ts : 0
```

#### 3448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27115-L27117` → after: `L26544-L26546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26544-L26546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26544-L26546) · [Before (L27115-L27117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27115-L27117)

```diff
-           TN = Math.min(VN, LN > 0 ? KN - 1 - fN : fN),
-           hN = BN > 0 ? HN - 1 - rN : rN,
-           RN = jN > 0 ? FN - 1 - dN : dN,
+           Qs = Math.min(cs, xs > 0 ? Ks - 1 - Zs : Zs),
+           Ms = qs > 0 ? bs - 1 - Us : Us,
+           ls = ks > 0 ? os - 1 - Ps : Ps,
```

#### 3449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27119` → after: `L26548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26548) · [Before (L27119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27119)

```diff
-         return XN[0] = Math.floor((LN > 0 ? fN + nN : fN - TN) / uN), XN[1] = Math.floor((LN > 0 ? fN + TN : fN - nN) / uN), XN[2] = Math.floor((BN > 0 ? rN + eN : rN - hN) / uN), XN[3] = Math.floor((BN > 0 ? rN + hN : rN - eN) / uN), XN[4] = Math.floor((jN > 0 ? dN + tN : dN - R … [truncated]
+         return Cs[0] = Math.floor((xs > 0 ? Zs + ws : Zs - Qs) / Es), Cs[1] = Math.floor((xs > 0 ? Zs + Qs : Zs - ws) / Es), Cs[2] = Math.floor((qs > 0 ? Us + Gs : Us - Ms) / Es), Cs[3] = Math.floor((qs > 0 ? Us + Ms : Us - Gs) / Es), Cs[4] = Math.floor((ks > 0 ? Ps + us : Ps - l … [truncated]
```

#### 3450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27149-L27151` → after: `L26578-L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26578-L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26578-L26580) · [Before (L27149-L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27149-L27151)

```diff
-                         const uN = 1 & nN ? BN - tN : tN - BN,
-                           KN = 2 & nN ? jN - ON : ON - jN,
-                           HN = 4 & nN ? TN - VN : VN - TN;
+                         const Es = 1 & ws ? qs - us : us - qs,
+                           Ks = 2 & ws ? ks - ns : ns - ks,
+                           bs = 4 & ws ? Qs - cs : cs - Qs;
```

#### 3451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27192` → after: `L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26621) · [Before (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27192)

```diff
-         return 0 === NN ? (this.size[1] + 2) * nN : 1 === NN ? nN : 1
+         return 0 === ss ? (this.size[1] + 2) * ws : 1 === ss ? ws : 1
```

#### 3452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27204` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26633) · [Before (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27204)

```diff
-       return (eN > 0 ? tN - nN : nN - NN) < 0 ? -1 : Math.max(0, eN > 0 ? NN - nN : nN - tN)
+       return (Gs > 0 ? us - ws : ws - ss) < 0 ? -1 : Math.max(0, Gs > 0 ? ss - ws : ws - us)
```

#### 3453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27220` → after: `L26649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26649) · [Before (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27220)

```diff
-       return 0 === NN ? 0 : NN & RN || nN & hN ? XN : tN || NN & VN[nN * ON.k + eN] ? 1 << (1 ^ eN) : 0
+       return 0 === ss ? 0 : ss & ls || ws & Ms ? Cs : us || ss & cs[ws * ns.i + Gs] ? 1 << (1 ^ Gs) : 0
```

#### 3454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27226` → after: `L26655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26655) · [Before (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27226)

```diff
-       if (0 === JN.length && (gN = new Uint8Array((ON.d + 1) * ON.k), JN = new Uint8Array(ON.d + 1)), !JN[NN]) {
+       if (0 === rs.length && (gs = new Uint8Array((ns.c + 1) * ns.i), rs = new Uint8Array(ns.c + 1)), !rs[ss]) {
```

#### 3455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27228` → after: `L26657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26657) · [Before (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27228)

```diff
-         for (let nN = 0; nN < ON.k; nN++) gN[NN * ON.k + nN] = (0, ON.A)(NN, nN)
+         for (let ws = 0; ws < ns.i; ws++) gs[ss * ns.i + ws] = (0, ns.x)(ss, ws)
```

#### 3456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27232` → after: `L26661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26661) · [Before (L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27232)

```diff
-   41651: (NN, nN, eN) => {
+   41439: (ss, ws, Gs) => {
```

#### 3457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27234-L27235` → after: `L26663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26663) · [Before (L27234-L27235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27234-L27235)

```diff
-       A: () => fN,
-       d: () => ON,
+       c: () => ns,
```

#### 3458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27237` → after: `L26665-L26666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26665-L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26665-L26666) · [Before (L27237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27237)

```diff
-       k: () => tN,
+       i: () => us,
+       l: () => Ps,
```

#### 3459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27315` → after: `L26744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26744) · [Before (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27315)

```diff
-           const ON = null === VN ? LN : VN[tN];
+           const ns = null === cs ? xs : cs[us];
```

#### 3460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27337` → after: `L26766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26766) · [Before (L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27337)

```diff
-       return nN ? HN.fill(ON) : jN(NN, eN, tN, VN, HN, uN) ? HN : null
+       return ws ? bs.fill(ns) : ks(ss, Gs, us, cs, bs, Es) ? bs : null
```

#### 3461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27431` → after: `L26860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26860) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27431)

```diff
-   42620: (NN, nN, eN) => {
+   42373: (ss, ws, Gs) => {
```

#### 3462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27435` → after: `L26864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26864) · [Before (L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27435)

```diff
-     var tN = eN(5367),
+     var us = Gs(5229),
```

#### 3463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27437` → after: `L26866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26866) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27437)

```diff
-       VN = eN(41927);
+       cs = Gs(41710);
```

#### 3464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27443` → after: `L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26872) · [Before (L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27443)

```diff
-         return 32 === NN && nN.isBloxdWasmReady() ? new uN(NN, nN, nN.getBloxdWasm().en.cL(), eN) : uN.js(NN)
+         return 32 === ss && ws.isBloxdWasmReady() ? new Es(ss, ws, ws.getBloxdWasm().sw.OU(), Gs) : Es.js(ss)
```

#### 3465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27446` → after: `L26875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26875) · [Before (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27446)

```diff
-         this.size = NN, this.wasm = nN, this.Yr = tN, this.volume = void 0, this.ar = void 0, this.held = new Map, this.unsubscribe = [], this.volume = NN * NN * NN, this.ar = eN, nN && this.unsubscribe.push(nN.onBloxdWasmMemoryGrown((NN => {
+         this.size = ss, this.wasm = ws, this.Qo = us, this.volume = void 0, this.Xo = void 0, this.held = new Map, this.unsubscribe = [], this.volume = ss * ss * ss, this.Xo = Gs, ws && this.unsubscribe.push(ws.onBloxdWasmMemoryGrown((ss => {
```

#### 3466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27453` → after: `L26882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26882) · [Before (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27453)

```diff
-         return this.ar
+         return this.Xo
```

#### 3467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27455-L27456` → after: `L26884-L26885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26884-L26885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26884-L26885) · [Before (L27455-L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27455-L27456)

```diff
-       kdN() {
-         return this.ar ? null : this.newArray()
+       tUs() {
+         return this.Xo ? null : this.newArray()
```

#### 3468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27459` → after: `L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26888) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27459)

```diff
-         if (NN && (this.held.has(NN) || !this.ar)) return NN;
+         if (ss && (this.held.has(ss) || !this.Xo)) return ss;
```

#### 3469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27461` → after: `L26890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26890) · [Before (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27461)

```diff
-           const eN = nN.LL(!NN);
+           const Gs = ws.PU(!ss);
```

#### 3470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27464` → after: `L26893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26893) · [Before (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27464)

```diff
-             ptr: nN.EL(eN)
+             ptr: ws.fU(Gs)
```

#### 3471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27467` → after: `L26896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26896) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27467)

```diff
-         if (!nN) return null !== NN && void 0 !== NN ? NN : this.newArray();
+         if (!ws) return null !== ss && void 0 !== ss ? ss : this.newArray();
```

#### 3472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27475-L27476` → after: `L26904-L26905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26904-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26904-L26905) · [Before (L27475-L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27475-L27476)

```diff
-         return nN && this.ar ? {
-           ar: this.ar,
+         return ws && this.Xo ? {
+           Xo: this.Xo,
```

#### 3473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27481` → after: `L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26910) · [Before (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27481)

```diff
-         if (!this.ar) return null;
+         if (!this.Xo) return null;
```

#### 3474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27489` → after: `L26918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26918) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27489)

```diff
-           tN.CL(NN, nN, eN, ON.slot)
+           us.BU(ss, ws, Gs, ns.slot)
```

#### 3475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27495` → after: `L26924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26924) · [Before (L27495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27495)

```diff
-           NN.gL(nN.slot)
+           ss.mU(ws.slot)
```

#### 3476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27500-L27501` → after: `L26929-L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26929-L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26929-L26930) · [Before (L27500-L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27500-L27501)

```diff
-           eN = nN && this.call("encoding a chunk", (NN => NN.RL(nN.slot)));
-         return null !== eN && void 0 !== eN ? eN : VN.encode(NN.data)
+           Gs = ws && this.call("encoding a chunk", (ss => ss.MU(ws.slot)));
+         return null !== Gs && void 0 !== Gs ? Gs : cs.encode(ss.data)
```

#### 3477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27508-L27509` → after: `L26937-L26938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26937-L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26937-L26938) · [Before (L27508-L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27508-L27509)

```diff
-         const eN = null !== (NN = null === (nN = this.ar) || void 0 === nN ? void 0 : nN.JL()) && void 0 !== NN ? NN : 0;
-         if (eN !== this.held.size) throw new Error(`The chunk store holds ${eN} slots for ${this.held.size} arrays`)
+         const Gs = null !== (ss = null === (ws = this.Xo) || void 0 === ws ? void 0 : ws.gU()) && void 0 !== ss ? ss : 0;
+         if (Gs !== this.held.size) throw new Error(`The chunk store holds ${Gs} slots for ${this.held.size} arrays`)
```

#### 3478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27515` → after: `L26944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26944) · [Before (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27515)

```diff
-         if (!this.ar) return null;
+         if (!this.Xo) return null;
```

#### 3479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27517` → after: `L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26946) · [Before (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27517)

```diff
-           return nN(this.ar)
+           return ws(this.Xo)
```

#### 3480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27521` → after: `L26950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26950) · [Before (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27521)

```diff
-           return this.Yr(new Error(`The wasm chunk store failed ${NN} (${nN}), so chunks are plain arrays from now on`)), null
+           return this.Qo(new Error(`The wasm chunk store failed ${ss} (${ws}), so chunks are plain arrays from now on`)), null
```

#### 3481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27530-L27531` → after: `L26959-L26960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26959-L26960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26959-L26960) · [Before (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27530-L27531)

```diff
-         if (!this.ar) return;
-         this.ar = null;
+         if (!this.Xo) return;
+         this.Xo = null;
```

#### 3482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27541` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26970) · [Before (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27541)

```diff
-   41661: (NN, nN, eN) => {
+   41454: (ss, ws, Gs) => {
```

#### 3483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27549` → after: `L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26978) · [Before (L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27549)

```diff
-   42559: (NN, nN, eN) => {
+   42324: (ss, ws, Gs) => {
```

#### 3484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27551-L27553` → after: `L26980-L26982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26980-L26982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26980-L26982) · [Before (L27551-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27551-L27553)

```diff
-       d: () => BN,
-       g: () => LN,
-       j: () => dN
+       c: () => qs,
+       f: () => xs,
+       i: () => Ps
```

#### 3485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27555-L27558` → after: `L26984-L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26984-L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26984-L26987) · [Before (L27555-L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27555-L27558)

```diff
-     var tN = eN(41672),
-       ON = eN(5402),
-       VN = eN(41542),
-       uN = eN(5397);
+     var us = Gs(41472),
+       ns = Gs(5262),
+       cs = Gs(41319),
+       Es = Gs(5254);
```

#### 3486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27564` → after: `L26993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L26993) · [Before (L27564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27564)

```diff
-         levels: (0, ON.D)(),
+         levels: (0, ns.v)(),
```

#### 3487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27582-L27584` → after: `L27011-L27013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27011-L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27011-L27013) · [Before (L27582-L27584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27582-L27584)

```diff
-       nN.frame = (0, VN.t)();
-       const ON = (0, uN.p)();
-       nN.version === ON && nN.x === eN[0] && nN.y === eN[1] && nN.z === eN[2] || (nN.levels.set((0, tN.k)(NN, eN)), nN.x = eN[0], nN.y = eN[1], nN.z = eN[2], nN.version = ON)
+       ws.frame = (0, cs.r)();
+       const ns = (0, Es.j)();
+       ws.version === ns && ws.x === Gs[0] && ws.y === Gs[1] && ws.z === Gs[2] || (ws.levels.set((0, us.h)(ss, Gs)), ws.x = Gs[0], ws.y = Gs[1], ws.z = Gs[2], ws.version = ns)
```

#### 3488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27589` → after: `L27018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27018) · [Before (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27589)

```diff
-       return eN.frame !== (0, VN.t)() && rN(NN, eN, NN.pG.EY(nN)), eN.levels
+       return Gs.frame !== (0, cs.r)() && Us(ss, Gs, ss.JF.zC(ws)), Gs.levels
```

#### 3489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27594` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27023) · [Before (L27594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27594)

```diff
-       if (eN.frame !== (0, VN.t)()) {
+       if (Gs.frame !== (0, cs.r)()) {
```

#### 3490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27596-L27597` → after: `L27025-L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27025-L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27025-L27026) · [Before (L27596-L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27596-L27597)

```diff
-         const ON = NN.pG.EY(nN),
-           VN = null === (tN = NN.pG.SON(nN)) || void 0 === tN ? void 0 : tN.offset;
+         const ns = ss.JF.zC(ws),
+           cs = null === (us = ss.JF.Jcs(ws)) || void 0 === us ? void 0 : us.offset;
```

#### 3491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27607` → after: `L27036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27036) · [Before (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27607)

```diff
-   41672: (NN, nN, eN) => {
+   41472: (ss, ws, Gs) => {
```

#### 3492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27609` → after: `L27038-L27039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27038-L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27038-L27039) · [Before (L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27609)

```diff
-       e: () => HN,
+       c: () => bs,
+       f: () => Os,
```

#### 3493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27611` → after: `L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27041) · [Before (L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27611)

```diff
-       k: () => ZN,
+       i: () => Is,
```

#### 3494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27613-L27614` → after: `L27043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27043) · [Before (L27613-L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27613-L27614)

```diff
-       p: () => FN,
-       s: () => cN
+       m: () => es
```

#### 3495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27616` → after: `L27045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27045) · [Before (L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27616)

```diff
-     var tN = eN(456),
+     var us = Gs(431),
```

#### 3496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27618-L27621` → after: `L27047-L27050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27047-L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27047-L27050) · [Before (L27618-L27621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27618-L27621)

```diff
-       VN = eN(5402),
-       uN = eN(41252),
-       KN = eN(41512);
-     const HN = (0, VN.D)().fill(1);
+       cs = Gs(5262),
+       Es = Gs(41090),
+       Ks = Gs(41302);
+     const bs = (0, cs.v)().fill(1);
```

#### 3497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27626-L27633` → after: `L27055-L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27055-L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27055-L27062) · [Before (L27626-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27626-L27633)

```diff
-     const fN = (0, VN.H)(),
-       rN = (0, VN.H)(),
-       dN = (0, VN.H)(),
-       LN = (0, VN.H)(),
-       BN = (0, VN.H)(),
-       jN = (0, VN.H)(),
-       TN = (0, VN.H)(),
-       hN = (0, VN.H)(),
+     const Zs = (0, cs.w)(),
+       Us = (0, cs.w)(),
+       Ps = (0, cs.w)(),
+       xs = (0, cs.w)(),
+       qs = (0, cs.w)(),
+       ks = (0, cs.w)(),
+       Qs = (0, cs.w)(),
+       Ms = (0, cs.w)(),
```

#### 3498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27637` → after: `L27066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27066) · [Before (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27637)

```diff
-       gN = (0, VN.D)();
+       gs = (0, cs.v)();
```

#### 3499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27640-L27644` → after: `L27069-L27073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27069-L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/100.js#L27069-L27073) · [Before (L27640-L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/100.js#L27640-L27644)

```diff
-       const uN = NN.ydN(nN, eN, tN);
-       if (!uN || !uN.CB) return ON[0] = 0, ON[1] = 0, ON[2] = 0, ON[3] = 15, ON;
-       const KN = NN.sr,
-         HN = NN.bdN(nN) * KN * KN + NN.bdN(eN) * KN + NN.bdN(tN);
-       return (0, VN.R)(uN.CB, uN.vB, HN, ON), ON
+       const Es = ss.OUs(ws, Gs, us);
+       if (!Es || !Es.eP) return ns[0] = 0, ns[1] = 0, ns[2] = 0, ns[3] = 15, ns;
+       const Ks = ss.Oo,
+         bs = ss.rUs(ws) * Ks * Ks + ss.rUs(Gs) * Ks + ss.rUs(us);
+       return (0, cs.K)(Es.eP, Es.TP, bs, ns), ns
```
