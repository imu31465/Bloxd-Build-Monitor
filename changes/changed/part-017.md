# Changed — Bundle Modifications Report (Part 017 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `17 / 93` (**336** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L79-L82` → after: `L843-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L843-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L843-L949) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L79-L82)

```diff
-         kind: "loaded",
-         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
-           packId: ZZ.packId,
-           sourceHash: ZZ.sourceHash
+         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
+         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       }
+     }
+     const Xh = "section",
+       Kh = "sort",
+       mh = "filters",
+       wh = "q",
+       lh = "banned",
+       Ch = "popular",
+       ih = "strict";
+ 
+     function Yh(hh) {
+       var bh, Bh, Vh;
+       const Oh = hh.get(Xh),
+         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
+ ... (91 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L87` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L967) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L87)

```diff
-   55050: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L89` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L969-L970) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L89)

```diff
-       followListingUpdates: () => vZ
+       d: () => Oh,
+       shaderPackTextures: () => vh
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L91-L182` → after: `L972-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L972-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L972-L989) · [Before (L91-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L91-L182)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(1957),
-       pZ = QZ(1428),
-       yZ = QZ(10843),
-       rZ = QZ(8598),
-       NZ = QZ(6251),
-       gZ = QZ(44397),
-       IZ = QZ(10893),
-       CZ = QZ(10897);
-     const KZ = ["apiVersion", "invalid", "errors"];
-     async function vZ(ZZ, fZ) {
-       const QZ = await pZ.userContextManager.getCurrentUserContext(),
-         vZ = await GZ.c.getShaderPackVersions(QZ, [fZ.packId]),
-         uZ = function(ZZ, fZ, QZ) {
-           var aZ;
- ... (76 more removed lines; see GitHub link above)
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
+ 
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       })), kh
+     }
+ 
+     function vh() {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L185` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L992) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L185)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L188` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L995) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L188)

```diff
-       e: () => KZ,
+       h: () => Th,
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L191-L195` → after: `L998-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L998-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L998-L1002) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L191-L195)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L201` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1008) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L201)

```diff
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L215-L216` → after: `L1022-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1022-L1023) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L215-L216)

```diff
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
+       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L222` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1029) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L222)

```diff
-         return (0, yZ.b)(ZZ, "validate the shader pack")
+         return (0, vh.e)(hh, "validate the shader pack")
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L225` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1032) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L225)

```diff
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L258` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1065) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L258)

```diff
-         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
+         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L267` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1074) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L267)

```diff
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L269` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1076) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L269)

```diff
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L274` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1081) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L274)

```diff
-           validation: gZ ? NZ : {
+           validation: nh ? Rh : {
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L293` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1100) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L293)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   10820: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L295` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1102) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L295)

```diff
-       D: () => yZ,
+       C: () => Wh,
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L300-L303` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1107-L1108) · [Before (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L300-L303)

```diff
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
+       d: () => th,
+       e: () => Xh,
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L305` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1110) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L305)

```diff
-       h: () => qZ,
+       g: () => Th,
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L309` → after: `L1114-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1114-L1116) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L309)

```diff
-       q: () => bZ,
+       n: () => Zh,
+       o: () => Vh,
+       r: () => Ch,
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L311` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1118) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L311)

```diff
-       u: () => sZ,
+       v: () => vh,
```

#### 32. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L361` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1168) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
```

#### 33. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L372` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1179) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L372)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       return `shaderPacks/${hh}/${bh}.json`
```

#### 34. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L376` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1183) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L376)

```diff
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
```

#### 35. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L380` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/199.js#L1187) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/199.js#L380)

```diff
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   55044: (ZZ, fZ, QZ) => {
+   44330: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L6)

```diff
-       startHarnessShaderPack: () => IZ
+       b: () => Th,
+       installListedShaderPack: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L8-L15` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L9-L29) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L8-L15)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(8604),
-       GZ = QZ(6282),
-       pZ = QZ(10843),
-       yZ = QZ(8598),
-       rZ = QZ(42725),
-       NZ = QZ(10859),
-       gZ = QZ(10875);
+     var xh = Bh(10820),
+       Vh = Bh(8616),
+       kh = Bh(1473),
+       Oh = Bh(10883),
+       vh = Bh(8612),
+       Zh = Bh(6292),
+       Rh = Bh(6304),
+       nh = Bh(10913),
+       oh = Bh(10905);
+     async function Wh(hh) {
+       const bh = await (0, Oh.loadPageShaderPackCompiler)();
+       if (null === bh) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Bh = await Th(hh, bh);
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L18-L63` → after: `L54-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L54-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L54-L179) · [Before (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L18-L63)

```diff
-         stored: QZ,
-         info: IZ
-       } = await async function(ZZ, fZ) {
-         const QZ = await async function(ZZ) {
-           const fZ = await fetch(ZZ);
-           if (!fZ.ok) throw new Error(`Couldn't fetch the shader pack at ${ZZ}: HTTP ${fZ.status}`);
-           const QZ = await fZ.json();
-           if (!(0, aZ.j)(QZ)) throw new Error(`The shader pack at ${ZZ} isn't a shader pack listing source`);
-           return QZ
-         }(ZZ);
-         if (!(0, yZ.k)(QZ.apiVersion)) throw new Error(`The pack is for shader pack API version ${QZ.apiVersion}; this build runs version ${yZ.e}`);
-         const rZ = {
-             manifest: {
-               apiVersion: QZ.apiVersion,
-               name: QZ.name,
-               author: QZ.author,
- ... (30 more removed lines; see GitHub link above)
+         apiVersion: Oh,
+         keepCircleShadows: Zh
+       } = Bh;
+       if (!(0, vh.k)(Oh)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const Rh = (0, Vh.s)(Bh.files);
+       if ("string" === typeof Rh) return console.error(`A listed shader pack breaks the pack rules: ${Rh}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const Wh = await (0, oh.i)(bh, Rh);
+       if (!1 === (null === Wh || void 0 === Wh ? void 0 : Wh.ok)) return {
+         kind: "failed",
+         reason: "errors"
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L65-L87` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L181-L182) · [Before (L65-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L65-L87)

```diff
-         return {
-           stored: {
-             ...rZ,
-             validation: vZ
-           },
-           info: IZ
-         }
-       }(ZZ, fZ), [CZ] = IZ.errors;
-       if (CZ) {
-         const ZZ = null === CZ.file ? "" : `${CZ.file}:${CZ.line}: `,
-           fZ = IZ.errors.length > 1 ? ` (${IZ.errors.length-1} more)` : "";
-         return {
-           info: IZ,
-           problem: `The shader pack doesn't compile: ${ZZ}${CZ.message}${fZ}`
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+       }(hh, bh, th, Xh);
+       return void 0 === Kh || (await (0, oh.replaceShaderPack)(hh, Kh, Xh) ? (null !== Kh && Kh.files === hh.files || (0, Rh.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Wh.e)( … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L90` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L185) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L90)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L93` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L188) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L93)

```diff
-       e: () => KZ,
+       h: () => Th,
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L96-L100` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L191-L195) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L96-L100)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L201) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L106)

```diff
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L215-L216) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L120-L121)

```diff
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
+       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L127` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L222) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L127)

```diff
-         return (0, yZ.b)(ZZ, "validate the shader pack")
+         return (0, vh.e)(hh, "validate the shader pack")
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L225) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L130)

```diff
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L258) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L163)

```diff
-         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
+         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L267) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L172)

```diff
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L269) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L174)

```diff
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L274) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L179)

```diff
-           validation: gZ ? NZ : {
+           validation: nh ? Rh : {
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L293) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L198)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   10820: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L200` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L295) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L200)

```diff
-       D: () => yZ,
+       C: () => Wh,
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L205-L208` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L300-L301) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L205-L208)

```diff
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
+       d: () => th,
+       e: () => Xh,
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L210` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L303) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L210)

```diff
-       h: () => qZ,
+       g: () => Th,
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L214` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L307-L309) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L214)

```diff
-       q: () => bZ,
+       n: () => Zh,
+       o: () => Vh,
+       r: () => Ch,
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L216` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L311) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L216)

```diff
-       u: () => sZ,
+       v: () => vh,
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L361) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L372) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L277)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       return `shaderPacks/${hh}/${bh}.json`
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L376) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L281)

```diff
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/200.js#L380) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/200.js#L285)

```diff
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201, 209];
+ export const ids = [201];
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L4-L12)

```diff
-   10884: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       SHADER_PACK_PRESETS: () => rZ,
-       isShaderPackPreset: () => NZ,
-       loadShaderPackPreset: () => IZ,
-       shippedPresetOf: () => gZ,
-       toStoredPreset: () => CZ,
-       turnOffFailedPreset: () => vZ,
-       withCurrentPreset: () => KZ
+   55182: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       startHarnessShaderPack: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L14-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L8-L16) · [Before (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L14-L28)

```diff
-     var aZ = QZ(10837),
-       sZ = QZ(10893),
-       GZ = QZ(10897),
-       pZ = QZ(1247),
-       yZ = QZ(6268);
-     const rZ = ["low", "high", "ultra"];
- 
-     function NZ(ZZ) {
-       return rZ.includes(ZZ)
-     }
- 
-     function gZ(ZZ) {
-       return NZ(ZZ.preset) ? ZZ.preset : void 0
-     }
-     async function IZ(ZZ) {
+     var xh = Bh(10820),
+       Vh = Bh(8616),
+       kh = Bh(6322),
+       Oh = Bh(10883),
+       vh = Bh(8612),
+       Zh = Bh(42699),
+       Rh = Bh(10894),
+       nh = Bh(10905);
+     async function oh(hh, bh) {
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L30-L32` → after: `L18-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L18-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L18-L184) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L30-L32)

```diff
-         PRESET_SOURCES: fZ
-       } = await QZ.e(338).then((() => QZ(44394)));
-       return (0, aZ.h)(fZ[ZZ])
+         stored: Bh,
+         info: oh
+       } = await async function(hh, bh) {
+         const Bh = await async function(hh) {
+           const bh = await fetch(hh);
+           if (!bh.ok) throw new Error(`Couldn't fetch the shader pack at ${hh}: HTTP ${bh.status}`);
+           const Bh = await bh.json();
+           if (!(0, xh.g)(Bh)) throw new Error(`The shader pack at ${hh} isn't a shader pack listing source`);
+           return Bh
+         }(hh);
+         if (!(0, vh.k)(Bh.apiVersion)) throw new Error(`The pack is for shader pack API version ${Bh.apiVersion}; this build runs version ${vh.e}`);
+         const Zh = {
+             manifest: {
+               apiVersion: Bh.apiVersion,
+               name: Bh.name,
+               author: Bh.author,
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L37-L73` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L189-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L189-L238) · [Before (L37-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L37-L73)

```diff
-         ...(0, sZ.toStoredShaderPack)(ZZ, fZ),
-         preset: QZ
-       }
-     }
-     async function KZ(ZZ, fZ) {
-       if (!NZ(ZZ.preset)) return ZZ;
-       const QZ = await uZ(ZZ.preset);
-       return null === QZ || qZ(ZZ, QZ) && !(0, yZ.o)(ZZ.validation) ? ZZ : await (0, sZ.replaceShaderPack)(ZZ, QZ, fZ) ? QZ : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ZZ)
-     }
-     async function vZ(ZZ) {
-       var fZ, QZ;
-       if (!NZ(ZZ.preset)) return;
-       const aZ = null !== (0, yZ.k)(ZZ),
-         rZ = aZ ? await uZ(ZZ.preset) : null,
-         gZ = await (0, GZ.c)(!0);
-       if ((null === gZ || void 0 === gZ ? void 0 : gZ.preset) !== ZZ.preset) return;
- ... (21 more removed lines; see GitHub link above)
+         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
+         ok: 0 === bh.length,
+         errors: bh.slice(0, Zh),
+         moreErrors: Math.max(0, bh.length - Zh),
+         offInStrict: Bh.offInStrict,
+         warnings: Bh.warnings
+       }
+     }
+   },
+   10820: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       C: () => Wh,
+       F: () => nh,
+       G: () => lh,
+       I: () => oh,
+       L: () => Rh,
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L76-L197` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L241-L253) · [Before (L76-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L76-L197)

```diff
-       const QZ = Object.keys(ZZ.files);
-       return JSON.stringify(ZZ.manifest) === JSON.stringify(fZ.manifest) && QZ.length === Object.keys(fZ.files).length && QZ.every((QZ => Object.hasOwn(fZ.files, QZ) && ZZ.files[QZ] === fZ.files[QZ]))
-     }
-   },
-   10837: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ,
-       h: () => gZ
-     });
-     var aZ = QZ(8604),
-       sZ = QZ(8598),
-       GZ = QZ(6574);
-     const pZ = 33554432,
-       yZ = 1024,
-       rZ = 65536;
-     async function NZ(ZZ) {
- ... (106 more removed lines; see GitHub link above)
+       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const nh = 64,
+       oh = 512,
+       Wh = 18e5;
+ 
+     function Th(hh) {
+       const bh = hh,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
+       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Hh(hh, bh) {
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L199-L201` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L255-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L255-L273) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L199-L201)

```diff
-         manifest: NZ,
-         files: KZ
-       }
+         apiVersion: bh.apiVersion,
+         name: hh.name,
+         author: hh.ownerName,
+         description: hh.description || null,
+         keepCircleShadows: !0 === bh.keepCircleShadows
+       }
+     }
+     const th = "Bloxdhub",
+       fh = "https://bloxdhub.com/shaders";
+ 
+     function Xh(hh) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+     }
+     const Kh = "Screenshot generation failed.",
+       mh = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L205-L391` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/201.js#L277-L285) · [Before (L205-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/201.js#L205-L391)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(ZZ)
-       } catch (QZ) {
-         throw new GZ.e("shaderPack:loadNotUtf8", {
-           path: fZ
-         }, {
-           cause: QZ
-         })
-       }
-     }
-   },
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
- ... (171 more removed lines; see GitHub link above)
+       return `shaderPacks/${hh}/${bh}.json`
+     }
+ 
+     function Ch(hh, bh, Bh, xh) {
+       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+     }
+ 
+     function ih(hh, bh, Bh, xh) {
+       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202];
+ export const ids = [202, 210];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   10843: (ZZ, fZ, QZ) => {
+   10911: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       loadPageShaderPackCompiler: () => vf
+       SHADER_PACK_PRESETS: () => Zh,
+       isShaderPackPreset: () => Rh,
+       loadShaderPackPreset: () => oh,
+       shippedPresetOf: () => nh,
+       toStoredPreset: () => Wh,
+       turnOffFailedPreset: () => Hh,
+       withCurrentPreset: () => Th
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8` → after: `L14-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L14-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L14-L218) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L8)

```diff
-     var aZ = {};
+     var xh = Bh(10877),
+       Vh = Bh(10913),
+       kh = Bh(10922),
+       Oh = Bh(1204),
+       vh = Bh(6306);
+     const Zh = ["low", "high", "ultra"];
+ 
+     function Rh(hh) {
+       return Zh.includes(hh)
+     }
+ 
+     function nh(hh) {
+       return Rh(hh.preset) ? hh.preset : void 0
+     }
+     async function oh(hh) {
+       const {
+ ... (189 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L10-L23` → after: `L220-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L220-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L220-L236) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L10-L23)

```diff
-       i_: () => sZ,
-       bY: () => GZ,
-       default: () => TZ,
-       gfZ: () => pZ,
-       IfZ: () => yZ,
-       initSync: () => FZ,
-       XQ: () => rZ,
-       EY: () => NZ,
-       CfZ: () => gZ,
-       KfZ: () => IZ,
-       Lk: () => CZ,
-       vfZ: () => KZ,
-       GV: () => vZ,
-       ufZ: () => uZ
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+       storedShaderPackFiles: () => Hh,
+       switchShaderPack: () => Kh,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L44` → after: `L238-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L238-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L238-L255) · [Before (L25-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L25-L44)

```diff
-     class sZ {
-       static __wrap(ZZ) {
-         const fZ = Object.create(sZ.prototype);
-         return fZ.__wbg_ptr = ZZ, zZ.register(fZ, fZ.__wbg_ptr, fZ), fZ
-       }
-       __destroy_into_raw() {
-         const ZZ = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, zZ.unregister(this), ZZ
-       }
-       free() {
-         const ZZ = this.__destroy_into_raw();
-         DZ.jXxS(ZZ, 0)
-       }
-       get qfZ() {
-         let ZZ, fZ;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(8616),
+       Vh = Bh(8612),
+       kh = Bh(34),
+       Oh = Bh(6306),
+       vh = Bh(1052),
+       Zh = Bh(6275),
+       Rh = Bh(10922),
+       nh = Bh(10894);
+     const oh = "shaderPackOwn";
+     let Wh = null;
+ 
+     function Th(hh, bh, Bh) {
+       return {
+         manifest: hh.manifest,
+         files: (0, xh.t)(hh.files),
+         validation: bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L47-L131` → after: `L258-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L258-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L258-L296) · [Before (L47-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L47-L131)

```diff
-       get features() {
-         const ZZ = DZ.Qv5o(this.__wbg_ptr);
-         var fZ = oZ(ZZ[0], ZZ[1]);
-         return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
-       }
-       get hooks() {
-         const ZZ = DZ.kTpD(this.__wbg_ptr);
-         var fZ = nZ(ZZ[0], ZZ[1]).slice();
-         return DZ.NNxW(ZZ[0], 1 * ZZ[1], 1), fZ
-       }
-       mapValidationMessage(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ, pZ;
-         try {
-           const NZ = DZ.DJLo(this.__wbg_ptr, ZZ, fZ, QZ, hZ(aZ), hZ(sZ));
-           var yZ = NZ[0],
-             rZ = NZ[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function Hh(hh) {
+       return Object.keys(hh.files).map((bh => ({
+         path: bh,
+         source: hh.files[bh]
+       })))
+     }
+     let th = Promise.resolve();
+ 
+     function fh(hh) {
+       const bh = th.then(hh);
+       return th = bh.catch((() => {})), bh
+     }
+ 
+     function Xh(hh, bh) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L135-L137` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L300-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L300-L313) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L135-L137)

```diff
-       const ZZ = DZ.g4kc();
-       var fZ = oZ(ZZ[0], ZZ[1]);
-       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
+       return fh((async () => {
+         await kh.c.removeItem(oh)
+       }))
+     }
+ 
+     function Ch(hh, bh, Bh) {
+       return fh((async () => JSON.stringify(await (0, Rh.e)()) === JSON.stringify(hh) && (null === bh ? (await Yh(), !0) : ih(bh, Bh))))
+     }
+     async function ih(hh, bh) {
+       const Bh = await kh.c.setItem(Rh.d, hh);
+       return Bh && gh(hh, bh), Bh
+     }
+     async function Yh() {
+       await kh.c.removeItem(Rh.d), (0, vh.j)(null)
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L141-L143` → after: `L317-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L317-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L317-L381) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L141-L143)

```diff
-       const ZZ = DZ.wi9s();
-       var fZ = oZ(ZZ[0], ZZ[1]);
-       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
+       return fh(Yh)
+     }
+ 
+     function Lh(hh) {
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         return !(null === bh || !hh(bh)) && (await Yh(), !0)
+       }))
+     }
+ 
+     function ph(hh, bh) {
+       return "active" === dh(hh, bh).kind
+     }
+ 
+     function dh(hh, bh) {
+       var Bh;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L147-L766` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L385-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/202.js#L385-L391) · [Before (L147-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/202.js#L147-L766)

```diff
-       DZ.yawk()
-     }
- 
-     function NZ(ZZ, fZ, QZ, aZ, sZ) {
-       let GZ, pZ;
-       try {
-         const NZ = EZ(ZZ, DZ.hd2T),
-           gZ = YZ,
-           IZ = dZ(fZ, DZ.hd2T),
-           CZ = YZ,
-           KZ = EZ(QZ, DZ.hd2T),
-           vZ = YZ,
-           uZ = dZ(aZ, DZ.hd2T),
-           qZ = YZ,
-           zZ = function(ZZ, fZ) {
-             const QZ = fZ(1 * ZZ.length, 1) >>> 0;
- ... (604 more removed lines; see GitHub link above)
+       return fh((async () => {
+         (0, vh.j)(null)
+       }))
+     }
+ 
+     function gh(hh, bh) {
+       null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203, 302];
+ export const ids = [203];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L4)

```diff
-   42041: (ZZ, fZ, QZ) => {
+   10883: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => GZ,
-       reportCappedWasmFailure: () => rZ,
-       reportUncappedWasmFailure: () => yZ,
-       reportWasmCrash: () => sZ,
-       reportWasmFailure: () => pZ
+       loadPageShaderPackCompiler: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L8-L111) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L12-L15)

```diff
-     var aZ = QZ(2379);
- 
-     function sZ(ZZ) {
-       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+     var xh = {};
+     Bh.r(xh), Bh.d(xh, {
+       ahh: () => Vh,
+       rG: () => kh,
+       default: () => yh,
+       kBh: () => Oh,
+       OBh: () => vh,
+       initSync: () => Gh,
+       MB: () => Zh,
+       uG: () => Rh,
+       vBh: () => nh,
+       ZBh: () => oh,
+       yN: () => Wh,
+       RBh: () => Th,
+       Qq: () => Hh,
+       nBh: () => th
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L114-L131) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L19-L22)

```diff
-     function pZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
-         context: sZ
-       })
+     function kh(hh, bh, Bh, xh, kh, Oh, vh) {
+       const Zh = ah(hh, Dh.wQ2i),
+         Rh = jh,
+         nh = ah(bh, Dh.wQ2i),
+         oh = jh,
+         Wh = ah(Bh, Dh.wQ2i),
+         Th = jh,
+         Hh = Sh(xh, Dh.wQ2i),
+         th = jh,
+         fh = ah(kh, Dh.wQ2i),
+         Xh = jh,
+         Kh = ah(Oh, Dh.wQ2i),
+         mh = jh,
+         wh = ah(vh, Dh.wQ2i),
+         lh = jh,
+         Ch = Dh.cFU2(Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L134-L137) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L25-L28)

```diff
-     function yZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
-         context: sZ
-       })
+     function Oh() {
+       const hh = Dh.gXAt();
+       var bh = mh(hh[0], hh[1]);
+       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L140-L143) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L31-L34)

```diff
-     function rZ(ZZ, fZ, QZ, sZ) {
-       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
-         context: sZ
-       })
+     function vh() {
+       const hh = Dh.mRhr();
+       var bh = mh(hh[0], hh[1]);
+       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L147) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L47)

```diff
-       return pZ()('(()=>{var ZZ={d:(fZ,QZ)=>{for(var aZ in QZ)ZZ.o(QZ,aZ)&&!ZZ.o(fZ,aZ)&&Object.defineProperty(fZ,aZ,{enumerable:!0,get:QZ[aZ]})},o:(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),r:ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(Z … [truncated]
+       Dh.Xyaf()
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L150-L173) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L54-L61)

```diff
-     function CZ() {
-       return IZ ??= (async () => (0, NZ.d)((() => (0, rZ.u)(new URL(new URL(new QZ.U(QZ(42068)).href, globalThis.location?.href).href), (0, gZ.e)("bloxd_wasm_textures", "optional")))))().catch((ZZ => {
-         throw function(ZZ, fZ) {
-           return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`, {
-             cause: fZ
-           })
-         }((0, rZ.w)(ZZ), ZZ)
-       })), IZ
+     function Rh(hh, bh, Bh, xh, Vh) {
+       let kh, Oh;
+       try {
+         const Rh = ah(hh, Dh.wQ2i),
+           nh = jh,
+           oh = Sh(bh, Dh.wQ2i),
+           Wh = jh,
+           Th = ah(Bh, Dh.wQ2i),
+           Hh = jh,
+           th = Sh(xh, Dh.wQ2i),
+           fh = jh,
+           Xh = function(hh, bh) {
+             const Bh = bh(1 * hh.length, 1) >>> 0;
+             return ph().set(hh, Bh / 1), jh = hh.length, Bh
+           }(Vh, Dh.wQ2i),
+           Kh = jh,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L177-L183) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let hh, bh;
+       try {
+         const Bh = Dh.pTq3();
+         return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
+       } finally {
+         Dh.gtt1(hh, bh, 1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L187-L196) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L76)

```diff
-       return "" === ZZ ? [] : ZZ.split("\0")
+       let bh, Bh;
+       try {
+         const kh = Dh.sUqb(hh);
+         var xh = kh[0],
+           Vh = kh[1];
+         if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
+         return bh = xh, Bh = Vh, ih(xh, Vh)
+       } finally {
+         Dh.gtt1(bh, Bh, 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L199-L200) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L79-L81)

```diff
-     function nZ(ZZ) {
-       if ("" !== ZZ)
-         for (const fZ of ZZ.split("\n")) console.error(fZ)
+     function Wh() {
+       return Dh.lqsE() >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L203-L210) · [Before (L84-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L84-L129)

```diff
-     function JZ(ZZ, fZ) {
-       return async function(ZZ, fZ) {
-         const QZ = Object.keys(ZZ),
-           aZ = [],
-           sZ = new Map,
-           GZ = new Uint32Array(QZ.length);
-         for (const [pZ, yZ] of QZ.entries()) {
-           const {
-             url: fZ
-           } = ZZ[yZ];
-           sZ.has(fZ) || (sZ.set(fZ, aZ.length), aZ.push(fZ)), GZ[pZ] = sZ.get(fZ)
-         }
-         return {
-           sources: await fZ(aZ),
-           names: QZ.join("\0"),
-           sourceOfName: GZ
- ... (30 more removed lines; see GitHub link above)
+     function Th() {
+       let hh, bh;
+       try {
+         const Bh = Dh.sKL1();
+         return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
+       } finally {
+         Dh.gtt1(hh, bh, 1)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L214-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L214-L227) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L133-L134)

```diff
-       const QZ = qZ.k.from(ZZ, fZ ? qZ.g.Optional : qZ.g.Error);
-       return QZ.code !== qZ.g.Fetch && QZ.code !== qZ.g.Error && (0, vZ.g)(QZ.message), QZ
+       let Bh, xh;
+       try {
+         const Oh = ah(hh, Dh.wQ2i),
+           vh = jh,
+           Zh = Sh(bh, Dh.wQ2i),
+           Rh = jh,
+           nh = Dh.tsLt(Oh, vh, Zh, Rh);
+         var Vh = nh[0],
+           kh = nh[1];
+         if (nh[3]) throw Vh = 0, kh = 0, Nh(nh[2]);
+         return Bh = Vh, xh = kh, ih(Vh, kh)
+       } finally {
+         Dh.gtt1(Bh, xh, 1)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L231-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L231-L239) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L138-L144)

```diff
-       return ZZ.message ? new Error(`the texture worker failed: ${ZZ.message}`) : new qZ.k(qZ.g.Load, "the texture worker failed to start")
-     }
-     class AZ {
-       constructor(ZZ) {
-         this.worker = ZZ, this.failure = void 0, this.abandonStep = null, ZZ.addEventListener("error", (ZZ => {
-           ZZ.preventDefault(), this.failure ??= bZ(ZZ)
-         }))
+       let bh, Bh;
+       try {
+         const kh = Dh.UVrC(Kh(hh));
+         var xh = kh[0],
+           Vh = kh[1];
+         if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
+         return bh = xh, Bh = Vh, ih(xh, Vh)
+       } finally {
+         Dh.gtt1(bh, Bh, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L241-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L241-L268) · [Before (L146-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L146-L185)

```diff
-       static async generateRequired(ZZ, fZ, QZ, GZ) {
-         let pZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qZ.c,
-           rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const NZ = function() {
-           if (uZ()) return "this browser has no WebAssembly";
-           const ZZ = (0, KZ.n)();
-           return "compile" === ZZ || "instantiate" === ZZ ? `the core wasm didn't load here (${(0,KZ.f)()})` : null
-         }();
-         if (null !== NZ) throw cZ(new qZ.k(qZ.g.Load, NZ), !1);
-         let gZ;
-         const IZ = new AbortController;
-         try {
-           gZ = new AZ(function() {
-             try {
-               return new yZ
-             } catch (ZZ) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function fh() {
+       return {
+         __proto__: null,
+         aqIK: {
+           __proto__: null,
+           IvPd: function(hh, bh) {
+             return Kh(Error(ih(hh, bh)))
+           },
+           WgG2: function(hh) {
+             return null === dh(hh)
+           },
+           GjHq: function(hh) {
+             return "string" === typeof dh(hh)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L270-L273) · [Before (L187-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L187-L204)

```diff
-                 for (const KZ in ZZ) {
-                   const fZ = ZZ[KZ];
-                   pZ.push(GZ(KZ));
-                   const QZ = (fZ.transTex ? 1 : 0) | (fZ.iC ? 2 : 0) | (fZ.particlesIgnoreBlack ? 4 : 0),
-                     aZ = "string" === typeof fZ.itemTexture ? GZ(fZ.itemTexture) : 4294967295,
-                     sZ = `${QZ},${aZ}`,
-                     IZ = fZ.textureInfo,
-                     CZ = rZ.get(IZ);
-                   if ((null === CZ || void 0 === CZ ? void 0 : CZ.fields) !== sZ)
-                     if (rZ.set(IZ, {
-                         entry: gZ++,
-                         fields: sZ
-                       }), pZ.push(1, QZ, aZ), "string" === typeof IZ) pZ.push(1, GZ(IZ));
-                     else if (Array.isArray(IZ)) {
-                     pZ.push(3, IZ.length);
-                     for (const ZZ of IZ) "string" === typeof ZZ ? pZ.push(0, GZ(ZZ)) : "number" === typeof ZZ ? (pZ.push(2, yZ.length), yZ.push(ZZ)) : (pZ.push(1), NZ(ZZ, KZ))
- ... (2 more removed lines; see GitHub link above)
+                 for (; Oh < xh; Oh++) {
+                   const bh = hh.charCodeAt(Oh);
+                   if (bh > 127) break;
+                   kh[Vh + Oh] = bh
```

#### 18. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L275-L278) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L206-L214)

```diff
-                 const IZ = [];
-                 for (const KZ in fZ) IZ.push(GZ(KZ), fZ[KZ]);
-                 const CZ = new Uint32Array(QZ.map(GZ));
-                 return {
-                   strings: aZ.join("\0"),
-                   blocks: new Uint32Array(pZ),
-                   numbers: new Float64Array(yZ),
-                   index: new Uint32Array(IZ),
-                   armour: CZ
+                 if (Oh !== xh) {
+                   0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
+                   const bh = ph().subarray(Vh + Oh, Vh + xh);
+                   Oh += qh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L280-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L280-L301) · [Before (L216-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L216-L255)

```diff
-               }(ZZ, fZ, aZ.d.map(sZ.d));
-               return {
-                 inputs: GZ,
-                 sources: await JZ(QZ, IZ.signal)
-               }
-             })(),
-             [vZ, {
-               inputs: uZ,
-               sources: hZ
-             }] = await Promise.all([NZ, KZ]),
-             oZ = [uZ.blocks.buffer, uZ.numbers.buffer, uZ.index.buffer, uZ.armour.buffer, hZ.sourceOfName.buffer];
-           for (const ZZ of hZ.sources) oZ.push(ZZ.buffer);
-           const cZ = [],
-             {
-               assets: bZ,
-               layerCap: WZ,
- ... (24 more removed lines; see GitHub link above)
+                 return jh = Oh, Vh
+               }(xh, Dh.wQ2i, Dh.vWel),
+               Oh = jh;
+             Ch().setInt32(hh + 4, Oh, !0), Ch().setInt32(hh + 0, kh, !0)
+           },
+           wKye: function(hh, bh) {
+             throw new Error(ih(hh, bh))
+           },
+           uZLe: function(hh, bh) {
+             return dh(hh).charCodeAt(bh >>> 0)
+           },
+           Vfq1: function(hh, bh) {
+             console.error(ih(hh, bh))
+           },
+           xw6I: function(hh) {
+             return dh(hh).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L305-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L305-L315) · [Before (L262-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L262-L336)

```diff
-       async generateOptional() {
-         let ZZ;
-         try {
-           ZZ = await this.request({
-             type: "optional"
-           }, [])
-         } catch (fZ) {
-           throw cZ(fZ, !0)
-         } finally {
-           this.terminate()
-         }
-         return nZ(ZZ.warnings),
-           function(ZZ) {
-             let {
-               blocks: fZ,
-               counts: QZ,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (Vh.prototype[Symbol.dispose] = Vh.prototype.free);
+     const Xh = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((hh => Dh.Hlti(hh, 1)));
+ 
+     function Kh(hh) {
+       Jh === Ih.length && Ih.push(Ih.length + 1);
+       const bh = Jh;
+       return Jh = Ih[bh], Ih[bh] = hh, bh
```

#### 21. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L319-L323) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L340)

```diff
-       return fZ > 0 ? `${ZZ}, its module's memory ${Math.round(fZ/2**20)} MiB` : ZZ
+       hh >>>= 0;
+       const Bh = Ch(),
+         xh = [];
+       for (let Vh = hh; Vh < hh + 4 * bh; Vh += 4) xh.push(Nh(Bh.getUint32(Vh, !0)));
+       return xh
```

#### 22. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L326-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L326-L349) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L352-L353)

```diff
-     function GZ(ZZ) {
-       return (ZZ / sZ).toFixed(1)
+     function wh(hh, bh) {
+       return hh >>>= 0, ph().subarray(hh / 1, hh / 1 + bh)
+     }
+     let lh = null;
+ 
+     function Ch() {
+       return null !== lh && lh.buffer === Dh.memory.buffer || (lh = new DataView(Dh.memory.buffer)), lh
+     }
+ 
+     function ih(hh, bh) {
+       return function(hh, bh) {
+         sh += bh, sh >= Fh && (gh = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), gh.decode(), sh = bh);
+         return gh.decode(ph().subarray(hh, hh + bh))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L353-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L353-L368) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L366-L368)

```diff
-       if (ZZ instanceof WebAssembly.RuntimeError) return !0;
-       const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
-       return "string" === typeof fZ && sZ.test(fZ)
+       return Ih[hh]
+     }
+     let Ih = new Array(1024).fill(void 0);
+     Ih.push(void 0, null, !0, !1);
+     let Jh = Ih.length;
+ 
+     function Sh(hh, bh) {
+       const Bh = bh(4 * hh.length, 4) >>> 0;
+       return (null !== Qh && 0 !== Qh.byteLength || (Qh = new Uint32Array(Dh.memory.buffer)), Qh).set(hh, Bh / 4), jh = hh.length, Bh
+     }
+ 
+     function ah(hh, bh) {
+       const Bh = bh(4 * hh.length, 4) >>> 0,
+         xh = Ch();
+       for (let Vh = 0; Vh < hh.length; Vh++) xh.setUint32(Bh + 4 * Vh, Kh(hh[Vh]), !0);
+       return jh = hh.length, Bh
```

#### 24. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L372-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L372-L389) · [Before (L373-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L373-L380)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
-       if (!("detached" in QZ)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, aZ.Q)(null === (fZ = (0, aZ.H)(QZ, "detached")) || void 0 === fZ ? void 0 : fZ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const bh = dh(hh);
+       return function(hh) {
+         hh < 1028 || (Ih[hh] = Jh, Jh = hh)
+       }(hh), bh
+     }
+     let gh = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     gh.decode();
+     const Fh = 2146435072;
+     let sh = 0;
+     const qh = new TextEncoder;
+     "encodeInto" in qh || (qh.encodeInto = function(hh, bh) {
+       const Bh = qh.encode(hh);
+       return bh.set(Bh), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L399-L405) · [Before (L386-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L386-L396)

```diff
-       let fZ = "[object Object]";
-       try {
-         fZ = String(ZZ)
-       } catch {}
-       if ("[object Object]" !== fZ) return fZ;
-       try {
-         var QZ, aZ;
-         return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
-       } catch {
-         return fZ
-       }
+       if (void 0 !== Dh) return Dh;
+       void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+         module: hh
+       } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const bh = fh();
+       hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
+       return eh(new WebAssembly.Instance(hh, bh), hh)
```

#### 26. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L407-L421) · [Before (L398-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L398-L406)

```diff
-   },
-   42033: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       var sZ = self || window;
-       try {
-         try {
-           var GZ;
-           try {
-             GZ = new sZ.Blob([ZZ])
+     async function yh(hh) {
+       if (void 0 !== Dh) return Dh;
+       void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
+         module_or_path: hh
+       } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const bh = fh();
+       ("string" === typeof hh || "function" === typeof Request && hh instanceof Request || "function" === typeof URL && hh instanceof URL) && (hh = fetch(hh));
+       const {
+         instance: Bh,
+         module: xh
+       } = await async function(hh, bh) {
+         if ("function" === typeof Response && hh instanceof Response) {
+           if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(hh, bh)
```

#### 27. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L423-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L423-L432) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L408)

```diff
-             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+             if (! function(hh) {
+                 switch (hh) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(hh.type) || "application/wasm" === hh.headers.get("Content-Type")) throw Bh;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bh)
```

#### 28. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L434-L441) · [Before (L410-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L410-L415)

```diff
-           var pZ = sZ.URL || sZ.webkitURL,
-             yZ = pZ.createObjectURL(GZ),
-             rZ = new sZ[fZ](yZ, QZ);
-           return pZ.revokeObjectURL(yZ), rZ
-         } catch (NZ) {
-           return new sZ[fZ]("data:application/javascript,".concat(encodeURIComponent(ZZ)), QZ)
+           const xh = await hh.arrayBuffer();
+           return await WebAssembly.instantiate(xh, bh)
+         } {
+           const Bh = await WebAssembly.instantiate(hh, bh);
+           return Bh instanceof WebAssembly.Instance ? {
+             instance: Bh,
+             module: hh
+           } : Bh
```

#### 29. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L443-L453) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L417-L419)

```diff
-       } catch (NZ) {
-         if (!aZ) throw Error("Inline worker is not supported");
-         return new sZ[fZ](aZ, QZ)
+       }(await hh, bh);
+       return eh(Bh, xh)
+     }
+     var Ph = Bh(4039),
+       rh = Bh(10888);
+     class Uh extends Error {
+       stage;
+       constructor(hh, bh) {
+         super((0, Ph.B)(hh, bh), {
+           cause: bh
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = hh
```

#### 30. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L456-L457) · [Before (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L422-L434)

```diff
-   },
-   42068: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_textures_bg.1aff270cd19257971095.wasm"
-   },
-   42060: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       h: () => NZ,
-       i: () => gZ,
-       l: () => GZ
-     });
-     var aZ = QZ(3432);
-     let sZ = null;
+     let Ah = null,
+       Mh = null;
```

#### 31. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L460-L465) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L437-L443)

```diff
-       if (null === sZ) {
-         const ZZ = (0, aZ.i)((ZZ => {
-           ZZ()
-         }));
-         sZ = {
-           core: ZZ,
-           optional: ZZ
+       return Ah ? Promise.resolve(Ah) : (Mh || (Mh = async function() {
+         let hh;
+         try {
+           hh = await (0, Ph.F)(new Bh.U(Bh(10892)), (0, rh.c)("bloxd_wasm_shader_pack", "optional"))
+         } catch (bh) {
+           throw new Uh((0, Ph.L)(bh), bh)
```

#### 32. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L467-L477) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L445)

```diff
-       }
+         try {
+           await yh({
+             module_or_path: hh
+           })
+         } catch (bh) {
+           throw new Uh("instantiate", bh)
+         }
+         return Ah = xh, Ah
+       }(), Mh.then(void 0, (() => {
+         Mh = null
+       }))), Mh)
```

#### 33. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L482-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L482-L492) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L449-L454)

```diff
-       return (0, aZ.i)((fZ => {
-         const QZ = () => {
-           fZ()
-         };
-         (0, aZ.q)(ZZ, QZ, QZ)
-       }))
+       let [bh, Bh, xh, Vh] = hh;
+       const kh = {
+         file: bh,
+         line: Bh,
+         message: xh
+       };
+       return Vh && (kh.variants = Vh.map(uh.j)), kh
+     }
+ 
+     function bb(hh) {
+       return JSON.parse(hh).map(hb)
```

#### 34. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L496-L497) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L458-L468)

```diff
-       return (0, aZ.i)(((QZ, sZ) => {
-         const GZ = () => {
-           let ZZ;
-           try {
-             ZZ = fZ()
-           } catch (GZ) {
-             return void sZ(GZ)
-           }(0, aZ.q)(ZZ, QZ, sZ)
-         };
-         (0, aZ.q)(ZZ, GZ, GZ)
-       }))
+       if (!Number.isInteger(hh) || hh < 0 || hh > 4294967295) throw new Error(`${bh} ${hh} is not a whole number from 0 to 4294967295`);
+       return hh
```

#### 35. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L501-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L501-L513) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L472-L474)

```diff
-       if (null === sZ) return ZZ();
-       const fZ = yZ(sZ.core, ZZ);
-       return sZ.core = pZ(fZ), fZ
+       return [hh.named.map((hh => hh.name)), Uint32Array.from(hh.named, (hh => Bb(hh.id, "Texture ID")))]
+     }
+     const Vb = new WeakMap;
+     const kb = new WeakMap,
+       Ob = new WeakSet;
+ 
+     function vb(hh, bh) {
+       if (Ob.has(hh)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return bh()
+       } catch (Bh) {
+         throw Bh instanceof WebAssembly.RuntimeError && Ob.add(hh), Bh
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L517-L536) · [Before (L478-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L478-L492)

```diff
-       if (null === sZ) return ZZ();
-       const fZ = sZ.optional,
-         QZ = yZ((0, aZ.i)((ZZ => {
-           const QZ = () => {
-               ZZ()
-             },
-             GZ = () => {
-               (0, aZ.q)((0, aZ.i)((ZZ => {
-                 const fZ = () => {
-                   const QZ = sZ?.core;
-                   if (void 0 === QZ) return void ZZ();
-                   const GZ = () => {
-                     sZ?.core === QZ ? ZZ() : fZ()
-                   };
-                   (0, aZ.q)(QZ, GZ, GZ)
+       let bh = kb.get(hh);
+       if (!bh) {
+         let Bh, xh;
+         bh = {
+           rG: (bh, Bh) => vb(hh, (() => function(hh, bh, Bh) {
+             const xh = hh.rG(bh.map((hh => hh.path)), bh.map((hh => hh.source)), ...xb(Bh), Bh.aliases.map((hh => hh.name)), Bh.aliases.map((hh => hh.texture)), Bh.aliases.map((hh => hh.kind)));
+             let Vh = !1;
+             try {
+               const hh = xh.validationModuleCodes,
+                 bh = Array.from(xh.validationModuleKeys, ((bh, Bh) => ({
+                   key: (0, uh.j)(bh),
+                   code: hh[Bh]
+                 }))),
+                 Bh = {
+                   errors: bb(xh.oBh),
+                   offInStrict: bb(xh.WBh),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L538-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L538-L579) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L494-L499)

```diff
-                 fZ()
-               })), QZ, QZ)
-             };
-           (0, aZ.q)(fZ, GZ, GZ)
-         })), ZZ);
-       return sZ.optional = pZ(QZ), QZ
+               return bh.forEach(((hh, bh) => {
+                 Vb.set(hh, {
+                   pack: xh,
+                   index: bh
+                 })
+               })), Vh = bh.length > 0, Bh
+             } finally {
+               Vh || xh.free()
+             }
+           }(hh, bh, Bh))),
+           mapValidationMessage: (bh, Bh) => {
+             const xh = Vb.get(bh);
+             if (!xh) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return hb(JSON.parse(vb(hh, (() => xh.pack.mapValidationMessage(xh.index, Bh.lineNum, Bh.linePos, Bh.message, Bh.type)))))
+           },
+           uG: bh => vb(hh, (() => function(hh, bh) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L588-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L588-L606) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L503)

```diff
-       return null !== sZ
+       return Tb ??= async function() {
+         if ("undefined" === typeof WebAssembly) return tb("unsupported", "This browser has no WebAssembly"), null;
+         const hh = (0, ob.d)().then((() => !0), (hh => (console.error("Could not load the shader pack textures, so shader packs can't run", hh), !1)));
+         try {
+           await (0, nb.m)();
+           const bh = await async function() {
+             let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eh;
+             return Zb(await hh())
+           }();
+           return await hh ? bh : null
+         } catch (bh) {
+           const hh = bh instanceof Error ? bh.message : String(bh);
+           return tb(Rb.b[bh instanceof Uh ? bh.stage : "instantiate"], hh), null
+         }
+       }(), Tb
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L609-L612) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L506)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10892: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_shader_pack_bg.332f561c34898a1efbd5.wasm"
+   },
+   10888: (hh, bh, Bh) => {
```

#### 40. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L614) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L508)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 41. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L616) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L510)

```diff
-     var aZ = QZ(3420);
+     var xh = Bh(4039);
```

#### 42. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L618-L629) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L512-L523)

```diff
-       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
-       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
-       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
-       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
-       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
-       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
-       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
-       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
-       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
-       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
-       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
-       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
+       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
+       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
+       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
+       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
+       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
+       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
+       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
+       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
+       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
+       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
+       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
+       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
```

#### 43. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L631) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L525)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 44. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L638) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L532)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 45. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L641) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L535)

```diff
-           (0, GZ.p)(ZZ, "reload")
+           (0, kh.j)(hh, "reload")
```

#### 46. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L538` → after: `L644-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L644-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/203.js#L644-L768) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/203.js#L538)

```diff
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
+     }
+   },
+   10897: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => dh,
+       f: () => Ih,
+       h: () => Qh,
+       j: () => Yh
+     });
+     var xh = Bh(6322);
+     const Vh = 8,
+       kh = 3,
+       Oh = 1,
+       vh = 2,
+       Zh = 4,
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L2)

```diff
- export const ids = [204];
+ export const ids = [204, 304];
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L4-L7)

```diff
-   44566: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       e: () => rZ
+   41994: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CAPPED_COUNTS_VISIT_CAP: () => kh,
+       reportCappedWasmFailure: () => Zh,
+       reportUncappedWasmFailure: () => vh,
+       reportWasmCrash: () => Vh,
+       reportWasmFailure: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L9-L12)

```diff
-     var aZ = QZ(42060),
-       sZ = QZ(44573),
-       GZ = QZ(6344),
-       pZ = QZ(3180);
+     var xh = Bh(2419);
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L14-L15)

```diff
-     function yZ() {
-       (0, pZ.l)() && (0, aZ.l)()
+     function Vh(hh) {
+       (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L19-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L18-L19)

```diff
-     function rZ() {
-       (0, GZ.h)() && (0, sZ.l)()
+     function Oh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
+         context: Vh
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L24-L27) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L21-L36)

```diff
-   },
-   44594: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => NZ,
-       g: () => gZ
-     });
-     var aZ = QZ(44596),
-       sZ = QZ(44553),
-       GZ = QZ(7313),
-       pZ = QZ(1003),
-       yZ = QZ(42321),
-       rZ = QZ(44566);
-     async function NZ(ZZ, fZ) {
-       return await Promise.all([(0, GZ.k)(void 0, !0), (0, pZ.m)()]), (0, rZ.c)(), (0, rZ.e)(), (0, aZ.q)(ZZ, sZ.f, {
-         ...fZ,
-         memoryMaximumBytes: (0, yZ.k)()
+ 
+     function vh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
+         context: Vh
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L30-L34) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L39-L40)

```diff
-     async function gZ() {
-       return await (0, GZ.k)(void 0, !0), (0, aZ.u)((0, yZ.k)())
+ 
+     function Zh(hh, bh, Bh, Vh) {
+       (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
+         context: Vh
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L37-L39) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L43-L58)

```diff
-   44559: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_models_bg.47c415bea4ea461bbb0a.wasm"
-   },
-   44556: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/bloxd_wasm_workers_bg.05e988c4aaac3e2e8aec.wasm"
-   },
-   44596: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => zZ,
-       g: () => JZ,
-       k: () => WZ,
-       l: () => uZ,
-       o: () => bZ,
-       q: () => qZ,
-       s: () => hZ,
-       u: () => nZ
+   41988: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       WasmTextureWorker: () => Yh
```

#### 9. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L41-L44) · [Before (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L60-L76)

```diff
-     var aZ = QZ(3416),
-       sZ = QZ(3432),
-       GZ = QZ(42060),
-       pZ = QZ(10848),
-       yZ = QZ(8099),
-       rZ = QZ(44573);
-     let NZ = null,
-       gZ = !1;
-     const IZ = new Map,
-       CZ = new Map;
-     let KZ = null;
- 
-     function vZ(ZZ) {
-       const fZ = fZ => ZZ.filter((ZZ => IZ.get(ZZ)?.state === fZ)).length,
-         QZ = fZ("compiled");
-       return QZ > 0 && QZ === ZZ.length ? "compiled" : QZ + fZ("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var xh = Bh(402),
+       Vh = Bh(6689),
+       kh = Bh(41990),
+       Oh = Bh.n(kh);
```

#### 10. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L47) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L79-L87)

```diff
-       return KZ ?? vZ([...IZ.keys()])
-     }
- 
-     function qZ(ZZ, fZ, QZ) {
-       if (null === NZ) NZ = cZ(ZZ, fZ, QZ?.memoryMaximumBytes);
-       else if (function(ZZ, fZ, QZ) {
-           fZ !== ZZ.build ? console.warn(`Bloxd wasm: ${fZ.name} was asked for after ${ZZ.build.name} started loading, which this thread keeps`) : QZ.name !== ZZ.workers.name && console.warn(`Bloxd wasm: ${QZ.name} was asked for workers after ${ZZ.workers.name}, which this thread … [truncated]
-         }(NZ, ZZ, fZ), NZ.recycled && null !== NZ.ZC.compiled) return NZ = oZ(NZ.build, NZ.workers, NZ.ZC.compiled, QZ?.memoryMaximumBytes ?? NZ.memoryMaximumBytes), NZ.loaded;
-       return QZ?.reloadFailedDownload && !gZ && (0, aZ.X)() && (gZ = !0, NZ = cZ(NZ.build, NZ.workers, NZ.memoryMaximumBytes)), NZ.loaded
+       return Oh()('(()=>{var hh={d:(bh,Bh)=>{for(var xh in Bh)hh.o(Bh,xh)&&!hh.o(bh,xh)&&Object.defineProperty(bh,xh,{enumerable:!0,get:Bh[xh]})},o:(hh,bh)=>Object.prototype.hasOwnProperty.call(hh,bh),r:hh=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(h … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L55-L61) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L91)

```diff
-       return null !== NZ && !NZ.recycled && null !== NZ.ZC.compiled && "ready" === (0, aZ.v)() && (0, aZ.h)() === NZ.build && "function" === typeof NZ.build.bindings.YK
+       return oh ??= (async () => (0, Rh.c)((() => (0, Zh.F)(new URL(new URL(new Bh.U(Bh(42011)).href, globalThis.location?.href).href), (0, nh.c)("bloxd_wasm_textures", "optional")))))().catch((hh => {
+         throw function(hh, bh) {
+           return new Error(`${hh}: ${bh instanceof Error?`${bh.name}: ${bh.message}`:String(bh)}`, {
+             cause: bh
+           })
+         }((0, Zh.L)(hh), hh)
+       })), oh
```

#### 12. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L69) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L95-L101)

```diff
-       return !(null === NZ || !zZ()) && (NZ.build.bindings.YK(), (0, aZ.$)(), CZ.clear(), NZ = {
-         ...NZ,
-         loaded: (0, sZ.i)((ZZ => {
-           ZZ(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L75-L76) · [Before (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L104-L121)

```diff
-     function oZ(ZZ, fZ, QZ, sZ) {
-       const GZ = (0, aZ.C)((() => ((0, yZ.q)(), CZ.clear(), CZ.set(ZZ.name, {
-         path: "ZC",
-         ms: 0
-       }), CZ.set(fZ.name, {
-         path: "ZC",
-         ms: 0
-       }), Promise.resolve(QZ))), ZZ, sZ);
-       return {
-         build: ZZ,
-         workers: fZ,
-         memoryMaximumBytes: sZ,
-         loaded: GZ,
-         ZC: {
-           compiled: QZ
-         },
- ... (2 more removed lines; see GitHub link above)
+     function mh(hh) {
+       return "" === hh ? [] : hh.split("\0")
```

#### 14. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L80-L81) · [Before (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L125-L136)

```diff
-       if (null === NZ) return (0, sZ.i)((ZZ => {
-         ZZ(!1)
-       }));
-       if (!NZ.recycled && (0, aZ.V)()) {
-         const {
-           build: fZ,
-           workers: QZ,
-           ZC: aZ
-         } = NZ, sZ = ZZ ?? NZ.memoryMaximumBytes;
-         NZ = null === aZ.compiled ? cZ(fZ, QZ, sZ) : oZ(fZ, QZ, aZ.compiled, sZ)
-       }
-       return NZ.loaded
+       if ("" !== hh)
+         for (const bh of hh.split("\n")) console.error(bh)
```

#### 15. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L84-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L84-L117) · [Before (L139-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L139-L156)

```diff
-     function JZ(ZZ, fZ, QZ) {
-       if (null !== NZ) return (0, sZ.g)([]);
-       const aZ = ZZ.filter((ZZ => !IZ.has(ZZ.name))).map((ZZ => {
-         const aZ = new AbortController,
-           yZ = () => {
-             gZ.downloaded = !1, null !== NZ && aZ.abort()
-           },
-           gZ = {
-             compiled: (0, GZ.d)((() => (0, rZ.e)(ZZ, (0, pZ.e)(ZZ.name, "ahead"), {
-               priority: fZ,
-               GZ: aZ.signal,
-               onProgress: QZ,
-               onDownloaded: () => {
-                 gZ.downloaded = !0
-               },
-               onRefetch: yZ,
- ... (2 more removed lines; see GitHub link above)
+     function lh(hh, bh) {
+       return async function(hh, bh) {
+         const Bh = Object.keys(hh),
+           xh = [],
+           Vh = new Map,
+           kh = new Uint32Array(Bh.length);
+         for (const [Oh, vh] of Bh.entries()) {
+           const {
+             url: bh
+           } = hh[vh];
+           Vh.has(bh) || (Vh.set(bh, xh.length), xh.push(bh)), kh[Oh] = Vh.get(bh)
+         }
+         return {
+           sources: await bh(xh),
+           names: Bh.join("\0"),
+           sourceOfName: kh
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L119-L129) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L158-L171)

```diff
-             }))),
-             cancel: aZ,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return IZ.set(ZZ.name, gZ), (0, sZ.i)((fZ => {
-           (0, sZ.q)(gZ.compiled, (() => {
-             gZ.downloaded = !0, gZ.state = "compiled", fZ()
-           }), (QZ => {
-             gZ.state = "failed", aZ.signal.aborted || console.warn(`Bloxd wasm: ${ZZ.name}'s compile ahead of the load failed: the load compiles it afresh`, QZ), fZ()
-           }))
-         }))
-       }));
-       return (0, sZ.g)(aZ)
+             })));
+             return new Map(bh)
+           } finally {
+             bh.removeEventListener("abort", xh)
+           }
+         }(hh.filter((hh => !hh.startsWith("data:"))), bh);
+         return Promise.all(hh.map((hh => {
+           var bh;
+           return (0, Kh.g)(null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : hh)
+         })))
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L132-L134) · [Before (L174-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L174-L202)

```diff
-     function cZ(ZZ, fZ, QZ) {
-       KZ ??= vZ(fZ.name === ZZ.name ? [ZZ.name] : [ZZ.name, fZ.name]);
-       const GZ = {
-           compiled: null
-         },
-         pZ = (0, aZ.C)((async () => {
-           (0, yZ.q)(), CZ.clear();
-           const QZ = AZ(ZZ),
-             aZ = fZ.name === ZZ.name ? QZ : AZ(fZ);
-           for (const {
-               cancel: ZZ
-             }
-             of IZ.values()) ZZ.abort();
-           IZ.clear(), await (0, sZ.g)([QZ, aZ]);
-           const pZ = await QZ,
-             rZ = await aZ;
- ... (13 more removed lines; see GitHub link above)
+     function Ch(hh, bh) {
+       const Bh = fh.o.from(hh, bh ? fh.m.Optional : fh.m.Error);
+       return Bh.code !== fh.m.Fetch && Bh.code !== fh.m.Error && (0, Hh.c)(Bh.message), Bh
```

#### 18. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L138) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L206)

```diff
-       return CZ.get(ZZ)
+       return hh.message ? new Error(`the texture worker failed: ${hh.message}`) : new fh.o(fh.m.Load, "the texture worker failed to start")
```

#### 19. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L140-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L140-L312) · [Before (L208-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L208-L224)

```diff
- 
-     function AZ(ZZ) {
-       let fZ = performance.now();
-       const QZ = IZ.get(ZZ.name);
-       IZ.delete(ZZ.name);
-       const aZ = !0 === QZ?.downloaded ? QZ : void 0;
-       return void 0 !== QZ && void 0 === aZ && QZ.cancel.abort(), (0, sZ.i)(((QZ, pZ) => {
-         const yZ = (aZ, sZ) => {
-             CZ.set(ZZ.name, {
-               path: sZ,
-               ms: performance.now() - fZ
-             }), QZ(aZ)
-           },
-           rZ = () => {
-             (0, sZ.q)(SZ(ZZ, "load", {}, (() => {
-               (0, GZ.i)() && (fZ = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class Yh {
+       constructor(hh) {
+         this.worker = hh, this.failure = void 0, this.abandonStep = null, hh.addEventListener("error", (hh => {
+           hh.preventDefault(), this.failure ??= ih(hh)
+         }))
+       }
+       static async generateRequired(hh, bh, Bh, kh) {
+         let Oh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fh.b,
+           Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const Rh = function() {
+           if (th()) return "this browser has no WebAssembly";
+           const hh = (0, Th.l)();
+           return "compile" === hh || "instantiate" === hh ? `the core wasm didn't load here (${(0,Th.d)()})` : null
+         }();
+         if (null !== Rh) throw Ch(new fh.o(fh.m.Load, Rh), !1);
+         let nh;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L314-L315) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L226-L227)

```diff
-                 module: fZ,
-                 path: QZ
+                 reason: Bh,
+                 stack: xh
```

#### 21. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L317-L324) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L229-L230)

```diff
-               yZ(fZ, QZ)
-             }), pZ)
+               const Vh = new Error(Qh(Bh, bh));
+               void 0 !== xh && (Vh.stack = xh);
+               return Vh
+             }(Rh, Oh)) : Rh.type !== hh.type ? Vh(new Error(`the texture worker answered ${Rh.type} to ${hh.type}`)) : xh(Rh))
+           }, this.worker.onerror = hh => {
+             Zh(), Vh(ih(hh))
+           }, this.worker.onmessageerror = () => {
+             Zh(), Vh(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L232-L243` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L326-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L326-L336) · [Before (L232-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L232-L243)

```diff
-         void 0 === aZ ? rZ() : (0, sZ.q)(aZ.compiled, (ZZ => {
-           yZ(ZZ, "ahead")
-         }), rZ)
-       }))
-     }
-     async function WZ(ZZ, fZ) {
-       const {
-         module: QZ
-       } = await SZ(ZZ, "optional", {
-         retries: fZ
-       });
-       return QZ
+           try {
+             this.worker.postMessage(hh, bh), vh = (0, fh.s)((() => {
+               Zh();
+               const bh = new fh.o("required" === hh.type ? `${fh.m.Stalled}${kh}` : fh.m.Optional, Qh("the texture worker stopped responding", Oh));
+               Vh(bh)
+             }))
+           } catch (Rh) {
+             Zh(), Vh(Rh)
+           }
+         }))
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L245-L249` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L338-L340) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L245-L249)

```diff
-     async function SZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         aZ = arguments.length > 3 ? arguments[3] : void 0;
-       const sZ = () => (aZ?.(), (0, rZ.g)(ZZ, (0, pZ.e)(ZZ.name, fZ), QZ));
-       return await ("optional" === fZ ? (0, GZ.h)(sZ) : (0, GZ.d)(sZ))
+ 
+     function Qh(hh, bh) {
+       return bh > 0 ? `${hh}, its module's memory ${Math.round(bh/2**20)} MiB` : hh
```

#### 24. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L252` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L343) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L252)

```diff
-   44553: (ZZ, fZ, QZ) => {
+   41996: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L257-L260` → after: `L349-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L349-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L349-L380) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L257-L260)

```diff
-     const aZ = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new QZ.U(QZ(44556))
+     const xh = 1024,
+       Vh = 1024 * xh;
+ 
+     function kh(hh) {
+       return (hh / Vh).toFixed(1)
+     }
+   },
+   42001: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       c: () => kh,
+       e: () => Rh
+     });
+     var xh = Bh(6);
+     const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L382-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L382-L419) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L262-L266)

```diff
-     };
-     const sZ = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new QZ.U(QZ(44559))
+     }
+     const Zh = 500;
+ 
+     function Rh(hh) {
+       let bh = "[object Object]";
+       try {
+         bh = String(hh)
+       } catch {}
+       if ("[object Object]" !== bh) return bh;
+       try {
+         var Bh, xh;
+         return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
+       } catch {
+         return bh
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L423-L426) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L270)

```diff
-   42060: (ZZ, fZ, QZ) => {
+   42011: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/bloxd_wasm_textures_bg.f9d66138d35e0f927900.wasm"
+   },
+   42003: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L273-L275` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L430-L431) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L273-L275)

```diff
-       h: () => NZ,
-       i: () => gZ,
-       l: () => GZ
+       f: () => nh,
+       g: () => kh
```

#### 29. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L433) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L277)

```diff
-     var aZ = QZ(3432);
+     var xh = Bh(4049);
```

#### 30. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L438) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L282)

```diff
-         const ZZ = (0, aZ.i)((ZZ => {
+         const hh = (0, xh.h)((hh => {
```

#### 31. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L449) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L293)

```diff
-       return (0, aZ.i)((fZ => {
+       return (0, xh.h)((bh => {
```

#### 32. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L297` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L453) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L297)

```diff
-         (0, aZ.q)(ZZ, QZ, QZ)
+         (0, xh.u)(hh, Bh, Bh)
```

#### 33. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L458) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L302)

```diff
-       return (0, aZ.i)(((QZ, sZ) => {
+       return (0, xh.h)(((Bh, Vh) => {
```

#### 34. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L309` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L465) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L309)

```diff
-           }(0, aZ.q)(ZZ, QZ, sZ)
+           }(0, xh.u)(hh, Bh, Vh)
```

#### 35. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L311` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L467) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L311)

```diff
-         (0, aZ.q)(ZZ, GZ, GZ)
+         (0, xh.u)(hh, kh, kh)
```

#### 36. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L480) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L324)

```diff
-         QZ = yZ((0, aZ.i)((ZZ => {
+         Bh = vh((0, xh.h)((hh => {
```

#### 37. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L485) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L329)

```diff
-               (0, aZ.q)((0, aZ.i)((ZZ => {
+               (0, xh.u)((0, xh.h)((hh => {
```

#### 38. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L336` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L492) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L336)

```diff
-                   (0, aZ.q)(QZ, GZ, GZ)
+                   (0, xh.u)(Bh, kh, kh)
```

#### 39. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L341` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L497) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L341)

```diff
-           (0, aZ.q)(fZ, GZ, GZ)
+           (0, xh.u)(bh, kh, kh)
```

#### 40. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L506) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L350)

```diff
-   10848: (ZZ, fZ, QZ) => {
+   10888: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L508) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L352)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 42. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L510) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L354)

```diff
-     var aZ = QZ(3420);
+     var xh = Bh(4039);
```

#### 43. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L512-L523) · [Before (L356-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L356-L367)

```diff
-       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
-       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
-       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
-       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
-       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
-       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
-       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
-       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
-       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
-       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
-       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
-       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
+       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
+       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
+       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
+       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
+       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
+       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
+       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
+       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
+       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
+       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
+       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
+       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
```

#### 44. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L525) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L369)

```diff
-     var GZ = QZ(8099);
+     var kh = Bh(8124);
```

#### 45. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L532) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L376)

```diff
-           (0, GZ.p)(ZZ, fZ)
+           (0, kh.j)(hh, bh)
```

#### 46. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L379-L568` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L535) · [Before (L379-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L379-L568)

```diff
-           (0, GZ.p)(ZZ, "reload")
-         }
-       };
-       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
-     }
-   },
-   44579: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => gZ,
-       e: () => IZ,
-       f: () => NZ,
-       j: () => rZ
-     });
-     var aZ = QZ(3425),
-       sZ = QZ(3420),
-       GZ = QZ(44588);
- ... (174 more removed lines; see GitHub link above)
+           (0, kh.j)(hh, "reload")
```

#### 47. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L733-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/204.js#L538) · [Before (L733-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/204.js#L733-L922)

```diff
-       let eZ = !1;
-       QZ.addEventListener("abort", (() => {
-         eZ && oZ.markWorkerFailed(), LZ(new Error(`${ZZ} stalled`))
-       }), {
-         once: !0
-       }), (0, GZ.q)(CZ, (() => {}), LZ);
-       try {
-         let rZ;
-         try {
-           rZ = await fetch(ZZ, {
-             signal: QZ
-           })
-         } catch (dZ) {
-           throw new Error(`Fetching ${ZZ} failed: ${(0,aZ.h)(dZ)}`)
-         }
-         const {
- ... (174 more removed lines; see GitHub link above)
+       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L4-L456) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   44495: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       d: () => Zh
+     });
+     var xh = Bh(42003),
+       Vh = Bh(44504),
+       kh = Bh(6402),
+       Oh = Bh(3171);
+ 
+     function vh() {
+       (0, Oh.j)() && (0, xh.g)()
+     }
+ 
+     function Zh() {
+       (0, kh.l)() && (0, Vh.m)()
+ ... (437 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L7` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L459-L462) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/205.js#L7)

```diff
-       shaderPackTextures: () => yZ
+       g: () => th,
+       h: () => Th,
+       l: () => Wh,
+       n: () => fh
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L9-L26` → after: `L464-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L464-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/205.js#L464-L922) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/205.js#L9-L26)

```diff
-     var aZ = QZ(8604);
-     let sZ = null,
-       GZ = null;
- 
-     function pZ() {
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: fZ,
-           textureNameToIndex: QZ,
-           textureAnimationData: GZ
-         } = ZZ;
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
-       })), GZ
-     }
- 
-     function yZ() {
- ... (2 more removed lines; see GitHub link above)
+     const xh = "bloxd-wasmDownloaded",
+       Vh = "bloxd-wasmFilled",
+       kh = 12;
+ 
+     function Oh(hh) {
+       return hh.pathname.slice(hh.pathname.lastIndexOf("/") + 1)
+     }
+ 
+     function vh(hh) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const bh = JSON.parse(localStorage.getItem(hh) ?? "[]");
+         return Array.isArray(bh) ? bh.filter((hh => "string" === typeof hh)) : []
+       } catch (bh) {
+         return console.warn(`Bloxd wasm: the record ${hh} could not be read: taking it as empty`, bh), null
+       }
+ ... (443 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [205, 206, 209];
+ export const ids = [206];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L4) · [Before (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L4-L180)

```diff
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
- ... (161 more removed lines; see GitHub link above)
+   10894: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L6) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L182)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L9) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L185)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L14) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L190)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L20) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/206.js#L196)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/207.js#L2)

```diff
- export const ids = [207];
+ export const ids = [206, 207, 210];
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L4-L180) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10866: (ZZ, fZ, QZ) => {
+   10913: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L9` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L183) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/207.js#L8-L9)

```diff
-       e: () => AZ,
-       g: () => bZ
+       shaderPackTextures: () => vh
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L11-L33` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L185-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L185-L201) · [Before (L11-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/207.js#L11-L33)

```diff
-     var aZ = QZ(6282);
-     const sZ = 8,
-       GZ = 3,
-       pZ = 1,
-       yZ = 2,
-       rZ = 4,
-       NZ = 8,
-       gZ = 16,
-       IZ = 32,
-       CZ = 64,
-       KZ = 128,
-       vZ = 256,
-       uZ = 512,
-       qZ = 1024,
-       zZ = 2048,
-       hZ = 16384,
- ... (7 more removed lines; see GitHub link above)
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
+ 
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       })), kh
+     }
+ 
+     function vh() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L4-L247) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   55026: (ZZ, fZ, QZ) => {
+   10897: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => dh,
+       f: () => Ih,
+       h: () => Qh,
+       j: () => Yh
+     });
+     var xh = Bh(6322);
+     const Vh = 8,
+       kh = 3,
+       Oh = 1,
+       vh = 2,
+       Zh = 4,
+       Rh = 8,
+       nh = 16,
+       oh = 32,
+ ... (228 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L6-L8` → after: `L249-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L249-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L249-L280) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/208.js#L6-L8)

```diff
-       compilePagePack: () => gZ,
-       prefetchCompiler: () => rZ,
-       reconcileHint: () => NZ
+       SHADER_PACK_BUILT_IN_PRESETS: () => Vh.c,
+       SHADER_PACK_INPUTS_BINDING: () => Oh.e,
+       SHADER_PACK_INPUTS_GROUP: () => Oh.g,
+       SHADER_PACK_INPUTS_SIZE: () => Oh.j,
+       SHADER_PACK_INPUTS_VAR: () => Oh.k,
+       SHADER_PACK_MODES: () => Oh.n,
+       SHADER_PACK_NOISE_BINDINGS: () => Oh.r,
+       SHADER_PACK_NOISE_SIZE: () => Oh.s,
+       SHADER_PACK_PROGRAMS: () => xh.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Oh.v,
+       SHADER_PACK_SKY_BINDINGS: () => Oh.z,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Oh.C,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Oh.D,
+       SHADER_PACK_TEXTURES_BINDING: () => Oh.H,
+       SKY_ACCESSOR: () => xh.e,
+       SKY_DEFAULT_ACCESSOR: () => xh.g,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L170` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L282-L285) · [Before (L10-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/208.js#L10-L170)

```diff
-     var aZ = QZ(10843),
-       sZ = QZ(10893),
-       GZ = QZ(10859),
-       pZ = QZ(10875),
-       yZ = QZ(10884);
- 
-     function rZ() {
-       (0, aZ.loadPageShaderPackCompiler)()
-     }
-     async function NZ() {
-       const ZZ = await (0, aZ.loadPageShaderPackCompiler)();
-       await (ZZ ? (0, sZ.reconcileStoredShaderPackHint)(ZZ) : (0, sZ.forgetShaderPackActiveHint)())
-     }
-     async function gZ(ZZ) {
-       var fZ;
-       const QZ = await (0, aZ.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var xh = Bh(6322),
+       Vh = Bh(6316),
+       kh = Bh(10897),
+       Oh = Bh(42427)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   10893: (ZZ, fZ, QZ) => {
+   55163: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L6-L8) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/209.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
-       storedShaderPackFiles: () => vZ,
-       switchShaderPack: () => hZ,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => nh,
+       prefetchCompiler: () => Zh,
+       reconcileHint: () => Rh
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L24-L33` → after: `L10-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L10-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L10-L159) · [Before (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/209.js#L24-L33)

```diff
-     var aZ = QZ(8604),
-       sZ = QZ(8598),
-       GZ = QZ(34),
-       pZ = QZ(6268),
-       yZ = QZ(1093),
-       rZ = QZ(6233),
-       NZ = QZ(10897),
-       gZ = QZ(10859);
-     const IZ = "shaderPackOwn";
-     let CZ = null;
+     var xh = Bh(10883),
+       Vh = Bh(10913),
+       kh = Bh(10894),
+       Oh = Bh(10905),
+       vh = Bh(10911);
+ 
+     function Zh() {
+       (0, xh.loadPageShaderPackCompiler)()
+     }
+     async function Rh() {
+       const hh = await (0, xh.loadPageShaderPackCompiler)();
+       await (hh ? (0, Vh.reconcileStoredShaderPackHint)(hh) : (0, Vh.forgetShaderPackActiveHint)())
+     }
+     async function nh(hh) {
+       var bh;
+       const Bh = await (0, xh.loadPageShaderPackCompiler)();
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L37-L42` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L163-L168) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/209.js#L37-L42)

```diff
-         manifest: ZZ.manifest,
-         files: (0, aZ.y)(ZZ.files),
-         validation: fZ,
-         ...QZ && {
-           listing: QZ
-         }
+         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
+         ok: 0 === bh.length,
+         errors: bh.slice(0, Zh),
+         moreErrors: Math.max(0, bh.length - Zh),
+         offInStrict: Bh.offInStrict,
+         warnings: Bh.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L4-L22) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L4-L9)

```diff
-   10927: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ,
-       f: () => bZ,
-       g: () => hZ,
-       i: () => cZ
+   10913: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L11-L24` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L24-L33) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L11-L24)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10935),
-       GZ = QZ(7242),
-       pZ = QZ(1794),
-       yZ = QZ(5467),
-       rZ = QZ(1360),
-       NZ = QZ.n(rZ),
-       gZ = QZ(20),
-       IZ = QZ(2126),
-       CZ = QZ(1782),
-       KZ = QZ(2333),
-       vZ = QZ(10918),
-       uZ = QZ(10958),
-       qZ = QZ(1395);
+     var xh = Bh(8616),
+       Vh = Bh(8612),
+       kh = Bh(34),
+       Oh = Bh(6306),
+       vh = Bh(1052),
+       Zh = Bh(6275),
+       Rh = Bh(10922),
+       nh = Bh(10894);
+     const oh = "shaderPackOwn";
+     let Wh = null;
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L26-L802` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L35-L41) · [Before (L26-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L26-L802)

```diff
-     function zZ(ZZ) {
-       let {
-         label: fZ,
-         onClick: QZ,
-         checked: aZ,
-         circleInfoText: sZ,
-         className: yZ,
-         disabled: rZ,
-         note: gZ
-       } = ZZ;
-       return (0, qZ.jsxs)("div", {
-         "aria-disabled": rZ || void 0,
-         "data-pad-focusable": !0,
-         className: NZ()("SettingBox CheckboxContainer", {
-           [yZ]: yZ,
-           SettingBoxDisabled: rZ
- ... (761 more removed lines; see GitHub link above)
+     function Th(hh, bh, Bh) {
+       return {
+         manifest: hh.manifest,
+         files: (0, xh.t)(hh.files),
+         validation: bh,
+         ...Bh && {
+           listing: Bh
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L808-L839` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L47-L82) · [Before (L808-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L808-L839)

```diff
-       let {
-         packUse: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, bZ.J)(), {
-         webGpuUsable: aZ,
-         inUse: sZ,
-         busy: GZ,
-         errorKey: pZ,
-         use: yZ
-       } = fZ, rZ = (0, wZ.b)(), NZ = sZ && !rZ;
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, MZ.jsxs)(vZ.k, {
-           disabled: !0 !== aZ || sZ || rZ,
- ... (16 more removed lines; see GitHub link above)
+       return Object.keys(hh.files).map((bh => ({
+         path: bh,
+         source: hh.files[bh]
+       })))
+     }
+     let th = Promise.resolve();
+ 
+     function fh(hh) {
+       const bh = th.then(hh);
+       return th = bh.catch((() => {})), bh
+     }
+ 
+     function Xh(hh, bh) {
+       return fh((async () => {
+         const Bh = await ih(hh, bh);
+         return Bh && void 0 === hh.preset && await kh.c.removeItem(oh), Bh
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L843-L914` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L86-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L86-L103) · [Before (L843-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L843-L914)

```diff
-       var ZZ;
-       const {
-         t: fZ
-       } = (0, bZ.J)(), {
-         packId: QZ
-       } = (0, yZ.H)(), {
-         userContext: aZ,
-         isUserContextUpdating: rZ
-       } = (0, nZ.d)(), [NZ, gZ] = (0, pZ.useState)(null), [KZ, uZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(0), cZ = (0, pZ.useRef)(0), {
-         label: AZ,
-         goBack: WZ
-       } = (0, LZ.h)();
-       (0, oZ.c)(WZ), (0, pZ.useEffect)((() => {
-         if (rZ || void 0 === QZ) return;
-         const ZZ = ++cZ.current;
-         uZ(null), JZ.c.getShaderPack(aZ, QZ).then((fZ => {
- ... (56 more removed lines; see GitHub link above)
+       return fh((async () => {
+         await kh.c.removeItem(oh)
+       }))
+     }
+ 
+     function Ch(hh, bh, Bh) {
+       return fh((async () => JSON.stringify(await (0, Rh.e)()) === JSON.stringify(hh) && (null === bh ? (await Yh(), !0) : ih(bh, Bh))))
+     }
+     async function ih(hh, bh) {
+       const Bh = await kh.c.setItem(Rh.d, hh);
+       return Bh && gh(hh, bh), Bh
+     }
+     async function Yh() {
+       await kh.c.removeItem(Rh.d), (0, vh.j)(null)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L918-L936` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L107-L147) · [Before (L918-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L918-L936)

```diff
-       let {
-         item: fZ,
-         favourites: QZ,
-         packUse: aZ
-       } = ZZ;
-       const sZ = QZ.isFavourite(fZ.packId);
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [cZ.featureFlags.settings.canUseShaderPacks && (0, MZ.jsx)(ff, {
-           packUse: aZ
-         }), (0, MZ.jsx)(vZ.u, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             QZ.toggle(fZ.packId)
-           },
-           isLiked: !0 === sZ,
- ... (3 more removed lines; see GitHub link above)
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         return !(null === bh || !hh(bh)) && (await Yh(), !0)
+       }))
+     }
+ 
+     function ph(hh, bh) {
+       return "active" === dh(hh, bh).kind
+     }
+ 
+     function dh(hh, bh) {
+       var Bh;
+       if (null === hh) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L940-L1028` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L151) · [Before (L940-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L940-L1028)

```diff
-       let {
-         item: fZ,
-         ownerPreview: QZ,
-         bloxdhubSlug: aZ,
-         actions: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, bZ.J)(), pZ = (0, hZ.r)(), yZ = null === aZ ? null : (0, rZ.f)(aZ);
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [fZ.description && (0, MZ.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: fZ.description
-         }), (0, MZ.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       return !(0, Vh.k)(hh.manifest.apiVersion)
```

#### 8. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1032-L1057` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L155) · [Before (L1032-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L1032-L1057)

```diff
-       let {
-         label: fZ,
-         time: QZ,
-         now: aZ
-       } = ZZ;
-       const {
-         t: sZ,
-         selectedLanguage: GZ
-       } = (0, bZ.J)(), pZ = new Date(QZ);
-       let yZ = pZ.toLocaleDateString();
-       if (aZ - QZ <= 30 * gZ.e) {
-         const ZZ = (0, bZ.r)(GZ.code, "shaderPackListing:timeAgo");
-         yZ = sZ("shaderPackListing:timeAgo", {
-           time: (0, gZ.W)(ZZ, QZ, aZ)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return Wh ??= hh.Qq((0, nh.shaderPackTextures)()), Wh
```

#### 9. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1076-L1118` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L158-L160) · [Before (L1076-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L1076-L1118)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.useRef)(QZ);
-       sZ.current = QZ, (0, aZ.useEffect)((() => {
-         const QZ = ZZ.current;
-         if (!fZ || null === QZ) return;
-         let aZ = null;
-         const GZ = ZZ => {
-             aZ = null;
-             const fZ = ZZ.touches[0];
-             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
-               x: fZ.clientX,
-               y: fZ.clientY,
-               time: ZZ.timeStamp,
-               target: ZZ.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function Sh(hh, bh) {
+       var Bh;
+       return (null === (Bh = hh.validation) || void 0 === Bh ? void 0 : Bh.headerVersion) !== Jh(bh)
```

#### 10. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1120-L1162` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L162-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L162-L177) · [Before (L1120-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/210.js#L1120-L1162)

```diff
-   },
-   10918: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       i: () => pZ
-     });
-     var aZ = QZ(74);
-     const sZ = new WeakMap,
-       GZ = ZZ => {
-         var fZ;
-         const QZ = ZZ.closest("[data-pad-slider]");
-         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
-       },
-       pZ = (ZZ, fZ) => {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ, (0, aZ.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function ah(hh) {
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         (null !== hh || null !== bh && null !== (0, Oh.o)(bh)) && gh(bh, hh)
+       }))
+     }
+ 
+     function Nh() {
+       return fh((async () => {
+         (0, vh.j)(null)
+       }))
+     }
+ 
+     function gh(hh, bh) {
+       null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L3219` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L4-L3219)

```diff
-   13532: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1509),
-       GZ = QZ(10927),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         note: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), {
- ... (3200 more removed lines; see GitHub link above)
+   10949: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3223-L3224` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L8-L9) · [Before (L3223-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3223-L3224)

```diff
-       g: () => hZ,
-       i: () => cZ
+       i: () => Kh,
+       m: () => Ch
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3226-L3231` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L11-L16) · [Before (L3226-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3226-L3231)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10935),
-       GZ = QZ(7242),
-       pZ = QZ(1794),
-       yZ = QZ(5467),
-       rZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(10954),
+       kh = Bh(7290),
+       Oh = Bh(1815),
+       vh = Bh(5662),
+       Zh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3233-L3239` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L18-L24) · [Before (L3233-L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3233-L3239)

```diff
-       gZ = QZ(20),
-       IZ = QZ(2126),
-       CZ = QZ(1782),
-       KZ = QZ(2333),
-       vZ = QZ(10918),
-       uZ = QZ(10958),
-       qZ = QZ(1395);
+       nh = Bh(19),
+       oh = Bh(2129),
+       Wh = Bh(1804),
+       Th = Bh(2374),
+       Hh = Bh(10945),
+       th = Bh(10981),
+       fh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3275` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L60) · [Before (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3275)

```diff
-               children: (0, qZ.jsx)(pZ.e, {
+               children: (0, fh.jsx)(Oh.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3319` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L104) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3319)

```diff
-         dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
+         Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3322` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L107) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3322)

```diff
-           children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
+           children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3366` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L151) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3366)

```diff
-       return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
+       return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3392` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L177) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3392)

```diff
-         const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
+         const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
```

#### 10. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3442` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L227) · [Before (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3442)

```diff
-       return (0, vZ.i)(WZ, {
+       return (0, Hh.c)(Qh, {
```

#### 11. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3445` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L230) · [Before (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3445)

```diff
-           const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
+           const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
```

#### 12. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3451` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L236) · [Before (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3451)

```diff
-           const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
+           const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
```

#### 13. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3462-L3463` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L247-L248) · [Before (L3462-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3462-L3463)

```diff
-         ...uZ.e,
-         children: (0, qZ.jsx)(sZ.d, {
+         ...th.c,
+         children: (0, fh.jsx)(Vh.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3491-L3502` → after: `L276-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L276-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L276-L805) · [Before (L3491-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3491-L3502)

```diff
-     async function cZ() {
-       const ZZ = CZ.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== gZ.e.get("gameState") || (0, IZ.o)() ? "confirm" : "cancel"
-       });
-       !0 === await ZZ.getResult() && (0, KZ.reloadBloxd)()
+     async function Ch() {
+       const hh = Wh.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== nh.d.get("gameState") || (0, oh.t)() ? "confirm" : "cancel"
+       });
+       !0 === await hh.getResult() && (0, Th.reloadBloxd)()
+     }
+ 
+     function ih(hh) {
+       let {
+ ... (514 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3507-L3512` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L810) · [Before (L3507-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3507-L3512)

```diff
-         label: fZ,
-         options: QZ,
-         value: aZ,
-         onChange: sZ,
-         circleInfoText: GZ,
-         note: rZ
+         packUse: bh
```

#### 16. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3515-L3526` → after: `L822-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L822-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L822-L829) · [Before (L3515-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3515-L3526)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, qZ.jsxs)("div", {
-           className: "SliderText",
-           children: [fZ, GZ && (0, qZ.jsx)(pZ.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: GZ
-           })]
-         }), (0, qZ.jsx)(yZ.d, {
-           ariaLabel: fZ,
-           options: QZ,
-           value: aZ,
-           onChange: sZ
+         className: "ShaderPackUse",
+         children: [(0, Ih.jsxs)(Hh.l, {
+           disabled: !0 !== xh || Vh || Zh,
+           loading: kh,
+           onClick: vh,
+           children: [(0, Ih.jsx)(Qh.b, {
+             name: Rh ? "check" : "download"
+           }), " ", Bh(Rh ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 17. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3528` → after: `L831-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L831-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L831-L883) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3528)

```diff
-           className: "SettingNote",
+           className: "ShaderPackUseNote",
+           children: Bh("shaderPack:pausedOnIos")
+         }), !Zh && !1 === xh && (0, Ih.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: Bh((0, Ah.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), Oh && (0, Ih.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: Bh(Oh)
+         })]
+       })
+     }
+ 
+     function Bb() {
+       var hh;
+       const {
+         t: bh
+ ... (37 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3534` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1061) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3534)

```diff
-   13279: (ZZ, fZ, QZ) => {
+   10981: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3537-L3541` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1064) · [Before (L3537-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3537-L3541)

```diff
-       g: () => qZ,
-       i: () => gZ,
-       k: () => hZ,
-       o: () => oZ,
-       s: () => CZ
+       f: () => oh
```

#### 20. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3543-L3555` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1066-L1069) · [Before (L3543-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3543-L3555)

```diff
-     var aZ = QZ(2237),
-       sZ = QZ(7364);
-     const GZ = ZZ => ZZ >= 56320 && ZZ <= 57343,
-       pZ = ZZ => ZZ >= 55296 && ZZ <= 56319,
-       yZ = (ZZ, fZ) => fZ >= 2 && GZ(ZZ.charCodeAt(fZ - 1)) && pZ(ZZ.charCodeAt(fZ - 2)) ? fZ - 2 : Math.max(0, fZ - 1),
-       rZ = (ZZ, fZ) => {
-         let QZ;
-         var aZ, sZ;
-         return QZ = ZZ.start !== ZZ.end ? fZ < 0 ? ZZ.start : ZZ.end : fZ < 0 ? yZ(ZZ.value, ZZ.start) : (aZ = ZZ.value, (sZ = ZZ.start) + 1 < aZ.length && pZ(aZ.charCodeAt(sZ)) && GZ(aZ.charCodeAt(sZ + 1)) ? sZ + 2 : Math.min(aZ.length, sZ + 1)), {
-           value: ZZ.value,
-           start: QZ,
-           end: QZ
-         }
+     var xh = Bh(52);
+     const Vh = "data-tab-swipe-ignore",
+       kh = {
+         [Vh]: ""
```

#### 21. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3557-L3568` → after: `L1071-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1071-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1071-L1117) · [Before (L3557-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3557-L3568)

```diff
-       NZ = ["text", "search", "url", "email", "tel", "password", "number"],
-       gZ = ZZ => !(!(0, sZ.g)(ZZ) || ZZ.isContentEditable || ZZ.hasAttribute("data-pad-no-osk")) && (ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLInputElement && NZ.includes(ZZ.type)),
-       IZ = ZZ => null !== ZZ.selectionStart,
-       CZ = ZZ => {
-         var fZ, QZ;
-         const {
-           value: aZ
-         } = ZZ;
-         return {
-           value: aZ,
-           start: null !== (fZ = ZZ.selectionStart) && void 0 !== fZ ? fZ : aZ.length,
-           end: null !== (QZ = ZZ.selectionEnd) && void 0 !== QZ ? QZ : aZ.length
+       Oh = 60,
+       vh = 2.5,
+       Zh = 700,
+       Rh = 24,
+       nh = `input, textarea, select, [contenteditable], [${Vh}]`;
+ 
+     function oh(hh, bh, Bh) {
+       const Vh = (0, xh.useRef)(Bh);
+       Vh.current = Bh, (0, xh.useEffect)((() => {
+         const Bh = hh.current;
+         if (!bh || null === Bh) return;
+         let xh = null;
+         const kh = hh => {
+             xh = null;
+             const bh = hh.touches[0];
+             1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3570-L3664` → after: `L1119-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1119-L1120) · [Before (L3570-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3570-L3664)

```diff
-       },
-       KZ = (ZZ, fZ, QZ) => {
-         if (ZZ.readOnly) return;
-         const sZ = ZZ instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
-         Object.getOwnPropertyDescriptor(sZ, "value").set.call(ZZ, fZ.value), IZ(ZZ) && ZZ.setSelectionRange(fZ.start, fZ.end), (0, aZ.f)(ZZ, new InputEvent("input", {
-           bubbles: !0,
-           inputType: QZ
-         }))
-       };
-     let vZ = !1;
-     const uZ = (ZZ, fZ) => !!document.execCommand(ZZ, !1, fZ) || (vZ || (vZ = !0, console.warn(`execCommand("${ZZ}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       qZ = (ZZ, fZ) => {
-         uZ("insertText", fZ) || KZ(ZZ, function(ZZ, fZ) {
-           let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const aZ = ZZ.value.slice(0, ZZ.start),
-             sZ = ZZ.value.slice(ZZ.end);
- ... (79 more removed lines; see GitHub link above)
+       }), [hh, bh])
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3666` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1122) · [Before (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3666)

```diff
-   13270: (ZZ, fZ, QZ) => {
+   10945: (hh, bh, Bh) => {
```

#### 24. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3674-L3813` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1125) · [Before (L3674-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3674-L3813)

```diff
-       f: () => WZ,
-       g: () => JZ,
-       j: () => nZ,
-       l: () => vZ,
-       o: () => uZ,
-       q: () => CZ,
-       u: () => KZ,
-       v: () => AZ,
-       w: () => NZ,
-       z: () => SZ
-     });
-     var aZ = QZ(23),
-       sZ = QZ(2237),
-       GZ = QZ(13274),
-       pZ = QZ(13279),
-       yZ = QZ(3227);
- ... (124 more removed lines; see GitHub link above)
+       c: () => Oh
```

#### 25. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3815` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1127) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3815)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(52);
```

#### 26. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3820` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1132) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3820)

```diff
-         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
+         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
```

#### 27. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3841-L3856` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1153) · [Before (L3841-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3841-L3856)

```diff
-   13466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ() {
-       aZ = performance.now()
-     }
- 
-     function GZ() {
-       return aZ
-     }
-   },
-   13539: (ZZ, fZ, QZ) => {
+   10922: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3859-L3861` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1156) · [Before (L3859-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3859-L3861)

```diff
-       g: () => pZ,
-       h: () => yZ,
-       l: () => rZ
+       e: () => kh
```

#### 29. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3863-L3876` → after: `L1158-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1158-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1158-L1163) · [Before (L3863-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/211.js#L3863-L3876)

```diff
-     var aZ = QZ(23);
-     const sZ = "touchSprintChanged";
-     let GZ = !0;
- 
-     function pZ() {
-       return GZ
-     }
- 
-     function yZ(ZZ) {
-       ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ, ZZ))
-     }
- 
-     function rZ(ZZ, fZ) {
-       return null !== ZZ && null !== fZ && ZZ > fZ
+     var xh = Bh(34);
+     const Vh = "shaderPack";
+     async function kh() {
+       var hh;
+       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L2)

```diff
- export const ids = [212, 294];
+ export const ids = [212];
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L4-L35) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   42557: (ZZ, fZ, QZ) => {
+   13656: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh
+     });
+     var xh = Bh(19),
+       Vh = Bh(1467),
+       kh = Bh(10949),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         note: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L8` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L38) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L8)

```diff
-       g: () => uZ
+       e: () => Zx
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L40-L44) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L10)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1467),
+       Vh = Bh(52),
+       kh = Bh(2610),
+       Oh = Bh(2613),
+       vh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L46-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L46-L185) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L12-L18)

```diff
-       GZ = QZ(4768),
-       pZ = QZ(42574),
-       yZ = QZ(42606),
-       rZ = QZ(1509),
-       NZ = QZ(42560),
-       gZ = QZ(42598),
-       IZ = QZ(1395);
+       Rh = Bh(1546),
+       nh = Bh(1924),
+       oh = Bh(19),
+       Wh = Bh(87),
+       Th = Bh(757),
+       Hh = Bh(10949),
+       th = Bh(4869),
+       fh = Bh(2619),
+       Xh = Bh(2625),
+       Kh = Bh(13648),
+       mh = Bh(13656),
+       wh = Bh(429),
+       lh = Bh(1364);
+     const Ch = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L189-L195) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L22-L23)

```diff
-         achievementKey: fZ,
-         unlockedAt: QZ
+         id: bh,
+         elements: Bh,
+         actionButtons: Vh,
+         keyNames: kh,
+         className: Oh,
+         keepPlace: vh,
+         onHidden: Zh
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L26-L37` → after: `L198-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L198-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L198-L254) · [Before (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L26-L37)

```diff
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
-       if (!yZ || !CZ) return null;
-       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
-       return (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: KZ,
-         children: (0, IZ.jsx)(NZ.d, {
-           scope: yZ.scope,
-           id: yZ.name,
-           locked: !1
+         t: Rh
+       } = (0, xh.D)();
+       if (!sh.h[bh].hide) return (0, lh.jsx)(qh, {
+         className: Oh,
+         keepPlace: vh
+       });
+       const oh = (0, Lh.w)(Bh, bh);
+       return (0, lh.jsx)(nh._, {
+         className: Oh,
+         ariaLabel: Rh(oh ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, sh.w)(bh, Vh, Rh, kh)
+         }),
+         pressed: !oh,
+         onClick: () => {
+           Zh(bh, !oh)
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L45-L46` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L261-L268) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L45-L46)

```diff
-         unlock: QZ,
-         onPick: aZ
+         id: bh,
+         actionButtons: Bh,
+         keyNames: Vh,
+         className: kh,
+         keepPlace: Oh,
+         locked: vh,
+         lockable: Zh,
+         onLocked: Rh
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L50-L59` → after: `L272-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L272-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L272-L288) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L50-L59)

```diff
-       } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
-       if (null !== QZ.achKey && !GZ) return null;
-       const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
-         achievementKey: QZ.achKey,
-         unlockedAt: QZ.achUnlockedAt
-       }) : (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sZ("achievements:secretTitle"),
-         children: (0, IZ.jsx)(vZ, {
-           scope: QZ.achScope
+       } = (0, xh.D)();
+       return Zh || vh ? (0, lh.jsx)(nh._, {
+         className: kh,
+         ariaLabel: oh(vh ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, sh.w)(bh, Bh, oh, Vh)
+         }),
+         pressed: vh,
+         active: vh,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${vh?"unlock":"lock"}:${bh}`
+         },
+         onClick: () => {
+           Rh(bh, !vh)
+         },
+         children: (0, lh.jsx)(Nh.b, {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L61-L68` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L290-L293) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L61-L68)

```diff
-       });
-       return aZ ? (0, IZ.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
-         onClick: aZ,
-         children: yZ
-       }) : yZ
+       }) : (0, lh.jsx)(qh, {
+         className: kh,
+         keepPlace: Oh
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L298-L301) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L73)

```diff
-         scope: fZ
+         className: bh,
+         open: Bh,
+         name: Vh,
+         onToggle: kh
```

#### 12. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L303-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L303-L321) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L75-L79)

```diff
-       return (0, IZ.jsx)(NZ.d, {
-         scope: fZ,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: Oh
+       } = (0, xh.D)();
+       return (0, lh.jsx)(nh._, {
+         className: bh,
+         ariaLabel: Oh(Bh ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: Vh
+         }),
+         pressed: Bh,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: Bh ? "close" : "open"
+         },
+         onClick: () => {
+           kh(!Bh)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L326-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L326-L351) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L84)

```diff
-       return pZ.e.getKnownKeys(ZZ)
+       const bh = hh.closest("[data-hud-row]"),
+         Bh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".HudElementRowName");
+       bh && Bh && function(hh, bh) {
+         var Bh;
+         hh.contains(document.activeElement) && bh.focus({
+           preventScroll: !0
+         }), null === (Bh = (0, Fh.g)()) || void 0 === Bh || Bh.handOverPadFocus(hh, bh)
+       }(bh, Bh)
+     }
+ 
+     function Gh() {
+       const {
+         t: hh
+       } = (0, xh.D)();
+       return (0, lh.jsx)(nh._, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L379-L385) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L89-L92)

```diff
-         showcase: fZ,
-         compact: QZ = !1,
-         showsEmptySlots: aZ = !1,
-         onPick: GZ
+         id: bh,
+         slot: Bh,
+         icon: xh,
+         label: kh,
+         hidden: Oh,
+         className: vh,
+         face: Rh
```

#### 15. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L387-L392) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L94-L97)

```diff
-       const rZ = uZ(fZ);
-       return (0, IZ.jsx)("div", {
-         className: sZ()("AchievementShowcaseBanner", {
-           Compact: QZ
+       const nh = (0, Vh.useRef)(null);
+       return (0, Vh.useLayoutEffect)((() => {
+         Rh && nh.current && (0, nb.o)(nh.current, Rh)
+       }), [Rh]), (0, lh.jsxs)("div", {
+         className: Zh()("TouchKeyHit", `TouchSlot${Bh}`, vh, {
+           HudPreviewGhost: Oh.has(bh)
```

#### 16. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L394-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L394-L407) · [Before (L99-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L99-L124)

```diff
-         children: Array.from({
-           length: aZ ? yZ.c : rZ.length
-         }, ((ZZ, fZ) => {
-           const aZ = fZ < rZ.length ? rZ[fZ] : null,
-             yZ = null === aZ ? null : pZ.e.getDefinition(aZ),
-             NZ = (0, IZ.jsxs)(IZ.Fragment, {
-               children: [null !== aZ && (0, IZ.jsx)(CZ, {
-                 achievementKey: aZ,
-                 unlockedAt: null
-               }), !QZ && yZ && (0, IZ.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: yZ.title
-               })]
-             });
-           return GZ && null !== aZ && yZ ? (0, IZ.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...Wb(bh),
+         children: [Rh && (0, lh.jsx)("div", {
+           ref: nh,
+           className: Zh()("TouchKey", {
+             Labelled: Rh.classList.contains("Labelled")
+           })
+         }), !Rh && (0, lh.jsxs)("div", {
+           className: Zh()("TouchKey", {
+             Labelled: void 0 !== kh
+           }),
+           children: [xh && (0, lh.jsx)(Nh.b, {
+             name: xh
+           }), void 0 !== kh && (0, lh.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 17. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L409-L410) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L126-L127)

```diff
-           }, null !== aZ && void 0 !== aZ ? aZ : `empty${fZ}`)
-         }))
+           })]
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L416-L417) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L152-L154)

```diff
-         player: fZ,
-         own: QZ,
-         openOnKey: aZ
+         item: bh,
+         selected: Bh
```

#### 19. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L419-L426) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L156-L164)

```diff
-       const sZ = (0, KZ.usePlayerAchievements)({
-         ...(0, KZ.getPlayerAchievementsRequest)(fZ),
-         achAll: !0
-       });
-       return (0, vZ.jsx)(qZ, {
-         name: fZ.name,
-         state: sZ,
-         own: QZ,
-         openOnKey: aZ
+       const xh = (0, Vh.useRef)(null);
+       return (0, Vh.useLayoutEffect)((() => {
+         xh.current && (0, nb.o)(xh.current, bh)
+       }), [bh]), (0, lh.jsx)("div", {
+         ref: xh,
+         className: Zh()("InvenItem", {
+           Selected: Bh
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L439-L442) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L170-L173)

```diff
-         name: fZ,
-         state: QZ,
-         own: aZ = null,
-         openOnKey: sZ = null
+         id: bh,
+         hidden: Bh,
+         parked: xh,
+         unslotted: Vh
```

#### 21. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L444-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L444-L460) · [Before (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L175-L194)

```diff
-       const {
-         t: yZ
-       } = (0, GZ.J)(), NZ = (0, gZ.c)(), KZ = "loaded" === QZ.status ? QZ.response : null, uZ = (0, rZ.i)(KZ, aZ), {
-         snapshot: qZ
-       } = uZ, zZ = {
-         claims: uZ.claims,
-         saveShowcase: uZ.saveShowcase,
-         rarities: NZ,
-         friends: null
-       };
-       return (0, vZ.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, vZ.jsx)(CZ.d, {
-           children: yZ("achievements:playerAchievements", {
-             name: fZ
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, lh.jsx)("div", {
+         className: Zh()("TopRightIcon", Ob.r[bh], {
+           HudPreviewGhost: Bh.has(bh),
+           [kb.e]: void 0 !== xh,
+           [kb.h]: Vh
+         }),
+         style: void 0 === xh ? void 0 : {
+           "--parked": xh
+         },
+         children: (0, lh.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Wb(bh),
+           children: (0, lh.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, lh.jsx)(Nh.b, {
+               name: tb[bh]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L462) · [Before (L196-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L196-L206)

```diff
-         }), "loading" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === QZ.status || KZ && !qZ) && (0, vZ.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: yZ("achievements:loadFailed")
-         }), qZ && (0, vZ.jsx)(IZ.c, {
-           snapshot: qZ,
-           context: zZ,
-           openOnKey: sZ,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L468-L470) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L219-L220)

```diff
-         claim: fZ,
-         onClaim: QZ
+         portraitPhone: bh,
+         hidden: Bh,
+         moved: xh
```

#### 24. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L472-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L472-L498) · [Before (L222-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L222-L253)

```diff
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, GZ.J)(), pZ = sZ.code, yZ = (0, bZ.i)(fZ.keys.join()), rZ = fZ.keys.length, NZ = rZ > 0, gZ = (0, oZ.P)(aZ, pZ, fZ.xp);
-       let IZ = null;
-       if (fZ.inGames > 0) {
-         const ZZ = {
-           count: fZ.inGames.toLocaleString(pZ)
-         };
-         IZ = null === fZ.inGameScope ? aZ(NZ ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ZZ) : aZ(NZ ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...ZZ,
-           game: (0, oZ.z)(aZ, fZ.inGameScope)
-         })
-       }
-       return (0, vZ.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const Vh = [...Lh.G].reverse(),
+         kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh))),
+         Oh = (0, ob.b)();
+       return (0, lh.jsx)("div", {
+         className: Zh()("TopRightIcons TouchInGame", {
+           Column: bh
+         }),
+         children: Vh.map((hh => {
+           const bh = kh.indexOf(hh);
+           return [(0, lh.jsx)(fb, {
+             id: hh,
+             hidden: Bh,
+             parked: bh < 0 ? void 0 : bh,
+             unslotted: Bh.has(hh) && xh.has(hh)
+           }, hh), "settings" === hh && Oh && (0, lh.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L259-L261` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L504-L506) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L259-L261)

```diff
-         player: fZ,
-         isOwnProfile: QZ,
-         onSettled: sZ
+         social: bh,
+         hidden: Bh,
+         moved: xh
```

#### 26. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L263-L291` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L508-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L508-L578) · [Before (L263-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L263-L291)

```diff
-       const GZ = (0, KZ.usePlayerAchievements)((0, KZ.getPlayerAchievementsRequest)(fZ)),
-         pZ = (0, aZ.useRef)({
-           name: fZ.name,
-           state: GZ
-         }),
-         gZ = pZ.current,
-         IZ = "loaded" === gZ.state.status && gZ.name !== fZ.name;
-       ("loaded" === GZ.status || "failed" === GZ.status && !IZ) && (pZ.current = {
-         name: fZ.name,
-         state: GZ
-       });
-       const CZ = pZ.current.state,
-         qZ = "loading" !== CZ.status;
-       return (0, aZ.useEffect)((() => {
-         qZ && sZ()
-       }), [qZ, sZ]), (0, vZ.jsx)(SZ, {
- ... (13 more removed lines; see GitHub link above)
+       const Vh = Lh.R.filter((hh => bh || "social" !== hh)),
+         kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh)));
+       return (0, lh.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Wb("menuRow"),
+         children: Vh.map((hh => {
+           const bh = kh.indexOf(hh);
+           return (0, lh.jsxs)("div", {
+             className: Zh()("SecondaryButton LeftMenuButton", Ob.r[hh], {
+               HudPreviewGhost: Bh.has(hh),
+               [kb.e]: bh >= 0
+             }),
+             style: bh < 0 ? void 0 : {
+               "--parked": bh
+             },
+             ...Wb(hh),
+ ... (55 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L293-L294` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L580-L581) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L293-L294)

```diff
-           }(fZ, QZ ? rZ.c : null, ZZ)
-         }
+           })
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L301-L304` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L603) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L301-L304)

```diff
-         state: QZ,
-         isOwnProfile: aZ,
-         onClaim: sZ,
-         onSeeAll: pZ
+         ghost: bh
```

#### 29. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L308-L330` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L607-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L607-L646) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L308-L330)

```diff
-       } = (0, GZ.J)(), rZ = (0, nZ.c)(), NZ = "loaded" === QZ.status ? QZ.response.achView : void 0;
-       if (null === NZ || NZ && !(0, JZ.t)(NZ, aZ)) return null;
-       const gZ = "loaded" === QZ.status && aZ ? QZ.response.achOwnClaimable : null;
-       return (0, vZ.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, vZ.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: yZ("achievements:tab")
-         }), "loading" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: yZ("achievements:loadFailed")
-         }), NZ && ((null !== (fZ = NZ.achXp) && void 0 !== fZ ? fZ : 0) > 0 || (0, JZ.p)(NZ) ? (0, vZ.jsx)(LZ, {
-           view: NZ,
-           isOwnProfile: aZ,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, xh.D)();
+       return (0, lh.jsx)("div", {
+         className: Zh()("EffectInfosWrapper", {
+           HudPreviewGhost: bh
+         }),
+         ...Wb("effects"),
+         children: wb.map((hh => {
+           let {
+             icon: bh,
+             labelKey: xh,
+             level: Vh,
+             leftMs: kh
+           } = hh;
+           return (0, lh.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, lh.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L337-L341` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L676-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L676-L684) · [Before (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L337-L341)

```diff
-         view: QZ,
-         isOwnProfile: yZ,
-         claim: rZ,
-         onClaim: NZ,
-         onSeeAll: gZ
+         presence: bh,
+         portraitPhone: Bh,
+         hidden: Vh,
+         actionButtons: kh,
+         joystickFixed: Oh,
+         keysAbove: vh,
+         auraBar: nh,
+         moved: oh,
+         newHud: Th = !1
```

#### 31. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L344-L346` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L687-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L687-L704) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L344-L346)

```diff
-         t: IZ,
-         selectedLanguage: CZ
-       } = (0, GZ.J)(), [KZ, uZ] = (0, aZ.useState)(!1), qZ = (0, hZ.g)(QZ.achShowcase), nZ = (0, JZ.l)(QZ), cZ = (0, JZ.h)(nZ.length), bZ = (0, JZ.c)(QZ);
+         t: Hh
+       } = (0, xh.D)(), {
+         faces: th,
+         items: fh
+       } = bh, Xh = hh => ({
+         HudPreviewGhost: (0, sh.I)(hh, Th).some((hh => Vh.has(hh)))
+       }), Kh = (0, lh.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, lh.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, lh.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, lh.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: Hh("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L348-L363` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L706-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L706-L714) · [Before (L348-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L348-L363)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [sZ.c && (0, vZ.jsx)(pZ.b, {
-           level: (0, sZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0),
-           totalXp: yZ ? QZ.achXp : void 0
-         }), rZ && (0, vZ.jsx)(AZ, {
-           claim: rZ,
-           onClaim: NZ
-         }), (qZ.length > 0 || yZ) && (0, vZ.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, vZ.jsx)(hZ.c, {
-             showcase: qZ,
-             showsEmptySlots: yZ,
-             onPick: gZ
-           }), yZ && 0 === qZ.length && (0, vZ.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: IZ("achievements:showcaseHint")
+         className: Zh()("InGameUi HudPreviewInGameUi", {
+           [Cb.c]: Th
+         }),
+         children: [Th && (0, lh.jsxs)("div", {
+           className: ib.s,
+           children: [Kh, (0, lh.jsx)(Kb, {
+             social: Wh.featureFlags.useSocialFeatures,
+             hidden: Vh,
+             moved: oh
```

#### 33. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L365-L375` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L716-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L716-L787) · [Before (L365-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L365-L375)

```diff
-         }), nZ.length > 0 && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (KZ ? nZ : nZ.slice(0, cZ)).map((ZZ => (0, vZ.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, vZ.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, oZ.z)(IZ, ZZ.achScope)
-             }), (0, vZ.jsx)(zZ.c, {
-               value: ZZ.achUnlocked,
-               target: ZZ.achTotal,
-               compact: !0
+         }), !Th && (0, lh.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: Kh
+         }), (0, lh.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, lh.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, lh.jsxs)("div", {
+               className: Zh()("Chat", {
+                 MinTouchText: Th
+               }),
+               children: [(0, lh.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [Hh("hudLayout:previewChatLine"), Hh("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), Hh("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L388-L408` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L790-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L790-L1029) · [Before (L388-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L388-L408)

```diff
-         }), bZ.length > 0 && (0, vZ.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, vZ.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: IZ("achievements:latest")
-           }), bZ.map(((ZZ, fZ) => {
-             var QZ;
-             return (0, vZ.jsx)(hZ.d, {
-               unlock: ZZ,
-               onPick: () => {
-                 gZ(ZZ.achKey)
-               }
-             }, null !== (QZ = ZZ.achKey) && void 0 !== QZ ? QZ : `secret${fZ}`)
-           }))]
-         }), (0, vZ.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, lh.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, lh.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, lh.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...Wb("interact"),
+             children: [(0, lh.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, lh.jsx)(Nh.b, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, lh.jsx)("div", {
+               children: Hh("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L412-L424` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1033-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1033-L1047) · [Before (L412-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L412-L424)

```diff
-   },
-   42620: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ,
-       e: () => rZ,
-       h: () => IZ,
-       l: () => NZ,
-       p: () => pZ,
-       t: () => yZ
-     });
-     var aZ = QZ(42574),
-       sZ = QZ(4775),
-       GZ = QZ(4768);
+     var Ib = Bh(1384),
+       Jb = Bh(7399),
+       Sb = Bh(7406);
+     const ab = "HudPreviewDoc",
+       Nb = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       gb = new Set([ab, ...Object.values(Nb), ...Object.values(Sb.d)]),
+       Fb = new Set(Lh.y.map(Ob.H)),
+       sb = new Set(Ob.k),
+       qb = 'style, link[rel="stylesheet"]';
```

#### 36. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L426-L427` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1049-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1049-L1104) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L426-L427)

```diff
-     function pZ(ZZ) {
-       return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
+     function zb(hh, bh, Bh, xh) {
+       const Vh = new Map,
+         kh = new Set,
+         Oh = new URL(hh.baseURI).origin,
+         vh = bh => {
+           var Bh;
+           if ("LINK" !== bh.nodeName) return !0;
+           const xh = null === (Bh = bh.getAttribute("href")) || void 0 === Bh ? void 0 : Bh.trim();
+           if (!xh) return !1;
+           try {
+             return new URL(xh, hh.baseURI).origin === Oh
+           } catch {
+             return !1
+           }
+         };
+       let Zh = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L430-L432` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1107-L1111) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L430-L432)

```diff
-     function yZ(ZZ, fZ) {
-       var QZ;
-       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
+     function cb(hh, bh, Bh) {
+       const xh = [...hh.documentElement.classList].filter((hh => !gb.has(hh) && !sb.has(hh))),
+         Vh = [...bh.documentElement.classList].filter((hh => sb.has(hh))),
+         kh = [ab, Nb.hotbar, Nb.hasShop, Nb.hasBag, ...Object.values(Sb.d)];
+       "above" === Bh ? kh.push(Nb.keysAbove) : "bagOnly" === Bh && kh.push(Nb.bagOnly), bh.documentElement.className = [...xh, ...kh, ...Vh].join(" ")
```

#### 38. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L435-L451` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1116-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1116-L1133) · [Before (L435-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L435-L451)

```diff
-     function rZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const aZ of ZZ) {
-         const ZZ = QZ.getDefinition(aZ);
-         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
-       }
-       if (0 === pZ.length && 0 === yZ.length) return null;
-       const NZ = new Set(yZ);
-       return {
-         keys: pZ,
-         xp: rZ,
-         inGames: yZ.length,
-         inGameScope: 1 === NZ.size ? [...NZ][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function eb(hh, bh, Bh, xh, Vh) {
+       let kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Oh = (0, Lh.C)(Bh, xh, "joystick"),
+         vh = (0, Ob.L)((0, Ob._)(Bh, xh, Vh), xh),
+         Zh = vh.classes.filter((hh => !Fb.has(hh))),
+         Rh = bh.documentElement,
+         nh = Bh.hudLayouts[xh].hudSafe,
+         oh = (0, Ob.O)(nh, window.innerWidth, window.innerHeight, Gb(), nh ? (0, Ob.$)(bh) : 0);
+       (0, Ob.db)({
+         ...vh,
+         classes: Zh
+       }, {
+         vars: Rh,
+         safe: Rh,
+         classes: Rh
+       }), Rh.style.setProperty("--preview-joystick-shift-left", `${oh[3]}px`), Rh.style.setProperty("--preview-joystick-shift-bottom", `${oh[2]}px`), Rh.style.setProperty("--preview-joystick-scale", String(Oh[2])), (0, Jb.h)(Rh, bh, Bh, xh, kh);
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L454-L455` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1136-L1137) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L454-L455)

```diff
-     function NZ(ZZ) {
-       return ZZ.achSets.filter((ZZ => ZZ.achScope !== sZ.pb && ZZ.achUnlocked > 0)).sort(((ZZ, fZ) => fZ.achUnlocked - ZZ.achUnlocked || fZ.achUnlocked / fZ.achTotal - ZZ.achUnlocked / ZZ.achTotal))
+     function Gb() {
+       return (0, Ob.X)(oh.d.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L460` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1141) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L460)

```diff
-       return ZZ > gZ + 1 ? gZ : ZZ
+       return (0, Ob.z)(Gb(), (0, Ob.$)(hh))
```

#### 41. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L463-L464` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1144-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1144-L1154) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L463-L464)

```diff
-     function CZ(ZZ) {
-       return ZZ.achRecent.filter((fZ => null === fZ.achKey || !ZZ.achShowcase.includes(fZ.achKey)))
+     function Pb(hh, bh, Bh) {
+       const xh = hh.documentElement.style,
+         Vh = (0, Ob.V)(bh),
+         kh = xh.getPropertyValue(Vh);
+       try {
+         return Bh((hh => {
+           xh.setProperty(Vh, String(hh))
+         }))
+       } finally {
+         "" === kh ? xh.removeProperty(Vh) : xh.setProperty(Vh, kh)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L486-L495` → after: `L1157-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1157-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1157-L2993) · [Before (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L486-L495)

```diff
-     function zZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: zZ,
-         reselectable: hZ,
-         rowRef: oZ,
-         swipeable: nZ = !1,
-         dropdown: JZ = !1
+     function rb(hh, bh) {
+       const [Bh, xh] = Pb(hh, "hotbar", (bh => {
+         const Bh = Bh => {
+           var xh, Vh;
+           return bh(Bh), null !== (xh = null === (Vh = hh.querySelector(".HotBarGameItemsContainer")) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().width) && void 0 !== xh ? xh : 0
+         };
+         return [Bh(1), Bh(Lh.h)]
+       }));
+       return Bh <= 0 ? Lh.h : Math.min(Lh.h, Math.max(1, Math.floor(xh / Bh / bh + 1e-6) * bh))
+     }
+     const Ub = 3,
+       Ab = .5,
+       Mb = hh => hh.right - hh.left;
+     const Eb = (hh, bh) => Math.abs((0, Uh.b)(hh).x - (0, Uh.b)(bh).x) + Math.abs((0, Uh.b)(hh).y - (0, Uh.b)(bh).y) + Math.abs(Mb(hh) - Mb(bh));
+ 
+     function ub(hh, bh, Bh, xh, Vh) {
+ ... (1821 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L497-L523` → after: `L2995-L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2995-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L2995-L3143) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L497-L523)

```diff
-       const cZ = (0, GZ.useRef)(null),
-         bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
-         {
-           tabs: AZ,
-           body: WZ,
-           pageTabs: SZ
-         } = (0, GZ.useContext)(rZ.f);
-       (0, NZ.h)(WZ, nZ && null !== AZ, (ZZ => {
-         const sZ = fZ.findIndex((ZZ => ZZ.value === QZ)),
-           GZ = fZ[sZ + ZZ];
-         void 0 !== GZ && aZ(GZ.value)
-       }));
-       const LZ = (0, vZ.o)(CZ.r),
-         eZ = fZ.length > 1 && (LZ || JZ || SZ),
-         MZ = SZ && fZ.length < 2;
-       if ((0, KZ.d)(bZ, {
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: Wh
+       } = (0, xh.D)(), Th = (0, Xh.e)(bh), [Hh, th] = (0, Vh.useState)(!1), [Kh, mh] = (0, Vh.useState)("controls:clickToEnterNewBinding"), [wh, Ch] = (0, Vh.useState)(null), [ih, Yh] = (0, Vh.useState)(null), Qh = (0, Vh.useRef)(null);
+       (0, Vh.useEffect)((() => {
+         Hh && Qh.current && Qh.current.focus()
+       }), [Hh]);
+       const Lh = kh.A[bh].filter((hh => Oh.h[hh]));
+       let ph = null;
+       const dh = [],
+         Ih = vh.flatMap((hh => {
+           var bh, Bh;
+           return null !== (bh = null === (Bh = kh.g.find((bh => bh.id === hh))) || void 0 === Bh ? void 0 : Bh.actions) && void 0 !== bh ? bh : []
+         }));
+       for (const xh of Ih) {
+         if (xh === bh) continue;
+         const hh = kh.A[xh];
+ ... (133 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L525-L528` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3145-L3146) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L525-L528)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, qZ.jsx)(yZ.d, {
-               icon: ZZ.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: xh
```

#### 45. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L530-L531` → after: `L3148-L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3148-L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3148-L3149) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L530-L531)

```diff
-             className: "MenuBarTabLabel",
-             children: ZZ.label
+             className: "FeaturedSettingsEntrySub",
+             children: Oh
```

#### 46. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L533-L556` → after: `L3151-L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3151-L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3151-L3153) · [Before (L533-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L533-L556)

```diff
-         }),
-         ariaLabel: ZZ.label
-       })));
-       return (0, pZ.createPortal)((0, qZ.jsxs)("div", {
-         ref: bZ,
-         className: sZ()({
-           MenuBarTabsDropdown: eZ,
-           MenuBarTabs: !eZ
-         }),
-         children: [eZ && (0, qZ.jsx)(gZ.c, {
-           options: XZ,
-           value: QZ,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: ZZ => {
-             aZ(ZZ.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, kh.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 47. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L558-L559` → after: `L3155-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3155-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3155-L3156) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L558-L559)

```diff
-       }), AZ)
-     }
+       })
+     }))
```

#### 48. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L561` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3158) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L561)

```diff
-   39635: (ZZ, fZ, QZ) => {
+   13675: (hh, bh, Bh) => {
```

#### 49. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L563` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3160) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L563)

```diff
-       d: () => sZ
+       e: () => Oh
```

#### 50. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L565` → after: `L3162-L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3162-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3162-L3164) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L565)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1364);
```

#### 51. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L569-L586` → after: `L3168-L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3168-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3168-L3218) · [Before (L569-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L569-L586)

```diff
-         attached: fZ = !0,
-         onWheel: QZ
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const sZ = (0, aZ.useRef)(QZ);
-       sZ.current = QZ, (0, aZ.useEffect)((() => {
-         if (!fZ) return;
-         const QZ = ZZ.current;
- 
-         function aZ(ZZ) {
-           var fZ;
-           null === (fZ = sZ.current) || void 0 === fZ || fZ.call(sZ), Math.abs(ZZ.deltaY) <= Math.abs(ZZ.deltaX) || QZ.scrollWidth <= QZ.clientWidth || (ZZ.preventDefault(), QZ.scrollLeft += ZZ.deltaY)
-         }
-         return QZ.addEventListener("wheel", aZ, {
-           passive: !1
-         }), () => {
-           QZ.removeEventListener("wheel", aZ)
- ... (2 more removed lines; see GitHub link above)
+         label: bh,
+         value: Bh,
+         swatches: xh,
+         customLabel: Oh,
+         onChange: vh
+       } = hh;
+       const Zh = !xh.some((hh => hh.colour === Bh));
+       return (0, kh.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, kh.jsx)("div", {
+           className: "SliderText",
+           children: bh
+         }), (0, kh.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": bh,
+ ... (35 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L589` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3221) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L589)

```diff
-   39617: (ZZ, fZ, QZ) => {
+   10949: (hh, bh, Bh) => {
```

#### 53. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L591-L592` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3223) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L591-L592)

```diff
-       d: () => pZ,
-       e: () => yZ,
+       b: () => Xh,
```

#### 54. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L594` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3225-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3225-L3226) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L594)

```diff
-       j: () => rZ
+       i: () => Kh,
+       m: () => Ch
```

#### 55. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L596-L602` → after: `L3228-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3228-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3228-L3261) · [Before (L596-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L596-L602)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92);
-     const GZ = (0, aZ.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var xh = Bh(52),
+       Vh = Bh(10954),
+       kh = Bh(7290),
+       Oh = Bh(1815),
+       vh = Bh(5662),
+       Zh = Bh(1326),
+       Rh = Bh.n(Zh),
+       nh = Bh(19),
+       oh = Bh(2129),
+       Wh = Bh(1804),
+       Th = Bh(2374),
+       Hh = Bh(10945),
+       th = Bh(10981),
+       fh = Bh(1364);
+ 
+     function Xh(hh) {
+ ... (18 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L604-L608` → after: `L3263-L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3263-L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3263-L3288) · [Before (L604-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L604-L608)

```diff
-         pageTabs: !1
-       }),
-       pZ = (0, aZ.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, fh.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, fh.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, fh.jsx)(kh.c, {
+               className: "SettingsCheckbox",
+               checked: xh,
+               disabled: Zh,
+               onChange: () => {}
+             })
+           }), (0, fh.jsxs)("div", {
+             className: "CheckboxText",
+             children: [bh, Vh && (0, fh.jsx)("span", {
+               onClick: hh => hh.stopPropagation(),
+               children: (0, fh.jsx)(Oh.b, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L612` → after: `L3292-L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3292-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3292-L3309) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L612)

```diff
-         children: fZ
+         name: bh,
+         onChange: Bh,
+         min: Vh,
+         max: kh,
+         step: vh,
+         initValue: Zh,
+         circleInfoText: nh,
+         format: oh,
+         formatLabel: Wh = oh,
+         className: Th,
+         padStep: Hh,
+         disabled: th = !1,
+         selectableMax: Xh,
+         cappedNote: Kh,
+         cappedNoteOnPush: mh = !1,
+         note: wh,
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L614-L615` → after: `L3311-L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3311-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3311-L3362) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L614-L615)

```diff
-       const QZ = (0, aZ.useContext)(GZ).page;
-       return null === QZ ? null : (0, sZ.createPortal)(fZ, QZ)
+       const [Yh, Qh] = (0, xh.useState)(Zh), Lh = (0, xh.useRef)(Zh), [ph, dh] = (0, xh.useState)(!1);
+       (0, xh.useEffect)((() => {
+         Zh !== Lh.current && dh(!1), Lh.current = Zh, Qh(Zh)
+       }), [Zh]), (0, xh.useEffect)((() => {
+         dh(!1)
+       }), [Xh]);
+       const Ih = void 0 !== Xh && Xh < kh,
+         Jh = Ih ? {
+           "--slider-selectable": (Xh - Vh) / (kh - Vh)
+         } : void 0,
+         Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
+         ah = (0, fh.jsxs)("div", {
+           className: "SliderText",
+           children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: nh
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L619-L624` → after: `L3367-L3368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3367-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3367-L3368) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L619-L624)

```diff
-       const fZ = (0, aZ.useContext)(pZ);
-       (0, aZ.useLayoutEffect)((() => {
-         if (ZZ) return fZ((ZZ => ZZ + 1)), () => {
-           fZ((ZZ => ZZ - 1))
-         }
-       }), [ZZ, fZ])
+       var bh;
+       return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
```

#### 60. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L636` → after: `L3373-L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3373-L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3373-L3388) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L636)

```diff
-         icon: fZ
+         value: bh,
+         min: Bh,
+         max: kh,
+         step: Oh,
+         onChange: vh,
+         orientation: Zh,
+         reverse: Rh,
+         setIsChanging: nh,
+         tooltip: oh,
+         labels: Wh,
+         handleLabel: Th,
+         format: Xh,
+         onChangeStart: Kh,
+         onChangeComplete: lh,
+         padStep: Ch,
+         disabled: ih = !1
```

#### 61. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L638-L660` → after: `L3390-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3390-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3390-L3407) · [Before (L638-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L638-L660)

```diff
-       return "string" === typeof fZ ? (0, sZ.jsx)(aZ.d, {
-         name: fZ
-       }) : (0, sZ.jsx)(fZ, {})
-     }
-   },
-   10958: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       h: () => IZ
-     });
-     var aZ = QZ(74);
-     const sZ = "data-tab-swipe-ignore",
-       GZ = {
-         [sZ]: ""
-       },
-       pZ = 60,
- ... (7 more removed lines; see GitHub link above)
+       const Yh = (0, xh.useRef)(null),
+         Qh = (0, xh.useRef)(null);
+       (0, xh.useLayoutEffect)((() => {
+         var hh, bh, Bh;
+         const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
+         null === xh || void 0 === xh || xh.setAttribute("data-pad-slider", ""), null === xh || void 0 === xh || xh.setAttribute("data-pad-focusable", ""), null === xh || void 0 === xh || null === (Bh = xh.querySelector(".rangeslider__handle")) || void 0 === Bh || Bh.setAttribute( … [truncated]
+       }), []), (0, xh.useLayoutEffect)((() => {
+         var hh, bh;
+         ih ? null === (hh = Qh.current) || void 0 === hh || hh.setAttribute("aria-disabled", "true") : null === (bh = Qh.current) || void 0 === bh || bh.removeAttribute("aria-disabled")
+       }), [ih]);
+       const Lh = Math.max(wh(Oh), wh(Bh)),
+         ph = hh => {
+           if (hh >= kh) return kh;
+           if (hh <= Bh) return Bh;
+           const bh = Number((Math.round((hh - Bh) / Oh) * Oh + Bh).toFixed(Lh));
+           return Math.min(kh, Math.max(Bh, bh))
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L663-L664` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3410) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L663-L664)

```diff
-         if (!fZ || null === QZ) return;
-         let aZ = null;
+         if (!hh) return;
```

#### 63. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L666-L673` → after: `L3412-L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3412-L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3412-L3428) · [Before (L666-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L666-L673)

```diff
-             aZ = null;
-             const fZ = ZZ.touches[0];
-             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
-               x: fZ.clientX,
-               y: fZ.clientY,
-               time: ZZ.timeStamp,
-               target: ZZ.target
-             })
+           var bh;
+           mh.has(hh.key) && (null === (bh = dh.current) || void 0 === bh || bh.call(dh))
+         };
+         return hh.addEventListener("keyup", bh), () => {
+           hh.removeEventListener("keyup", bh)
+         }
+       }), []);
+       const Ih = (0, xh.useRef)(null),
+         Jh = (0, xh.useRef)((() => {}));
+       Jh.current = () => {
+         null === nh || void 0 === nh || nh(!1), null === lh || void 0 === lh || lh()
+       }, (0, xh.useLayoutEffect)((() => {
+         const hh = Ih.current,
+           bh = Yh.current;
+         let Bh = !1;
+         const xh = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L676-L687` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3431) · [Before (L676-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L676-L687)

```diff
-             const fZ = aZ;
-             if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
-             const GZ = ZZ.changedTouches[0],
-               NZ = GZ.clientX - fZ.x,
-               gZ = GZ.clientY - fZ.y;
-             Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
-               for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
-                 if (QZ.scrollWidth > QZ.clientWidth + 1) {
-                   const ZZ = getComputedStyle(QZ).overflowX;
-                   if ("auto" === ZZ || "scroll" === ZZ) return !0
-                 } return !1
-             }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
+             Bh = Array.from(hh.touches).some((hh => hh.target instanceof Node && bh.contains(hh.target))), "touchcancel" !== hh.type || Bh || xh()
```

#### 65. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L690` → after: `L3434-L3437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3434-L3437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3434-L3437) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L690)

```diff
-             aZ = null
+             Bh || document.hasFocus() || xh()
+           },
+           Oh = hh => {
+             Bh || hh.buttons !== 1 << [0, 2, 1][hh.button] || xh()
```

#### 66. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L692-L699` → after: `L3439-L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3439-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3439-L3457) · [Before (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L692-L699)

```diff
-         return QZ.addEventListener("touchstart", GZ, {
-           passive: !0
-         }), QZ.addEventListener("touchend", IZ, {
-           passive: !0
-         }), QZ.addEventListener("touchcancel", CZ, {
-           passive: !0
-         }), () => {
-           QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
+         return bh.addEventListener("touchstart", Vh, !0), bh.addEventListener("touchend", Vh, !0), bh.addEventListener("touchcancel", Vh, !0), window.addEventListener("blur", kh), document.addEventListener("mousedown", Oh, !0), () => {
+           bh.removeEventListener("touchstart", Vh, !0), bh.removeEventListener("touchend", Vh, !0), bh.removeEventListener("touchcancel", Vh, !0), window.removeEventListener("blur", kh), document.removeEventListener("mousedown", Oh, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Sh = (0, xh.useRef)(!1);
+       return (0, Hh.c)(Qh, {
+         adjust: hh => {
+           if (ih) return;
+           const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
+             Vh = ph(bh + hh * xh * (Rh ? -1 : 1));
+           Vh !== bh && (null === Kh || void 0 === Kh || Kh(), vh(Vh), null === lh || void 0 === lh || lh())
+         },
+         setFraction: hh => {
+           if (ih) return;
+           const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
+           xh !== bh && (Sh.current || (Sh.current = !0, null === Kh || void 0 === Kh || Kh()), vh(xh))
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L701` → after: `L3459-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3459-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3459-L3533) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L701)

```diff
-       }), [ZZ, fZ])
+       }), (0, fh.jsx)("div", {
+         ref: Yh,
+         style: {
+           display: "contents"
+         },
+         ...th.c,
+         children: (0, fh.jsx)(Vh.e, {
+           ref: Ih,
+           value: bh,
+           min: Bh,
+           max: kh,
+           step: Oh,
+           onChange: (hh, bh) => {
+             if ("keydown" !== bh.type) {
+               if ("mousemove" === bh.type && 0 === bh.buttons) return void Ih.current.handleEnd();
+               if (Ih.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L704` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3536) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L704)

```diff
-   13541: (ZZ, fZ, QZ) => {
+   13409: (hh, bh, Bh) => {
```

#### 69. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L707` → after: `L3539-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3539-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3539-L3543) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L707)

```diff
-       f: () => rZ
+       g: () => fh,
+       h: () => nh,
+       j: () => Kh,
+       m: () => mh,
+       q: () => Wh
```

#### 70. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L709-L716` → after: `L3545-L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3545-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3545-L3726) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L709-L716)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(1756),
-       GZ = QZ(116);
-     const pZ = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var xh = Bh(2226),
+       Vh = Bh(7411);
+     const kh = hh => hh >= 56320 && hh <= 57343,
+       Oh = hh => hh >= 55296 && hh <= 56319,
+       vh = (hh, bh) => bh >= 2 && kh(hh.charCodeAt(bh - 1)) && Oh(hh.charCodeAt(bh - 2)) ? bh - 2 : Math.max(0, bh - 1),
+       Zh = (hh, bh) => {
+         let Bh;
+         var xh, Vh;
+         return Bh = hh.start !== hh.end ? bh < 0 ? hh.start : hh.end : bh < 0 ? vh(hh.value, hh.start) : (xh = hh.value, (Vh = hh.start) + 1 < xh.length && Oh(xh.charCodeAt(Vh)) && kh(xh.charCodeAt(Vh + 1)) ? Vh + 2 : Math.min(xh.length, Vh + 1)), {
+           value: hh.value,
+           start: Bh,
+           end: Bh
+         }
+       },
+       Rh = ["text", "search", "url", "email", "tel", "password", "number"],
+       nh = hh => !(!(0, Vh.i)(hh) || hh.isContentEditable || hh.hasAttribute("data-pad-no-osk")) && (hh instanceof HTMLTextAreaElement || hh instanceof HTMLInputElement && Rh.includes(hh.type)),
+ ... (166 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L718-L721` → after: `L3728-L3730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3728-L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3728-L3730) · [Before (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L718-L721)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       th = function(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         Th(hh, bh, Bh), Hh(hh, bh, Bh), Wh(hh, 0 === Bh ? new MouseEvent("click", oh(bh, 0, 0)) : new MouseEvent("contextmenu", oh(bh, 2, 0)))
```

#### 72. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L723-L726` → after: `L3732-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3732-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3732-L3780) · [Before (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L723-L726)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       fh = function(hh, bh, Bh) {
+         let {
+           leaveBelow: xh = null,
+           enterBelow: Vh = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (hh !== bh) {
+           if (null !== hh && void 0 !== hh && hh.isConnected) {
+             const Vh = {
+               ...oh(Bh, 0, 0),
+               relatedTarget: bh
+             };
+             Wh(hh, new PointerEvent("pointerout", Vh)), Wh(hh, new MouseEvent("mouseout", Vh));
+             const kh = hh => !!bh && hh.contains(bh) || !!xh && hh.contains(xh);
+             for (let bh = hh; bh && !kh(bh); bh = bh.parentElement) Wh(bh, new PointerEvent("pointerleave", {
+               ...Vh,
+               bubbles: !1
+ ... (33 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L728-L731` → after: `L3782-L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3782-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3782-L3787) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       mh = ".Dropdown-root.is-open",
+       wh = hh => {
+         const bh = hh.querySelector(".Dropdown-control");
+         return (0, Zh.f)((() => {
+           Kh(bh)
+         })), bh
```

#### 74. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L733-L736` → after: `L3789-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3789-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3789-L3795) · [Before (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       lh = hh => {
+         var bh;
+         const Bh = null !== (bh = hh.closest(mh)) && void 0 !== bh ? bh : hh.querySelector(mh);
+         return Bh ? wh(Bh) : null
+       },
+       Ch = hh => {
+         for (const bh of document.querySelectorAll(mh)) bh.contains(hh) || wh(bh)
```

#### 75. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L738-L741` → after: `L3797-L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3797-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3797-L3800) · [Before (L738-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       ih = hh => null !== hh.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       Yh = hh => {
+         const bh = hh ? document.elementFromPoint(hh.x, hh.y) : null;
+         return !(null === bh || void 0 === bh || !bh.closest("[data-pad-repeat]"))
```

#### 76. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L743-L746` → after: `L3802-L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3802-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3802-L3804) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       Qh = hh => {
+         var bh;
+         return null !== (bh = [...hh.querySelectorAll("[data-pad-back]")].find(vh.p)) && void 0 !== bh ? bh : null
```

#### 77. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L748-L751` → after: `L3806-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3806-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3806-L3808) · [Before (L748-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       Lh = hh => {
+         const bh = Qh(hh);
+         return !!bh && (Kh(bh), !0)
```

#### 78. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L753-L756` → after: `L3810-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3810-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3810-L3812) · [Before (L753-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       ph = hh => {
+         var bh, Bh, xh, Vh;
+         return null !== (bh = null !== (Bh = null !== (xh = hh.getAttribute("data-pad-key")) && void 0 !== xh ? xh : hh.getAttribute("href")) && void 0 !== Bh ? Bh : null === (Vh = hh.querySelector("a[href]")) || void 0 === Vh ? void 0 : Vh.getAttribute("href")) && void 0 !== bh  … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L758` → after: `L3814-L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3814-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3814-L3851) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L758)

```diff
-     };
+   },
+   10945: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh,
+       c: () => Oh
+     });
+     var xh = Bh(52);
+     const Vh = new WeakMap,
+       kh = hh => {
+         var bh;
+         const Bh = hh.closest("[data-pad-slider]");
+         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
+       },
+       Oh = (hh, bh) => {
+         const Bh = (0, xh.useRef)(bh);
+         Bh.current = bh, (0, xh.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L761` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3854-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3854-L3858) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L761)

```diff
-       return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
+       xh = performance.now()
+     }
+ 
+     function kh() {
+       return xh
```

#### 81. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L784` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3861) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L784)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   13664: (hh, bh, Bh) => {
```

#### 82. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L786` → after: `L3863-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3863-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3863-L3866) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L786)

```diff
-       b: () => aZ
+       b: () => Vh,
+       f: () => Oh,
+       j: () => vh,
+       k: () => Zh
```

#### 83. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L788` → after: `L3868-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3868-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3868-L3882) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/212.js#L788)

```diff
-     const aZ = 10
+     var xh = Bh(23);
+     const Vh = "touchSprintChanged";
+     let kh = !0;
+ 
+     function Oh() {
+       return kh
+     }
+ 
+     function vh(hh) {
+       hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
+     }
+ 
+     function Zh(hh, bh) {
+       return null !== hh && null !== bh && hh > bh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/213.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/213.js#L2)

```diff
- export const ids = [213];
+ export const ids = [213, 296];
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L12` → after: `L4-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/213.js#L4-L788) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/213.js#L4-L12)

```diff
-   10964: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       encodeBinaryMessageWithMetricsCookies: () => sZ
-     });
-     var aZ = QZ(3493);
- 
-     function sZ(ZZ) {
-       return aZ.g.toBuffer(ZZ)
-     }
+   42519: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => fh,
+       c: () => Th,
+       g: () => th
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(5049),
+       Oh = Bh(42542),
+       vh = Bh(42566),
+       Zh = Bh(1467),
+       Rh = Bh(42527),
+       nh = Bh(42561),
+       oh = Bh(1364);
+ 
+ ... (769 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5-L8` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L5-L6) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/214.js#L5-L8)

```diff
-     QZ.r(fZ), QZ.d(fZ, {
-       BloxdDiscordSDK: () => qZ,
-       DiscordLoginCancelledError: () => uZ,
-       discordPopupTimeoutMs: () => vZ
+     Bh.d(bh, {
+       encodeBinaryMessageWithMetricsCookies: () => Vh
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L8) · [Before (L10-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/214.js#L10-L141)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(754),
-       GZ = QZ(1428),
-       pZ = QZ(1449),
-       yZ = QZ.n(pZ),
-       rZ = QZ(1514),
-       NZ = QZ(34),
-       gZ = QZ(472),
-       IZ = QZ(2509),
-       CZ = QZ(1782),
-       KZ = QZ(1521);
-     const vZ = 6e5;
-     class uZ extends Error {
-       constructor() {
-         super(...arguments), this.name = GZ.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var xh = Bh(4104);
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L11) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/214.js#L144)

```diff
-       return ZZ instanceof aZ.e && 435 === ZZ.httpCode && !(0, IZ.e)(ZZ)
+       return xh.j.toBuffer(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/215.js#L4-L7)

```diff
-   11001: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       f: () => yZ
+   11010: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       BloxdDiscordSDK: () => fh,
+       DiscordLoginCancelledError: () => th,
+       discordPopupTimeoutMs: () => Hh
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L10-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L10-L140) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/215.js#L9-L14)

```diff
-     var aZ = QZ(116);
-     const sZ = "AW-16469618203",
-       GZ = !(0, aZ.isMobileApp)();
- 
-     function pZ() {
-       GZ && window.gtag("config", sZ)
+     var xh = Bh(395),
+       Vh = Bh(741),
+       kh = Bh(1391),
+       Oh = Bh(1403),
+       vh = Bh.n(Oh),
+       Zh = Bh(1473),
+       Rh = Bh(34),
+       nh = Bh(419),
+       oh = Bh(2536),
+       Wh = Bh(1804),
+       Th = Bh(1480);
+     const Hh = 6e5;
+     class th extends Error {
+       constructor() {
+         super(...arguments), this.name = kh.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L17-L192` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L143-L144) · [Before (L17-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/215.js#L17-L192)

```diff
-     function yZ() {
-       GZ && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10995: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       BloxdFirebaseSdk: () => KZ
-     });
-     var aZ = QZ(1203),
-       sZ = QZ(6186),
-       GZ = QZ(11001),
-       pZ = QZ(128),
-       yZ = QZ(116),
-       rZ = QZ(2282),
- ... (160 more removed lines; see GitHub link above)
+     function Xh(hh) {
+       return hh instanceof xh.d && 435 === hh.httpCode && !(0, oh.e)(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L4-L24) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   11004: (ZZ, fZ, QZ) => {
+   11026: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh,
+       i: () => Zh
+     });
+     var xh = Bh(1772),
+       Vh = Bh(87);
+     const kh = "AW-16469618203",
+       Oh = !(0, Vh.isMobileApp)() && !xh.c;
+ 
+     function vh() {
+       Oh && window.gtag("config", kh)
+     }
+ 
+     function Zh() {
+       Oh && (window.gtag ? window.gtag("event", "conversion", {
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L26) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => bZ
+       BloxdFirebaseSdk: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L18` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L28-L34) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L8-L18)

```diff
-     var aZ = QZ(11006),
-       sZ = QZ(754),
-       GZ = QZ(472),
-       pZ = QZ(2333),
-       yZ = QZ(1756),
-       rZ = QZ(20),
-       NZ = QZ(1521),
-       gZ = QZ(143),
-       IZ = QZ(1509),
-       CZ = QZ(1559),
-       KZ = QZ(3146);
+     var xh = Bh(1167),
+       Vh = Bh(6229),
+       kh = Bh(11026),
+       Oh = Bh(93),
+       vh = Bh(87),
+       Zh = Bh(2280),
+       Rh = Bh(2874);
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L20-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L36-L44) · [Before (L20-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var oh = Bh(2419),
+       Wh = Bh(2319);
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L94-L102` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L46-L47) · [Before (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L94-L102)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.fetchCount = ZZ, this.subscribeToCount = fZ, this.onChange = QZ, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ZZ => {
-           this.set(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to follow the Discord Activity's participants:", ZZ)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L104-L105` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L49) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L104-L105)

```diff
-           const ZZ = await this.fetchCount();
-           null === this.count && (this.count = ZZ)
+           return await Th.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L107` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L51) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", ZZ)
+           return console.error("Failed to setup Firebase SDK:", hh), null
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L110-L133` → after: `L54-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L54-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L54-L109) · [Before (L110-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(ZZ) {
-         ZZ !== this.count && (this.count = ZZ, this.onChange())
-       }
-     }
-     var oZ = QZ(2522);
-     class nZ {
-       constructor(ZZ) {
-         this.discordSdk = ZZ
-       }
-       async getSkus() {
-         const {
-           skus: ZZ
-         } = await (0, oZ.e)("getSkus", this.discordSdk.commands.getSkus()), fZ = CZ.f.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const hh = await Promise.all([Bh.e(343), Bh.e(342)]).then((() => Bh(44332))),
+           bh = await Promise.all([Bh.e(343), Bh.e(344)]).then((() => Bh(44365))),
+           Hh = await Promise.all([Bh.e(343), Bh.e(345)]).then((() => Bh(44367))),
+           th = hh.initializeApp({
+             ...nh,
+             measurementId: Vh.bloxdGa4MeasurementId
+           });
+         (0, Vh.setUpGtag)(), window.gtag("config", Vh.bloxdGa4MeasurementId), (0, Vh.markBloxdGa4Configured)(), (0, kh.e)();
+         const fh = bh.getAnalytics(th),
+           Xh = {
+             portal: Oh.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         bh.setUserProperties(fh, Xh);
+         const Kh = Hh.initializeAuth(th, {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L152-L155` → after: `L112-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L112-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L112-L138) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L152-L155)

```diff
-         return await (0, oZ.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", fZ)), () => {
-           (0, oZ.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", fZ)).catch((ZZ => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ZZ)
-           }))
+         class Lh extends Th {
+           setUserProperties(hh) {
+             bh.setUserProperties(fh, hh)
+           }
+           onIdTokenChanged(hh) {
+             Hh.onIdTokenChanged(Kh, hh)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(hh) {
+             var bh;
+             const Bh = await Hh.signInWithPopup(Kh, Ch[hh]);
+             return null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.user) && void 0 !== bh ? bh : null
+           }
+           async getCurrentUser(hh) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L157-L202` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L140-L146) · [Before (L157-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L157-L202)

```diff
-       }
-     }
-     var JZ = function(ZZ) {
-         return ZZ.APPLICATION_COMMANDS = "applications.commands", ZZ.IDENTIFY = "identify", ZZ.GUILDS = "guilds", ZZ.READ_DM_CHANNELS = "dm_channels.read", ZZ.WRITE_ACTIVITIES = "rpc.activities.write", ZZ
-       }(JZ || {}),
-       cZ = function(ZZ) {
-         return ZZ[ZZ.PLAYING = 0] = "PLAYING", ZZ
-       }(cZ || {});
-     class bZ {
-       constructor(ZZ) {
-         this.discordSdk = ZZ, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hZ((async () => {
-           const {
-             participants: ZZ
-           } = await (0, oZ.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return ZZ.length
-         }), (ZZ => (0, oZ.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (fZ => {
- ... (30 more removed lines; see GitHub link above)
+         async function ph(hh, bh) {
+           const Bh = await Zh.appBridge.request(`${hh}.${bh}`, {});
+           if (null === Bh) return null;
+           const xh = "google" === hh ? Hh.GoogleAuthProvider.credential(Bh.idToken) : wh.credential({
+             idToken: Bh.idToken
+           });
+           return (await Hh.signInWithCredential(Kh, xh)).user
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L204-L242` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L148-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L148-L165) · [Before (L204-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(ZZ) {
-         const fZ = ++this.activityUpdateId,
-           {
-             primary: QZ,
-             secondary: aZ
-           } = "homePage" === ZZ ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await qZ();
-         var sZ, GZ;
-         fZ === this.activityUpdateId && (this.presence = {
-           details: QZ,
-           state: aZ,
-           partyCap: (sZ = "homePage" === ZZ, GZ = (0, yZ.h)((0, yZ.e)()), sZ || GZ ? zZ.b : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class dh extends Th {
+           setUserProperties(hh) {
+             bh.setUserProperties(fh, hh)
+           }
+           onIdTokenChanged(hh) {
+             Hh.onIdTokenChanged(Kh, hh)
+           }
+           canSignIn(hh) {
+             return null !== (0, Rh.d)(hh)
+           }
+           async signInWithPopup(hh) {
+             const bh = (0, Rh.d)(hh);
+             if (null === bh) return console.warn(`The app can't sign in with ${hh}; check canSignIn first`), null;
+             try {
+               return await ph(bh, "signIn")
+             } catch (Bh) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L245-L253` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L168-L190) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L245-L253)

```diff
-         })).catch((fZ => {
-           console.error(`Failed to update Discord activity rich presence with description="${ZZ}":`, fZ)
-         }))
-       }
-       async invite(ZZ, fZ) {
-         try {
-           return await (0, oZ.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (aZ) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", aZ)
+           async getCurrentUser(hh) {
+             const bh = await ih(hh);
+             if (null !== bh) return bh;
+             const Bh = (0, Rh.d)(hh);
+             if (null === Bh) return null;
+             try {
+               return await ph(Bh, "getCurrentUser")
+             } catch (xh) {
+               return console.error(`Failed to get the current ${hh} user from the app:`, xh), null
+             }
+           }
+           rememberCurrentUser() {
+             return Qh()
+           }
+           async getCurrentUserEmail(hh) {
+             return await Yh(hh)
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L255-L394` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L192) · [Before (L255-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/216.js#L255-L394)

```diff
-         const {
-           success: QZ
-         } = await (0, oZ.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: fZ,
-           custom_id: null !== ZZ && void 0 !== ZZ ? ZZ : void 0
-         }));
-         return QZ ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: ZZ,
-           guildId: fZ
-         } = this.getCurrentChannelAndGuild();
- ... (124 more removed lines; see GitHub link above)
+         return (0, vh.isMobileApp)() ? (await Zh.appBridge.ready, new dh) : new Lh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L4-L11)

```diff
-   11006: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => kG,
-       e: () => Za,
-       f: () => Jp,
-       g: () => wQ
-     });
-     var aZ = {};
+   11030: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L6-L49) · [Before (L13-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L13-L200)

```diff
-       c: () => ka,
-       k: () => Ya,
-       g: () => Da,
-       m: () => ea,
-       p: () => La,
-       q: () => Is,
-       v: () => Ea,
-       s: () => ta,
-       x: () => vs,
-       A: () => Gs,
-       D: () => Ks,
-       F: () => Ma,
-       G: () => Xa,
-       H: () => ys,
-       J: () => gs,
-       L: () => Cs,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => ih
+     });
+     var xh = Bh(11038),
+       Vh = Bh(741),
+       kh = Bh(419),
+       Oh = Bh(2374),
+       vh = Bh(1748),
+       Zh = Bh(19),
+       Rh = Bh(1480),
+       nh = Bh(104),
+       oh = Bh(1467),
+       Wh = Bh(1514),
+       Th = Bh(3138);
+     const Hh = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L51-L55) · [Before (L202-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L202-L344)

```diff
-       vZ = rZ.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class uZ extends Error {
-       constructor(ZZ) {
-         var fZ;
-         super(), fZ = this, this.issues = [], this.addIssue = ZZ => {
-           this.issues = [...this.issues, ZZ]
-         }, this.addIssues = function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           fZ.issues = [...fZ.issues, ...ZZ]
-         };
-         const QZ = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, QZ) : this.__proto__ = QZ, this.name = "ZodError", this.issues = ZZ
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       th = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L57-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L57-L82) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L346-L349)

```diff
-       if (void 0 !== sZ.message) return {
-         ...sZ,
-         path: GZ,
-         message: sZ.message
+     async function fh() {
+       const hh = (0, vh.c)(),
+         {
+           verb: bh,
+           title: Bh
+         } = await async function(hh) {
+           var bh;
+           const Bh = "Playing";
+           if ((0, kh.K)(hh)) return {
+             verb: Bh,
+             title: "Bloxd"
+           };
+           const xh = (0, nh.q)(hh);
+           var Vh;
+           if (null !== xh) return {
+             verb: null !== (Vh = th[hh]) && void 0 !== Vh ? Vh : Hh[xh.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L84-L89) · [Before (L351-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L351-L360)

```diff
-       let yZ = "";
-       const rZ = aZ.filter((ZZ => !!ZZ)).slice().reverse();
-       for (const NZ of rZ) yZ = NZ(pZ, {
-         data: fZ,
-         defaultError: yZ
-       }).message;
-       return {
-         ...sZ,
-         path: GZ,
-         message: yZ
+       const xh = `${bh} in ${Bh}`;
+       return (0, kh.K)(hh.lobbyName) ? {
+         primary: xh
+       } : {
+         primary: xh,
+         secondary: `Lobby ${hh.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L94-L107) · [Before (L375-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       WU() {
-         "valid" === this.value && (this.value = "WU")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of fZ) {
-           if ("aborted" === aZ.status) return cZ;
-           "WU" === aZ.status && ZZ.WU(), QZ.push(aZ.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(hh, bh, Bh) {
+         this.fetchCount = hh, this.subscribeToCount = bh, this.onChange = Bh, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((hh => {
+           this.set(hh)
+         })).catch((hh => {
+           console.error("Failed to follow the Discord Activity's participants:", hh)
+         }));
+         try {
+           const hh = await this.fetchCount();
+           null === this.count && (this.count = hh)
+         } catch (hh) {
+           console.error("Failed to get the Discord Activity's participants:", hh)
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L110-L111) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L395-L405)

```diff
-       static async mergeObjectAsync(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of fZ) {
-           const ZZ = await aZ.key,
-             fZ = await aZ.value;
-           QZ.push({
-             key: ZZ,
-             value: fZ
-           })
-         }
-         return JZ.mergeObjectSync(ZZ, QZ)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L113-L114) · [Before (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L407-L421)

```diff
-       static mergeObjectSync(ZZ, fZ) {
-         const QZ = {};
-         for (const aZ of fZ) {
-           const {
-             key: fZ,
-             value: sZ
-           } = aZ;
-           if ("aborted" === fZ.status) return cZ;
-           if ("aborted" === sZ.status) return cZ;
-           "WU" === fZ.status && ZZ.WU(), "WU" === sZ.status && ZZ.WU(), "__proto__" === fZ.value || "undefined" === typeof sZ.value && !aZ.alwaysSet || (QZ[fZ.value] = sZ.value)
-         }
-         return {
-           status: ZZ.value,
-           value: QZ
-         }
+       set(hh) {
+         hh !== this.count && (this.count = hh, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L117) · [Before (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L424-L455)

```diff
-     const cZ = Object.freeze({
-         status: "aborted"
-       }),
-       bZ = ZZ => ({
-         status: "WU",
-         value: ZZ
-       }),
-       AZ = ZZ => ({
-         status: "valid",
-         value: ZZ
-       }),
-       WZ = ZZ => "aborted" === ZZ.status,
-       SZ = ZZ => "WU" === ZZ.status,
-       LZ = ZZ => "valid" === ZZ.status,
-       eZ = ZZ => "undefined" !== typeof Promise && ZZ instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var mh = Bh(2543);
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L119-L120) · [Before (L457-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L457-L476)

```diff
-       constructor(ZZ, fZ, QZ, aZ) {
-         this._cachedPath = [], this.parent = ZZ, this.data = fZ, this._path = QZ, this._key = aZ
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const HZ = (ZZ, fZ) => {
-       if (LZ(fZ)) return {
-         success: !0,
-         data: fZ.value
-       };
-       if (!ZZ.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(hh) {
+         this.discordSdk = hh
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L122-L129) · [Before (L478-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/217.js#L478-L497)

```diff
-     };
- 
-     function PZ(ZZ) {
-       if (!ZZ) return {};
-       const {
-         errorMap: fZ,
-         invalid_type_error: QZ,
-         required_error: aZ,
-         description: sZ
-       } = ZZ;
-       if (fZ && (QZ || aZ)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (fZ) return {
-         errorMap: fZ,
-         description: sZ
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: hh
+         } = await (0, mh.e)("getSkus", this.discordSdk.commands.getSkus()), bh = Wh.f.get().getCurrentLanguageCode();
+         return hh.map((hh => {
+           let {
+             id: Bh,
+             price: Vh
```
