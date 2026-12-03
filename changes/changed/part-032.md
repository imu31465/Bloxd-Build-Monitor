# Changed — Bundle Modifications Report (Part 032 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `32 / 90` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/656.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/656.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a)

#### 2. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/656.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/656.js#L6)

```diff
-       e: () => ZU
+       ensureLocalBloxdTypes: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L8-L15` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/656.js#L8-L66) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/656.js#L8-L15)

```diff
-     var qU = yU(39975),
-       RU = yU(40012),
-       DU = yU(43371),
-       VU = yU(39979),
-       kU = yU(40088);
-     class MU {
-       constructor(UU, oU, yU, qU) {
-         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+     var tU = FU(6402),
+       aU = FU(56316),
+       gU = FU(56312),
+       pU = FU(40140),
+       nU = FU(40149),
+       NU = FU(40156);
+     const dU = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function AU(UU) {
+       return UU.replace(/^\//, "")
+     }
+ 
+     function oU(UU) {
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L159` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/656.js#L71-L94) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/656.js#L159)

```diff
-       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
+       const uU = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const tU of Object.values(pU.f)) uU[tU.specifier] = [`.${tU.typesVfsPath}`];
+       const FU = [];
+       for (const tU of UU)
+         for (const UU of Object.keys(tU.files)) FU.push(AU((0, nU.s)(tU.name, UU)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/656.js` (Changed code · before: `L161-L427` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cfe50f2385690767b958d02b87e4b277f107d25215711123d720d1f296ce9b1a) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/656.js#L96-L107) · [Before (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/656.js#L161-L427)

```diff
-     const nU = ZU("DXT1"),
-       TU = ZU("DXT3"),
-       hU = ZU("DXT5"),
-       PU = ZU("DX10");
-     class pU {
-       static GetDDSInfo(UU) {
-         const oU = new Int32Array(UU.buffer, UU.byteOffset, 31),
-           yU = new Int32Array(UU.buffer, UU.byteOffset, 35);
-         let qU = 1;
-         oU[2] & kU && (qU = Math.max(1, oU[7]));
-         const RU = oU[21],
-           DU = RU === PU ? yU[32] : 0;
-         let VU = 0;
-         switch (RU) {
-           case 113:
-             VU = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function bU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const FU = new Set(uU.map((UU => UU.name))),
+         WU = Object.values(pU.f).flatMap((uU => {
+           const tU = AU(uU.typesVfsPath),
+             aU = `${oU(uU)}/package.json`;
+           return [...FU.has(uU.name) ? Object.entries(uU.files).map((FU => {
+             let [tU, aU] = FU;
+             return (0, NU.O)(UU, AU((0, nU.s)(uU.name, tU)), aU)
+           })) : [], (0, NU.O)(UU, tU, uU.types), (0, NU.O)(UU, aU, KU(uU))]
+         }));
+       await Promise.all([(0, NU.O)(UU, "node_modules/@bloxd/index.d.ts", tU.default), (0, NU.O)(UU, "node_modules/@bloxd/globals.d.ts", gU.e), (0, NU.O)(UU, "node_modules/@bloxd/lib.d.ts", aU.d), (0, NU.O)(UU, "node_modules/@bloxd/package.json", dU), (0, NU.O)(UU, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/657.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/657.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L2)

```diff
- export const ids = [656, 657];
+ export const ids = [657];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L4)

```diff
-   56225: (UU, oU, yU) => {
+   56716: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L6)

```diff
-       _DDSTextureLoader: () => DU
+       installImageBitmapTextureLoader: () => dU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L12` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L17) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L8-L12)

```diff
-     var qU = yU(43371),
-       RU = yU(56209);
-     class DU {
-       constructor() {
-         this.supportCascades = !0
+     var tU = FU(43654),
+       aU = FU(56723),
+       gU = FU(5196);
+ 
+     function pU(UU, uU) {
+       if ("string" === typeof UU) {
+         const FU = (0, gU.k)(UU);
+         return FU ? new Blob([(0, gU.d)(FU.base64)], {
+           type: FU.mimeType || uU
+         }) : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L14-L32` → after: `L19-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L19-L30) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L14-L32)

```diff
-       loadCubeData(UU, oU, yU, DU) {
-         const VU = oU.Ep();
-         let kU, MU = !1,
-           ZU = 1e3;
-         if (Array.isArray(UU))
-           for (let qU = 0; qU < UU.length; qU++) {
-             const yU = UU[qU];
-             kU = RU.DDSTools.GetDDSInfo(yU), oU.width = kU.width, oU.height = kU.height, MU = (kU.isRGB || kU.isLuminance || kU.mipmapCount > 1) && oU.generateMipMaps, VU._unpackFlipY(kU.isCompressed), RU.DDSTools.UploadDDSLevels(VU, oU, yU, kU, MU, 6, -1, qU), kU.isFourCC || 1 ! … [truncated]
-           } else {
-             const DU = UU;
-             kU = RU.DDSTools.GetDDSInfo(DU), oU.width = kU.width, oU.height = kU.height, yU && (kU.sphericalPolynomial = new qU.d), MU = (kU.isRGB || kU.isLuminance || kU.mipmapCount > 1) && oU.generateMipMaps, VU._unpackFlipY(kU.isCompressed), RU.DDSTools.UploadDDSLevels(VU, oU, … [truncated]
-           }
-         VU._setCubeMapTextureParams(oU, MU, ZU), oU.isReady = !0, oU.onLoadedObservable.notifyObservers(oU), oU.onLoadedObservable.clear(), DU && DU({
-           isDDS: !0,
-           width: oU.width,
-           info: kU,
- ... (3 more removed lines; see GitHub link above)
+       return UU instanceof Blob ? UU : new Blob([UU], {
+         type: uU
+       })
+     }
+     const nU = function(UU, uU, FU, tU) {
+       let gU, nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+         NU = arguments.length > 5 ? arguments[5] : void 0,
+         dU = arguments.length > 6 ? arguments[6] : void 0;
+       try {
+         gU = pU(UU, nU)
+       } catch {
+         gU = null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L34-L40` → after: `L32-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L32-L63) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L34-L40)

```diff
-       loadData(UU, oU, yU) {
-         const qU = RU.DDSTools.GetDDSInfo(UU),
-           DU = (qU.isRGB || qU.isLuminance || qU.mipmapCount > 1) && oU.generateMipMaps && Math.max(qU.width, qU.height) >> qU.mipmapCount - 1 === 1;
-         yU(qU.width, qU.height, DU, qU.isFourCC, (() => {
-           RU.DDSTools.UploadDDSLevels(oU.Ep(), oU, UU, qU, DU, 1)
-         }))
-       }
+       return gU ? (createImageBitmap(gU, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none",
+         ...NU
+       }).then((UU => {
+         uU(UU)
+       }), (() => {
+         (0, aU.d)(UU, uU, FU, tU, nU, NU, dU)
+       })), null) : (0, aU.d)(UU, uU, FU, tU, nU, NU, dU)
+     };
+     let NU = "idle";
+ 
+     function dU() {
+       "idle" === NU && "function" === typeof createImageBitmap && (NU = "pending", async function() {
+         const UU = document.createElement("canvas");
+         UU.width = 1, UU.height = 2;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L43` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L66) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L43)

```diff
-   56214: (UU, oU, yU) => {
+   56723: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L45` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L68-L69) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L45)

```diff
-       e: () => ZU
+       c: () => tU.g,
+       d: () => tU.o
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/657.js` (Changed code · before: `L47-L468` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ceR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-24fe4b76c9df34ccc60931d96a241cee76b154486e18bd1465034fd1ca0408ce) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/657.js#L71-L72) · [Before (L47-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/657.js#L47-L468)

```diff
-     var qU = yU(39975),
-       RU = yU(40012),
-       DU = yU(43371),
-       VU = yU(39979),
-       kU = yU(40088);
-     class MU {
-       constructor(UU, oU, yU, qU) {
-         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
-       }
-     }
-     class ZU {
-       static _NearestPow2Floor(UU) {
-         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
-         if (!UU.isCube) return null;
- ... (406 more removed lines; see GitHub link above)
+     var tU = FU(43811);
+     (0, tU.t)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/658.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/658.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L4-L6)

```diff
-   56237: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       _ENVTextureLoader: () => OU
+   56795: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => gU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L18` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L9) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L8-L18)

```diff
-     var qU = yU(43315),
-       RU = yU(39975),
-       DU = yU(40012),
-       VU = yU(43371),
-       kU = yU(43224),
-       MU = yU(43375),
-       ZU = (yU(43476), yU(56240)),
-       nU = yU(41680),
-       TU = (yU(56249), yU(56269), yU(43449));
-     const hU = "image/png",
-       PU = [134, 22, 135, 150, 246, 214, 150, 54];
+     var tU = FU(56789),
+       aU = FU(56798);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L21-L28` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L12-L20) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L21-L28)

```diff
-       const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-       let yU = 0;
-       for (let VU = 0; VU < PU.length; VU++)
-         if (oU.getUint8(yU++) !== PU[VU]) return nU.d.Error("Not a babylon environment map"), null;
-       let qU, RU = "";
-       for (; qU = oU.getUint8(yU++);) RU += String.fromCharCode(qU);
-       let DU = JSON.parse(RU);
-       return DU = mU(DU), DU.binaryDataPosition = yU, DU.specular && (DU.specular.lodGenerationScale = DU.specular.lodGenerationScale || .8), DU
+       (0, aU.b)(UU), (0, tU.r)(UU);
+       const uU = UU._surfaces;
+       for (const FU of uU) FU._renderingContexts.length = 0, FU._ro?.disconnect(), FU._context.unconfigure();
+       uU.length = 0;
+       try {
+         UU._disposeManagedResources?.(), UU._disposeStorageBuffers?.()
+       } finally {
+         UU._device.destroy()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L32-L36` → after: `L38-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L38-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L38-L76) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L32-L36)

```diff
-       if (UU.version > 2) throw new Error(`Unsupported babylon environment map version "${UU.version}". Latest supported version is "2".`);
-       return 2 === UU.version ? UU : UU = {
-         ...UU,
-         version: 2,
-         imageType: hU
+       return "clientWidth" in UU
+     }
+     var nU = 1;
+ 
+     function NU(UU, uU, FU) {
+       const NU = uU.getContext("webgpu");
+       NU || (0, tU.c)(54), pU(uU) && uU.setAttribute("data-engine", aU);
+       const dU = FU?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         AU = FU?.srgb ? (oU = dU).endsWith("-srgb") ? oU : `${oU}-srgb` : dU;
+       var oU;
+       const WU = FU?.alphaMode ?? "opaque";
+       NU.configure({
+         device: UU._device,
+         format: dU,
+         alphaMode: WU,
+         viewFormats: [AU]
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L40-L50` → after: `L80-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L80-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L80-L104) · [Before (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L40-L50)

```diff
-     function CU(UU, oU) {
-       const yU = (oU = mU(oU)).specular;
-       let qU = Math.log2(oU.width);
-       if (qU = Math.round(qU) + 1, yU.mipmaps.length !== 6 * qU) throw new Error(`Unsupported specular mipmaps number "${yU.mipmaps.length}"`);
-       const RU = new Array(qU);
-       for (let DU = 0; DU < qU; DU++) {
-         RU[DU] = new Array(6);
-         for (let qU = 0; qU < 6; qU++) {
-           const VU = yU.mipmaps[6 * DU + qU];
-           RU[DU][qU] = new Uint8Array(UU.buffer, UU.byteOffset + oU.binaryDataPosition + VU.position, VU.length)
-         }
+     function dU(UU) {
+       const uU = UU._context.getCurrentTexture(),
+         FU = UU.scRT;
+       FU._colorTexture = uU, FU._colorView = uU.createView({
+         format: UU.format
+       }), FU._width = uU.width, FU._height = uU.height
+     }
+ 
+     function AU(UU) {
+       const uU = UU.canvas;
+       if (!pU(uU)) return;
+       const FU = UU._w ?? uU.clientWidth,
+         tU = UU._h ?? uU.clientHeight;
+       if (!(FU > 0 && tU > 0)) return;
+       const aU = Math.min(globalThis.devicePixelRatio || 1, UU.maxDevicePixelRatio);
+       oU(UU, FU * aU | 0, tU * aU | 0)
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L56-L58` → after: `L110-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L110-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L110-L140) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L56-L58)

```diff
-       oU = mU(oU);
-       const yU = new Array(6),
-         qU = oU.irradiance?.irradianceTexture;
+       return -1 !== UU._renderingContexts.indexOf(uU)
+     }
+ 
+     function xU(UU, uU) {
+       return -1 === UU._renderingContexts.indexOf(uU) && (UU._renderingContexts.push(uU), !0)
+     }
+     var LU = null;
+     var eU = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function bU(UU, uU) {
+       const gU = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...LU ? LU() : {}
+       });
+       gU || (0, tU.c)(47);
+       const pU = LU?.deviceFeatures?.(gU, uU) ?? function(UU) {
+           return eU.filter((uU => UU.features.has(uU)))
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L60-L64` → after: `L142-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L142-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L142-L149) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L60-L64)

```diff
-         if (6 !== qU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${qU.faces.length}"`);
-         for (let RU = 0; RU < 6; RU++) {
-           const DU = qU.faces[RU];
-           yU[RU] = new Uint8Array(UU.buffer, UU.byteOffset + oU.binaryDataPosition + DU.position, DU.length)
-         }
+         const [{
+           wrapRenderableForFO: UU,
+           lightFoVersion: uU,
+           applyLightFoOffset: tU
+         }, {
+           makePackMeshWorld: aU
+         }] = await Promise.all([FU.e(711).then((() => FU(67417))), FU.e(712).then((() => FU(67424)))]);
+         KU = UU, xU = aU, bU = uU, qU = tU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L66` → after: `L151-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L151-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L151-L174) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L66)

```diff
-       return yU
+       const CU = {
+           _device: nU
+         },
+         vU = [CU];
+       return Object.assign(CU, {
+         engine: CU,
+         surfaces: vU,
+         _surfaces: vU,
+         _device: nU,
+         _options: uU,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: oU,
+         useFloatingOrigin: WU,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L70-L82` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L178) · [Before (L70-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L70-L82)

```diff
-       const qU = (yU = mU(yU)).specular;
-       if (!qU) return Promise.resolve([]);
-       UU._lodGenerationScale = qU.lodGenerationScale;
-       const DU = [],
-         VU = CU(oU, yU);
-       DU.push(eU(UU, VU, yU.imageType));
-       const kU = yU.irradiance?.irradianceTexture;
-       if (kU) {
-         const qU = wU(oU, yU);
-         let VU = null;
-         yU.irradiance?.irradianceTexture?.dominantDirection && (VU = RU.q.FromArray(yU.irradiance.irradianceTexture.dominantDirection)), DU.push(lU(UU, qU, kU.size, yU.imageType, VU))
-       }
-       return Promise.all(DU)
+       oU(UU, uU, FU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L84-L104` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L180-L182) · [Before (L84-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L84-L104)

```diff
-     async function FU(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU) {
-       return await new Promise(((TU, hU) => {
-         if (yU) {
-           const yU = oU.createTexture(null, !0, !0, null, 1, null, (UU => {
-             hU(UU)
-           }), UU);
-           qU?.onEffectCreatedObservable.addOnce((kU => {
-             kU.executeWhenCompiled((() => {
-               qU.externalTextureSamplerBinding = !0, qU.onApply = qU => {
-                 qU._bindTexture("textureSampler", yU), qU.setFloat2("scale", 1, oU._features.needsInvertingBitmap && UU instanceof ImageBitmap ? -1 : 1)
-               }, oU.scenes.length && (oU.scenes[0].postProcessManager.directRender([qU], ZU, !0, DU, VU), oU.restoreDefaultFramebuffer(), yU.dispose(), URL.revokeObjectURL(RU), TU())
-             }))
-           }))
-         } else {
-           if (oU._uploadImageToTexture(nU, UU, DU, VU), kU) {
-             const yU = MU[VU];
- ... (5 more removed lines; see GitHub link above)
+ 
+     function CU(UU) {
+       UU._animFrameId && cancelAnimationFrame(UU._animFrameId), UU._animFrameId = 0, UU._renderFn = null, UU._flushGpuRetirements?.(UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L106-L138` → after: `L184-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L184-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L184-L198) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L106-L138)

```diff
-     async function eU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hU;
-       const qU = UU.Ep();
-       UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, qU.updateTextureSamplingMode(3, UU), await sU(UU, oU, !0, yU), UU.isReady = !0
-     }
-     async function lU(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hU,
-         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const DU = UU.Ep(),
-         VU = new kU.b(DU, 5),
-         ZU = new MU.c(DU, VU);
-       UU._irradianceTexture = ZU, ZU._dominantDirection = RU, VU.isCube = !0, VU.format = 5, VU.type = 0, VU.generateMipMaps = !0, VU._cachedAnisotropicFilteringLevel = null, VU.generateMipMaps = !0, VU.width = yU, VU.height = yU, DU.updateTextureSamplingMode(3, VU), await sU(VU, … [truncated]
-     }
-     async function sU(UU, oU, RU) {
-       let VU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hU;
-       if (!(0, qU.i)(UU.width)) throw new Error("Texture size must be a power of two");
- ... (17 more removed lines; see GitHub link above)
+ 
+     function vU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.surfaces;
+       if (FU !== UU.surfaces)
+         for (let aU = FU.length; aU--;) FU[aU].engine !== UU && (0, tU.c)(49);
+       iU(UU, uU, FU)
+     }
+ 
+     function iU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU._surfaces,
+         tU = 0;
+       for (let gU = FU.length; gU--;) tU += FU[gU]._renderingContexts.length;
+       if (!tU) return UU.drawCallCount = 0, UU._flushGpuRetirements?.(UU);
+       const aU = UU._device.createCommandEncoder({
+         label: "frame"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L140-L188` → after: `L200-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L200-L209) · [Before (L140-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L140-L188)

```diff
-       else if (UU._isRGBD = !0, UU.invertY = !0, mU) {
-         const oU = 3;
-         KU = {};
-         const yU = UU._lodGenerationScale,
-           qU = UU._lodGenerationOffset;
-         for (let RU = 0; RU < oU; RU++) {
-           const DU = (nU - 1) * yU + qU,
-             VU = qU + (DU - qU) * (1 - RU / (oU - 1)),
-             ZU = Math.round(Math.min(Math.max(VU, 0), DU)),
-             TU = new kU.b(PU, 2);
-           TU.isCube = !0, TU.invertY = !0, TU.generateMipMaps = !1, PU.updateTextureSamplingMode(2, TU);
-           const hU = new MU.c(null);
-           switch (hU._isCube = !0, hU._texture = TU, KU[ZU] = hU, RU) {
-             case 0:
-               UU._lodTextureLow = hU;
-               break;
- ... (33 more removed lines; see GitHub link above)
+       UU._currentEncoder = aU, UU._currentDelta = uU;
+       try {
+         UU._gpuTimerBegin?.(aU), tU = 0;
+         for (let UU = 0; UU < FU.length; UU++) {
+           const uU = FU[UU];
+           uU._capturePreFrame?.(uU), dU(uU);
+           const aU = uU._renderingContexts;
+           for (let UU = 0; UU < aU.length; UU++) {
+             const uU = aU[UU];
+             uU._update(), tU += uU._drawCallsPre + uU._record()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L192-L204` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L212-L215) · [Before (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L192-L204)

```diff
-       if (await Promise.all(sU), oU.length < nU) {
-         let yU;
-         const qU = Math.pow(2, nU - 1 - oU.length),
-           RU = qU * qU * 4;
-         switch (UU.type) {
-           case 0:
-             yU = new Uint8Array(RU);
-             break;
-           case 2:
-             yU = new Uint16Array(RU);
-             break;
-           case 1:
-             yU = new Float32Array(RU)
+         const uU = UU._currentEncoder;
+         for (let UU = 0; UU < FU.length; UU++) {
+           const tU = FU[UU];
+           tU._captureService?.(tU, uU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L206-L207` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L217-L219) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L206-L207)

```diff
-         for (let DU = oU.length; DU < nU; DU++)
-           for (let oU = 0; oU < 6; oU++) PU._uploadArrayBufferViewToTexture(wU?.texture || UU, yU, oU, DU)
+         UU._gpuTimerEnd?.(uU), UU._cbs[0] = uU.finish(), UU._device.queue.submit(UU._cbs), UU._flushGpuRetirements?.(UU), UU.drawCallCount = tU, UU._gpuTimerResolve?.()
+       } finally {
+         UU._currentEncoder = void 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L209-L211` → after: `L221-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L221-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L221-L243) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L209-L211)

```diff
-       if (wU) {
-         const oU = UU._irradianceTexture;
-         UU._irradianceTexture = null, PU._releaseTexture(UU), wU._swapAndDie(UU), UU._irradianceTexture = oU
+     }
+   },
+   56758: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU,
+       g: () => gU,
+       k: () => tU
+     });
+     var tU = globalThis.GPUTextureUsage,
+       aU = globalThis.GPUBufferUsage,
+       gU = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   56798: (UU, uU, FU) => {
+     function tU(UU) {
+       aU(UU.splice(0))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L217` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L248-L252) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L217)

```diff
-       const yU = (oU = mU(oU)).irradiance;
+       UU._flushGpuRetirements ??= pU, (UU._retirements ??= []).push(uU)
+     }
+ 
+     function pU(UU) {
+       const uU = UU._retirements;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L219-L220` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L254-L260) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L219-L220)

```diff
-       const qU = new VU.d;
-       RU.q.FromArrayToRef(yU.x, 0, qU.x), RU.q.FromArrayToRef(yU.y, 0, qU.y), RU.q.FromArrayToRef(yU.z, 0, qU.z), RU.q.FromArrayToRef(yU.xx, 0, qU.xx), RU.q.FromArrayToRef(yU.yy, 0, qU.yy), RU.q.FromArrayToRef(yU.zz, 0, qU.zz), RU.q.FromArrayToRef(yU.yz, 0, qU.yz), RU.q.FromArray … [truncated]
+       UU._retirements = null;
+       const FU = UU._retiring ??= new Set;
+       FU.add(uU), queueMicrotask((() => {
+         UU._device.queue.onSubmittedWorkDone().then((() => {
+           FU.delete(uU), tU(uU)
+         })).catch((() => {}))
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L222-L245` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L262-L266) · [Before (L222-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L222-L245)

```diff
-     var aU = yU(56276);
-     class OU {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(UU, oU, yU, qU, RU) {
-         if (Array.isArray(UU)) return;
-         const DU = pU(UU);
-         if (DU) {
-           oU.width = DU.width, oU.height = DU.width;
-           try {
-             (0, aU.e)(), rU(oU, DU), KU(oU, UU, DU).then((() => {
-               oU.isReady = !0, oU.onLoadedObservable.notifyObservers(oU), oU.onLoadedObservable.clear(), qU && qU()
-             }), (UU => {
-               RU?.("Can not upload environment levels", UU)
-             }))
- ... (8 more removed lines; see GitHub link above)
+ 
+     function nU(UU) {
+       const uU = UU._retirements,
+         FU = UU._retiring;
+       UU._retirements = null, UU._retiring = null, uU && tU(uU), FU?.forEach(tU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L252-L267` → after: `L279-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L279-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L279-L313) · [Before (L252-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L252-L267)

```diff
-     var qU = yU(56214),
-       RU = yU(43375);
-     let DU = !1;
- 
-     function VU() {
-       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
+     var tU = FU(56758);
+ 
+     function aU(UU) {
+       const uU = UU.size;
+       return "canvas" in uU ? uU.canvas : uU
+     }
+ 
+     function gU(UU) {
+       return {
+         _descriptor: UU,
+         _resolveSize: aU,
+         _colorTexture: null,
+         _colorView: null,
+         _depthTexture: null,
+         _depthView: null,
+         _width: 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L269-L270` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L315-L322) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L269-L270)

```diff
-         set: function(UU) {
-           this._texture && (this._texture._sphericalPolynomial = UU)
+         format: FU.format,
+         sampleCount: FU.samples,
+         usage: tU.k.RENDER_ATTACHMENT | tU.k.TEXTURE_BINDING | tU.k.COPY_SRC | tU.k.COPY_DST
+       }), UU._colorView = UU._colorTexture.createView()), FU.dFormat && (UU._depthTexture = NU.createTexture({
+         label: FU.lbl,
+         size: {
+           width: gU,
+           height: pU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L272-L274` → after: `L324-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L324-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L324-L397) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L272-L274)

```diff
-         enumerable: !0,
-         configurable: !0
-       }))
+         format: FU.dFormat,
+         sampleCount: FU.samples,
+         usage: tU.k.RENDER_ATTACHMENT | tU.k.TEXTURE_BINDING
+       }), UU._depthView = UU._depthTexture.createView())
+     }
+ 
+     function nU(UU) {
+       if (!UU || UU._eager && !UU._disposeAttachments) return;
+       const uU = UU._colorTexture,
+         FU = UU._depthTexture;
+       if (UU._colorTexture = UU._depthTexture = null, UU._colorView = UU._depthView = null, UU._width = UU._height = 0, UU._disposeAttachments) UU._disposeAttachments(uU, FU);
+       else try {
+         uU?.destroy()
+       } finally {
+         !1 !== UU._ownsDepthTexture && FU?.destroy()
+       }
+ ... (58 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L277` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L400) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L277)

```diff
-   56214: (UU, oU, yU) => {
+   56769: (UU, uU, FU) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L281-L288` → after: `L404-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L404-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L404-L427) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L281-L288)

```diff
-     var qU = yU(39975),
-       RU = yU(40012),
-       DU = yU(43371),
-       VU = yU(39979),
-       kU = yU(40088);
-     class MU {
-       constructor(UU, oU, yU, qU) {
-         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+     var tU = null,
+       aU = "nearest",
+       gU = "clamp-to-edge",
+       pU = {
+         minFilter: aU,
+         magFilter: aU,
+         mipmapFilter: aU,
+         addressModeU: gU,
+         addressModeV: gU,
+         addressModeW: gU,
+         maxAnisotropy: 1
+       };
+ 
+     function nU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L291-L293` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L432-L446) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L291-L293)

```diff
-     class ZU {
-       static _NearestPow2Floor(UU) {
-         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+   },
+   56807: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => IU,
+       h: () => MU
+     });
+     var tU = FU(56793),
+       aU = FU(56789);
+ 
+     function gU(UU, uU) {
+       uU._passes.length = 0, UU._currentProcessedTask = uU;
+       try {
+         uU.record()
+       } finally {
+         UU._currentProcessedTask = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L295-L334` → after: `L448-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L448-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L448-L519) · [Before (L295-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L295-L334)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
-         if (!UU.isCube) return null;
-         UU.iW()?.Ep().flushFramebuffer();
-         const oU = UU.getSize().width,
-           yU = UU._sphericalPolynomialTargetSize,
-           qU = yU > 0 ? this._NearestPow2Floor(yU) : 0,
-           RU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
-           DU = qU > 0 && qU < oU && RU,
-           VU = DU ? Math.max(0, Math.round(Math.log2(oU / qU))) : 0,
-           kU = DU ? Math.max(1, Math.floor(oU / Math.pow(2, VU))) : oU,
-           MU = UU.readPixels(0, VU, void 0, !1),
-           ZU = UU.readPixels(1, VU, void 0, !1);
-         let nU, TU;
-         UU.isRenderTarget ? (nU = UU.readPixels(3, VU, void 0, !1), TU = UU.readPixels(2, VU, void 0, !1)) : (nU = UU.readPixels(2, VU, void 0, !1), TU = UU.readPixels(3, VU, void 0, !1));
-         const hU = UU.readPixels(4, VU, void 0, !1),
-           PU = UU.readPixels(5, VU, void 0, !1),
- ... (24 more removed lines; see GitHub link above)
+     }
+     var pU = FU(56809);
+ 
+     function nU(UU) {
+       const uU = UU.worldMatrixVersion;
+       if (UU._viewVer === uU) return UU._viewCache;
+       const FU = UU._viewCache,
+         tU = UU.worldMatrix,
+         aU = UU._useFloatingOrigin,
+         gU = aU ? 0 : tU[12],
+         pU = aU ? 0 : tU[13],
+         nU = aU ? 0 : tU[14];
+       return FU[0] = tU[0], FU[1] = tU[4], FU[2] = tU[8], FU[3] = 0, FU[4] = tU[1], FU[5] = tU[5], FU[6] = tU[9], FU[7] = 0, FU[8] = tU[2], FU[9] = tU[6], FU[10] = tU[10], FU[11] = 0, FU[12] = -(tU[0] * gU + tU[1] * pU + tU[2] * nU), FU[13] = -(tU[4] * gU + tU[5] * pU + tU[6] * n … [truncated]
+     }
+     var NU = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L336-L337` → after: `L521-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L521-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L521-L538) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L336-L337)

```diff
-       static _AreaElement(UU, oU) {
-         return Math.atan2(UU * oU, Math.sqrt(UU * UU + oU * oU + 1))
+       return aU
+     }
+     var bU = FU(56811),
+       qU = new pU.h(1),
+       CU = new pU.c(qU.buffer);
+ 
+     function vU(UU) {
+       let uU = 0;
+       for (const FU of UU) uU += FU._lightVersion ?? 0;
+       return uU
+     }
+ 
+     function iU(UU, uU) {
+       UU.fill(0);
+       let FU = 0;
+       for (const tU of uU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L339-L357` → after: `L540-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L540-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L540-L719) · [Before (L339-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L339-L357)

```diff
-       static _DownsampleFace(UU, oU, yU, qU) {
-         const RU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
-           DU = yU * yU * qU,
-           VU = new Float32Array(DU),
-           kU = oU / yU,
-           MU = 1 / (kU * kU);
-         for (let nU = 0; nU < yU; nU++) {
-           const UU = Math.floor(nU * kU),
-             DU = Math.floor((nU + 1) * kU);
-           for (let ZU = 0; ZU < yU; ZU++) {
-             const TU = Math.floor(ZU * kU),
-               hU = Math.floor((ZU + 1) * kU),
-               PU = (nU * yU + ZU) * qU;
-             for (let yU = 0; yU < qU; yU++) {
-               let kU = 0;
-               for (let VU = UU; VU < DU; VU++)
- ... (3 more removed lines; see GitHub link above)
+       qU[0] = FU, UU[0] = CU[0]
+     }
+ 
+     function sU(UU, uU) {
+       let FU = uU._lightGpuState;
+       const tU = 16 + 16 * bU.b * 4;
+       if (FU && FU._byteSize === tU) return FU;
+       const aU = !FU;
+       FU?._buffer.destroy();
+       const gU = new pU.c(tU / 4);
+       return iU(gU, uU.lights), UU._applyLightFoOffset?.(gU, uU), FU = {
+         _buffer: eU(UU, gU),
+         _scratch: gU,
+         I5: vU(uU.lights) + (UU._lightFoVersion?.(uU) ?? 0),
+         _listVersion: uU._lightListVersion ?? 0,
+         _lightCount: uU.lights.length,
+ ... (164 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L360-L363` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L758-L760) · [Before (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L360-L363)

```diff
-         if (UU instanceof Float32Array) return VU;
-         const ZU = new(0, UU.constructor)(DU);
-         for (let nU = 0; nU < DU; nU++) ZU[nU] = VU[nU] + .5 | 0;
-         return ZU
+         AU.sort(cU), oU.sort(cU), FU && SU(UU, UU.engine, !1)
+       } catch (KU) {
+         throw dU._batchState?._release(void 0, gU ?? [NU]), KU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L365-L372` → after: `L762-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L762-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L762-L771) · [Before (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L365-L372)

```diff
-       static ConvertCubeMapToSphericalPolynomial(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const yU = oU > 0 ? this._NearestPow2Floor(oU) : 0;
-         if (yU > 0 && UU.size > yU) {
-           const oU = 5 === UU.format ? 4 : 3,
-             qU = ["right", "left", "up", "down", "front", "back"],
-             RU = {};
-           for (const DU of qU) RU[DU] = this._DownsampleFace(UU[DU], UU.size, yU, oU);
+       return FU && (! function(UU, uU) {
+         const FU = UU._config,
+           tU = UU._colorAttachment;
+         tU.view = uU._colorView, UU._renderPassDescriptor.colorAttachments = uU._colorView ? [tU] : [];
+         const aU = FU.depth ?? uU,
+           gU = aU._depthView;
+         let pU;
+         if (gU) {
+           const UU = aU._descriptor,
+             uU = (FU.depth ? aU._eager : !1 === FU.depthClear) ? "load" : "clear";
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L374-L377` → after: `L773-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L773-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L773-L777) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L374-L377)

```diff
-             ...UU,
-             ...RU,
-             size: yU
-           }
+             view: gU,
+             depthClearValue: UU.depthClearValue ?? 0,
+             depthLoadOp: uU,
+             depthStoreOp: "store"
+           }, UU.dFormat?.includes("stencil") && (pU.stencilClearValue = 0, pU.stencilLoadOp = uU, pU.stencilStoreOp = "store")
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L379-L411` → after: `L779-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L779-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L779-L821) · [Before (L379-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L379-L411)

```diff
-         const qU = new DU.c;
-         let MU = 0;
-         const ZU = 2 / UU.size,
-           nU = ZU,
-           TU = .5 * ZU,
-           hU = TU - 1;
-         for (let DU = 0; DU < 6; DU++) {
-           const oU = this._FileFaces[DU],
-             yU = UU[oU.name];
-           let PU = hU;
-           const pU = 5 === UU.format ? 4 : 3;
-           for (let DU = 0; DU < UU.size; DU++) {
-             let mU = hU;
-             for (let nU = 0; nU < UU.size; nU++) {
-               const hU = oU.worldAxisForFileX.scale(mU).add(oU.worldAxisForFileY.scale(PU)).add(oU.worldAxisForNormal);
-               hU.normalize();
- ... (17 more removed lines; see GitHub link above)
+         UU._renderPassDescriptor.depthStencilAttachment = pU
+       }(UU, nU), UU._updateContext.targetWidth = nU._width, UU._updateContext.targetHeight = nU._height), aU && (Object.assign(UU, dU), NU?._release(UU.engine, [dU._batchState])), dU
+     }
+ 
+     function JU(UU, uU) {
+       const FU = UU.engine,
+         tU = UU._config,
+         gU = tU.rt,
+         pU = UU.de,
+         nU = UU._opaqueBindings,
+         NU = UU._ob,
+         dU = UU._sceneBG;
+       if (function(UU, uU, FU, tU) {
+           const aU = uU?.viewport;
+           if (!aU) return;
+           const gU = Math.floor(aU.x * FU),
+ ... (27 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L414-L415` → after: `L881-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L881-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L881-L998) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L414-L415)

```diff
-         const PU = 6 * (4 * Math.PI) / 6 / MU;
-         return qU.scaleInPlace(PU), qU.convertIncidentRadianceToIrradiance(), qU.convertIrradianceToLambertianRadiance(), DU.d.FromHarmonics(qU)
+         tU = pU.push(xU)
+       }
+       if (tU && (pU.sort(((UU, uU) => UU.order - uU.order)), UU._renderableVersion++, UU._materialEpoch++), uU.length = 0, !gU) return aU;
+       const nU = gU;
+       return FU.e(716).then((() => FU(67449))).then((uU => {
+         let {
+           C: FU
+         } = uU;
+         return FU(UU, nU, aU)
+       }), (uU => {
+         const FU = UU._runtimeBuilds;
+         FU ? FU._x(uU) : console.error(uU)
+       }))
+     }
+     var rU = null;
+ 
+ ... (102 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L418` → after: `L1002-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1002-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1002-L1016) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L418)

```diff
-     ZU._FileFaces = [new MU("right", new qU.q(1, 0, 0), new qU.q(0, 0, -1), new qU.q(0, -1, 0)), new MU("left", new qU.q(-1, 0, 0), new qU.q(0, 0, 1), new qU.q(0, -1, 0)), new MU("up", new qU.q(0, 1, 0), new qU.q(1, 0, 0), new qU.q(0, 0, 1)), new MU("down", new qU.q(0, -1, 0), ne … [truncated]
+     async function kU(UU) {
+       const uU = UU;
+       for (uU._built || (uU._materialSwapQueue.length = 0); uU._deferredBuilders.length;) {
+         const UU = uU._deferredBuilders.splice(0);
+         await Promise.all(UU.map((UU => UU())))
+       }
+       await QU(uU), rU?.get(uU)?.() || (uU._runtimeBuilds?._e(), uU._renderableVersion++, uU._built = !0), await (uU._rebuildHook?.(uU))
+     }
+     var BU = null;
+     async function MU(UU) {
+       const uU = UU,
+         tU = uU.surface;
+       (0, aU.e)(tU, uU) || (await kU(UU), uU._renderables.sort(XU), await Promise.all(uU._frameGraph._tasks.map((UU => UU._preload?.()))), BU && await BU(uU), uU._frameGraph.build(), tU._renderingContexts[0] && (await FU.e(714).then((() => FU(67437)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var XU = (UU, uU) => UU.order - uU.order
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L420` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1018) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L420)

```diff
-   56249: (UU, oU, yU) => {
+   56785: (UU, uU, FU) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L422` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1020-L1021) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L422)

```diff
-       e: () => DU
+       d: () => dU,
+       f: () => AU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L424-L455` → after: `L1023-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1023-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1023-L1059) · [Before (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L424-L455)

```diff
-     var qU = yU(56240),
-       RU = yU(56252);
-     class DU {
-       static ExpandRGBDTexture(UU) {
-         const oU = UU._texture;
-         if (!oU || !UU.isRGBD) return;
-         const RU = oU.Ep(),
-           DU = RU.getCaps(),
-           VU = oU.isReady;
-         let kU = !1;
-         DU.textureHalfFloatRender && DU.textureHalfFloatLinearFiltering ? (kU = !0, oU.type = 2) : DU.textureFloatRender && DU.textureFloatLinearFiltering && (kU = !0, oU.type = 1), kU && (oU.isReady = !1, oU._isRGBD = !1, oU.invertY = !1);
-         const MU = async () => {
-           const DU = RU.isWebGPU,
-             VU = DU ? 1 : 0;
-           oU.isReady = !1, DU ? await yU.e(692).then((() => yU(66897))) : await yU.e(674).then((() => yU(66903)));
-           const kU = new qU.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, RU, !1, void 0, oU.type, void 0, null, !1, void 0, VU);
- ... (16 more removed lines; see GitHub link above)
+     var tU = FU(56749),
+       aU = FU(56758),
+       gU = FU(56760),
+       pU = FU(56769),
+       nU = FU(56771),
+       NU = FU(56774);
+ 
+     function dU(UU, uU, FU) {
+       let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       (uU < 1 || FU < 1) && (0, tU.c)(676, uU, FU);
+       const dU = UU._device,
+         AU = nU.mipMaps ?? !1,
+         oU = nU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         WU = AU ? (0, NU.e)(uU, FU) : 1,
+         KU = dU.createTexture({
+           size: {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L457` → after: `L1061-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1061-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1061-L1190) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L457)

```diff
-         kU && (VU ? MU() : UU.onLoadObservable.addOnce(MU))
+       return (0, gU.d)(eU), UU._dlr && UU._dlr.t(eU, {
+         kind: "dynamic",
+         width: uU,
+         height: FU,
+         format: oU,
+         levels: WU,
+         samplerDesc: xU,
+         source: null,
+         flipY: !0,
+         premultipliedAlpha: !1
+       }), eU
+     }
+ 
+     function AU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const aU = tU.invertY ?? !0,
+ ... (114 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/658.js` (Changed code · before: `L459-L461` → after: `L1192-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00a75cf37795b7a6e9db185cdfc563aab7b2abb53f49810c0f7eba60d8adcb25) · [After (L1192-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/658.js#L1192-L1305) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/658.js#L459-L461)

```diff
-       static async EncodeTextureToRGBD(UU, oU) {
-         let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return oU.Ep().isWebGPU ? await yU.e(693).then((() => yU(66923))) : await yU.e(675).then((() => yU(66917))), await (0, RU.b)("rgbdEncode", UU, oU, qU, 1, 5)
+     }
+   },
+   56771: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       generateMipmaps: () => KU,
+       recordMipmaps: () => xU
+     });
+     var tU = FU(56758),
+       aU = FU(56769),
+       gU = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var pU = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       nU = null,
+       NU = null,
+ ... (98 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/659.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/659.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842)

#### 1. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/659.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/659.js#L4-L6)

```diff
-   56223: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       _IESTextureLoader: () => kU
+   56837: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L8` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/659.js#L8-L156) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/659.js#L8)

```diff
-     var qU = yU(40012);
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(43759),
+       pU = FU(40409),
+       nU = FU(40516);
+     class NU {
+       constructor(UU, uU, FU, tU) {
+         this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
+       }
+     }
+     class dU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L11` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/659.js#L159) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/659.js#L11)

```diff
-       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L13-L17` → after: `L161-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L161-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/659.js#L161-L426) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/659.js#L13-L17)

```diff
- 
-     function DU(UU, oU, yU) {
-       for (; yU.length !== oU;) {
-         const oU = RU(UU.lines[UU.index++]);
-         yU.push(...oU)
+     const AU = dU("DXT1"),
+       oU = dU("DXT3"),
+       WU = dU("DXT5"),
+       KU = dU("DX10");
+     class xU {
+       static GetDDSInfo(UU) {
+         const uU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           FU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let tU = 1;
+         uU[2] & nU && (tU = Math.max(1, uU[7]));
+         const aU = uU[21],
+           gU = aU === KU ? FU[32] : 0;
+         let pU = 0;
+         switch (aU) {
+           case 113:
+             pU = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/659.js` (Changed code · before: `L20-L101` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b69b003730402186c8054f969f7637e1f6744d965308b7a3e2497503882bf842) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/659.js#L429) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/659.js#L20-L101)

```diff
- 
-     function VU(UU, oU, yU) {
-       let RU = 0,
-         DU = 0,
-         VU = 0,
-         kU = 0,
-         MU = 0,
-         ZU = 0;
-       for (let qU = 0; qU < UU.numberOfHorizontalAngles - 1; qU++)
-         if (yU < UU.horizontalAngles[qU + 1] || qU === UU.numberOfHorizontalAngles - 2) {
-           DU = qU, VU = UU.horizontalAngles[qU], kU = UU.horizontalAngles[qU + 1];
-           break
-         } for (let qU = 0; qU < UU.numberOfVerticalAngles - 1; qU++)
-         if (oU < UU.verticalAngles[qU + 1] || qU === UU.numberOfVerticalAngles - 2) {
-           RU = qU, MU = UU.verticalAngles[qU], ZU = UU.verticalAngles[qU + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     xU.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/660.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/660.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L2)

```diff
- export const ids = [660];
+ export const ids = [659, 660];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L4)

```diff
-   56233: (UU, oU, yU) => {
+   56845: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L6)

```diff
-       _BasisTextureLoader: () => KU
+       _DDSTextureLoader: () => gU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L202` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L18) · [Before (L8-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L8-L202)

```diff
-     var qU, RU = yU(43483),
-       DU = yU(41680),
-       VU = yU(43857),
-       kU = yU(43224);
- 
-     function MU() {
-       const UU = 0,
-         oU = 1,
-         yU = 2,
-         qU = 3,
-         RU = 6,
-         DU = 8,
-         VU = 9,
-         kU = 10,
-         MU = 14;
-       let ZU = null;
- ... (179 more removed lines; see GitHub link above)
+     var tU = FU(43759),
+       aU = FU(56829);
+     class gU {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(UU, uU, FU, gU) {
+         const pU = uU.uL();
+         let nU, NU = !1,
+           dU = 1e3;
+         if (Array.isArray(UU))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L205-L213` → after: `L21-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L21-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L21-L212) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L205-L213)

```diff
-             yU._uploadCompressedDataToTextureDirectly(UU, qU, DU.width, DU.height, DU.transcodedPixels, RU, oU)
-           }!yU._features.basisNeedsPOT || Math.log2(UU.width) % 1 === 0 && Math.log2(UU.height) % 1 === 0 || (DU.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, wU = {
-       JSModuleURL: ZU.JSModuleURL,
-       WasmModuleURL: ZU.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (UU, oU) => {
-         let yU;
+             nU = aU.DDSTools.GetDDSInfo(FU), uU.width = nU.width, uU.height = nU.height, NU = (nU.isRGB || nU.isLuminance || nU.mipmapCount > 1) && uU.generateMipMaps, pU._unpackFlipY(nU.isCompressed), aU.DDSTools.UploadDDSLevels(pU, uU, FU, nU, NU, 6, -1, tU), nU.isFourCC || 1 ! … [truncated]
+           } else {
+             const gU = UU;
+             nU = aU.DDSTools.GetDDSInfo(gU), uU.width = nU.width, uU.height = nU.height, FU && (nU.sphericalPolynomial = new tU.e), NU = (nU.isRGB || nU.isLuminance || nU.mipmapCount > 1) && uU.generateMipMaps, pU._unpackFlipY(nU.isCompressed), aU.DDSTools.UploadDDSLevels(pU, uU, … [truncated]
+           }
+         pU._setCubeMapTextureParams(uU, NU, dU), uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), gU && gU({
+           isDDS: !0,
+           width: uU.width,
+           info: nU,
+           data: UU,
+           texture: uU
+         })
+       }
+       loadData(UU, uU, FU) {
+         const tU = aU.DDSTools.GetDDSInfo(UU),
+           gU = (tU.isRGB || tU.isLuminance || tU.mipmapCount > 1) && uU.generateMipMaps && Math.max(tU.width, tU.height) >> tU.mipmapCount - 1 === 1;
+ ... (176 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/660.js` (Changed code · before: `L215-L283` → after: `L214-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-036ec1f097a801e17047f68c6009c66c467557ae5581095519471821ceea5f80) · [After (L214-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/660.js#L214-L465) · [Before (L215-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/660.js#L215-L283)

```diff
-           case qU.cTFETC1:
-             yU = 36196;
-             break;
-           case qU.cTFBC1:
-             yU = 33776;
-             break;
-           case qU.cTFBC4:
-             yU = 33779;
-             break;
-           case qU.cTFASTC_4x4:
-             yU = 37808;
-             break;
-           case qU.cTFETC2:
-             yU = 37496;
-             break;
-           case qU.cTFBC7:
- ... (53 more removed lines; see GitHub link above)
+           case 113:
+             pU = 2;
+             break;
+           case 116:
+             pU = 1;
+             break;
+           case KU:
+             if (10 === gU) {
+               pU = 2;
+               break
+             }
+             if (2 === gU) {
+               pU = 1;
+               break
+             }
+         }
+ ... (236 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/661.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/661.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L4-L6)

```diff
-   56255: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => wU
+   56855: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       _ENVTextureLoader: () => hU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L40` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L36) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L8-L40)

```diff
-     var qU = yU(40003),
-       RU = yU(39975),
-       DU = yU(43857),
-       VU = yU(43527),
-       kU = yU(43315),
-       MU = yU(41680),
-       ZU = yU(43514),
-       nU = yU(43543),
-       TU = yU(39985),
-       hU = yU(43272),
-       PU = yU(43497),
-       pU = yU(43571);
-     class mU {
-       get renderList() {
-         return this._renderList
-       }
- ... (17 more removed lines; see GitHub link above)
+     var tU = FU(43705),
+       aU = FU(40401),
+       gU = FU(40429),
+       pU = FU(43759),
+       nU = FU(43616),
+       NU = FU(43761),
+       dU = (FU(43850), FU(56862)),
+       AU = FU(42047),
+       oU = (FU(56877), FU(56888), FU(43825));
+     const WU = "image/png",
+       KU = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function xU(UU) {
+       const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       let FU = 0;
+       for (let pU = 0; pU < KU.length; pU++)
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L42-L50` → after: `L38-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L38-L49) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L42-L50)

```diff
-       set name(UU) {
-         if (this._name !== UU) {
-           if (this._name = UU, this._sceneUBOs)
-             for (let UU = 0; UU < this._sceneUBOs.length; ++UU) this._sceneUBOs[UU].name = `Scene ubo #${UU} for ${this.name}`;
-           if (this._scene)
-             for (let UU = 0; UU < this._renderPassIds.length; ++UU) {
-               const oU = this._renderPassIds[UU];
-               this._engine._renderPassNames[oU] = `${this._name}#${UU}`
-             }
+     }
+ 
+     function eU(UU, uU) {
+       const FU = (uU = LU(uU)).specular;
+       let tU = Math.log2(uU.width);
+       if (tU = Math.round(tU) + 1, FU.mipmaps.length !== 6 * tU) throw new Error(`Unsupported specular mipmaps number "${FU.mipmaps.length}"`);
+       const aU = new Array(tU);
+       for (let gU = 0; gU < tU; gU++) {
+         aU[gU] = new Array(6);
+         for (let tU = 0; tU < 6; tU++) {
+           const pU = FU.mipmaps[6 * gU + tU];
+           aU[gU][tU] = new Uint8Array(UU.buffer, UU.byteOffset + uU.binaryDataPosition + pU.position, pU.length)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L53-L159` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L52-L63) · [Before (L53-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L53-L159)

```diff
-       get renderPassIds() {
-         return this._renderPassIds
-       }
-       get currentRefreshId() {
-         return this._currentRefreshId
-       }
-       getActiveMeshes() {
-         return this._activeMeshes
-       }
-       setMaterialForRendering(UU, oU) {
-         let yU;
-         yU = Array.isArray(UU) ? UU : [UU];
-         for (let qU = 0; qU < yU.length; ++qU)
-           for (let UU = 0; UU < this.options.numPasses; ++UU) {
-             let RU = yU[qU];
-             yU[qU].w6 && (RU = yU[qU].knU), RU.setMaterialForRenderPass(this._renderPassIds[UU], void 0 !== oU ? Array.isArray(oU) ? oU[UU] : oU : void 0)
- ... (91 more removed lines; see GitHub link above)
+       return aU
+     }
+ 
+     function bU(UU, uU) {
+       uU = LU(uU);
+       const FU = new Array(6),
+         tU = uU.irradiance?.irradianceTexture;
+       if (tU) {
+         if (6 !== tU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${tU.faces.length}"`);
+         for (let aU = 0; aU < 6; aU++) {
+           const gU = tU.faces[aU];
+           FU[aU] = new Uint8Array(UU.buffer, UU.byteOffset + uU.binaryDataPosition + gU.position, gU.length)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L171-L183` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L66-L80) · [Before (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L171-L183)

```diff
-       render() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const yU = this._engine.currentRenderPassId;
-         this._engine.currentRenderPassId = this._renderPassIds[UU], this.onBeforeRenderObservable.notifyObservers(UU);
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(UU);
-         else {
-           const oU = this._prepareRenderingManager(UU),
-             yU = this._scene.getOutlineRenderer?.(),
-             qU = yU?.enabled;
-           yU && (yU.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(UU), this._renderingManager.render(this.customRenderFunction, oU, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshe … [truncated]
-         }
-         oU || this.onAfterRenderObservable.notifyObservers(UU), this._engine.currentRenderPassId = yU
+       return FU
+     }
+ 
+     function qU(UU, uU, FU) {
+       const tU = (FU = LU(FU)).specular;
+       if (!tU) return Promise.resolve([]);
+       UU._lodGenerationScale = tU.lodGenerationScale;
+       const gU = [],
+         pU = eU(uU, FU);
+       gU.push(vU(UU, pU, FU.imageType));
+       const nU = FU.irradiance?.irradianceTexture;
+       if (nU) {
+         const tU = bU(uU, FU);
+         let pU = null;
+         FU.irradiance?.irradianceTexture?.dominantDirection && (pU = aU.p.FromArray(FU.irradiance.irradianceTexture.dominantDirection)), gU.push(iU(UU, tU, nU.size, FU.imageType, pU))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L185-L198` → after: `L82-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L82-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L82-L98) · [Before (L185-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L185-L198)

```diff
-       _checkReadiness() {
-         const UU = this._scene,
-           oU = this._engine.currentRenderPassId;
-         let yU = !0;
-         UU.getViewMatrix() || UU.updateTransformMatrix();
-         const qU = this.options.numPasses;
-         for (let RU = 0; RU < qU && yU; RU++) {
-           const oU = this.renderList ? this.renderList : UU.frameGraph ? UU.meshes : UU.getActiveMeshes().data,
-             DU = this.renderList || UU.frameGraph ? oU.length : UU.getActiveMeshes().length;
-           this._engine.currentRenderPassId = this._renderPassIds[RU], this.onBeforeRenderObservable.notifyObservers(RU);
-           let VU = null,
-             kU = DU;
-           this.getCustomRenderList && (VU = this.getCustomRenderList(RU, oU, DU), VU && (kU = VU.length)), VU || (VU = oU), this.options.doNotChangeAspectRatio || UU.updateTransformMatrix(!0);
-           for (let UU = 0; UU < kU && yU; ++UU) {
+       return Promise.all(gU)
+     }
+     async function CU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
+       return await new Promise(((oU, WU) => {
+         if (FU) {
+           const FU = uU.createTexture(null, !0, !0, null, 1, null, (UU => {
+             WU(UU)
+           }), UU);
+           tU?.onEffectCreatedObservable.addOnce((nU => {
+             nU.executeWhenCompiled((() => {
+               tU.externalTextureSamplerBinding = !0, tU.onApply = tU => {
+                 tU._bindTexture("textureSampler", FU), tU.setFloat2("scale", 1, uU._features.needsInvertingBitmap && UU instanceof ImageBitmap ? -1 : 1)
+               }, uU.scenes.length && (uU.scenes[0].postProcessManager.directRender([tU], dU, !0, gU, pU), uU.restoreDefaultFramebuffer(), FU.dispose(), URL.revokeObjectURL(aU), oU())
+             }))
+           }))
+         } else {
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L200-L220` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L100) · [Before (L200-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L200-L220)

```diff
-             if (!oU.isEnabled() || oU.isBlocked || !oU.isVisible || !oU.ZY) continue;
-             if (this.customIsReadyFunction) {
-               if (!this.customIsReadyFunction(oU, this.refreshRate, !0)) {
-                 yU = !1;
-                 continue
-               }
-             } else if (!oU.isReady(!0)) {
-               yU = !1;
-               continue
-             }
-             let qU = oU._edgesRenderer,
-               RU = oU.hasThinInstances;
-             if (oU.w6) {
-               const UU = oU.knU;
-               UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (qU = UU._edgesRenderer, RU = !0)
-             } else oU.VnU && oU.edgesShareWithInstances && (RU = !0);
- ... (5 more removed lines; see GitHub link above)
+             FU && uU._uploadImageToTexture(FU._texture, UU, gU, 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L222-L241` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L102) · [Before (L222-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L222-L241)

```diff
-           if (this.renderSprites && UU.spritesEnabled) {
-             const oU = this.spriteManagerList || UU.spriteManagers;
-             if (oU)
-               for (const qU of oU) UU.activeCamera && 0 === (qU.layerMask & UU.activeCamera.layerMask) || qU.isReady && !qU.isReady() && (yU = !1)
-           }
-           this.onAfterRenderObservable.notifyObservers(RU), qU > 1 && (UU.incrementRenderId(), UU.resetCachedMaterial())
-         }
-         return this._engine.currentRenderPassId = oU, yU
-       }
-       _prepareRenderingManager() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const yU = this._scene;
-         let qU, RU, DU = null;
-         const VU = this.renderList ? this.renderList : yU.frameGraph ? yU.meshes : yU.getActiveMeshes().data,
-           kU = this.renderList || yU.frameGraph ? VU.length : yU.getActiveMeshes().length;
- ... (4 more removed lines; see GitHub link above)
+           oU()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L243-L252` → after: `L104-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L104-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L104-L160) · [Before (L243-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L243-L252)

```diff
-         const MU = yU.activeCamera,
-           ZU = this.cameraForLOD ?? MU,
-           nU = yU.getBoundingBoxRenderer?.();
-         if (yU._activeMeshesFrozen && this._isFrozen) {
-           if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && nU) {
-             nU.reset();
-             for (let UU = 0; UU < this._activeBoundingBoxes.length; UU++) {
-               const oU = this._activeBoundingBoxes.data[UU];
-               nU.renderList.push(oU)
-             }
+       }))
+     }
+     async function vU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WU;
+       const tU = UU.uL();
+       UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, tU.updateTextureSamplingMode(3, UU), await sU(UU, uU, !0, FU), UU.isReady = !0
+     }
+     async function iU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WU,
+         aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const gU = UU.uL(),
+         pU = new nU.b(gU, 5),
+         dU = new NU.e(gU, pU);
+       UU._irradianceTexture = dU, dU._dominantDirection = aU, pU.isCube = !0, pU.format = 5, pU.type = 0, pU.generateMipMaps = !0, pU._cachedAnisotropicFilteringLevel = null, pU.generateMipMaps = !0, pU.width = FU, pU.height = FU, gU.updateTextureSamplingMode(3, pU), await sU(pU, … [truncated]
+     }
+     async function sU(UU, uU, aU) {
+ ... (41 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L256-L285` → after: `L163-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L163-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L163-L186) · [Before (L256-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L256-L285)

```diff
-         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), nU && nU.reset(), this.renderMeshes) {
-           const UU = yU.getRenderId(),
-             oU = yU.getFrameId();
-           for (let VU = 0; VU < qU; VU++) {
-             const qU = DU[VU];
-             if (qU && !qU.isBlocked) {
-               if (this.customIsReadyFunction) {
-                 if (!this.customIsReadyFunction(qU, this.refreshRate, !1)) {
-                   this.resetRefreshCounter();
-                   continue
-                 }
-               } else if (!qU.isReady(0 === this.refreshRate)) {
-                 this.resetRefreshCounter();
-                 continue
-               }
-               let DU, VU;
- ... (14 more removed lines; see GitHub link above)
+       }
+       const sU = [];
+       for (let FU = 0; FU < uU.length; FU++)
+         for (let tU = 0; tU < 6; tU++) {
+           const aU = uU[FU][tU],
+             gU = (0, oU.n)(aU),
+             nU = new Blob([gU], {
+               type: pU
+             }),
+             NU = URL.createObjectURL(nU);
+           let dU;
+           if (KU._features.forceBitmapOverHTMLImageElement) dU = KU.createImageBitmap(nU, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none"
+           }).then((async uU => await CU(uU, KU, xU, eU, NU, tU, FU, LU, qU, bU, UU)));
+           else {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L287-L301` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L188) · [Before (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L287-L301)

```diff
-             }
-           }
-         }
-         if (this.enableBoundingBoxRendering && nU && oU)
-           for (let TU = 0; TU < nU.renderList.length; TU++) {
-             const UU = nU.renderList.data[TU];
-             this._activeBoundingBoxes.push(UU)
-           }
-         if (this._scene.particlesEnabled && this.renderParticles) {
-           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
-           const UU = this.particleSystemList || yU.TY;
-           for (let oU = 0; oU < UU.length; oU++) {
-             const yU = UU[oU],
-               qU = yU.emitter;
-             yU.isStarted() && qU && (!qU.position || qU.isEnabled()) && this._renderingManager.dispatchParticles(yU)
+             }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L303` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L190) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L303)

```diff
-           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+           sU.push(dU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L305-L330` → after: `L192-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L192-L204) · [Before (L305-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L305-L330)

```diff
-         return DU
-       }
-       get renderingManager() {
-         return this._renderingManager
-       }
-       setRenderingOrder(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(UU, oU, yU, qU)
-       }
-       setRenderingAutoClearDepthStencil(UU, oU) {
-         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(UU, oU, yU, qU), this._renderingManager._useSceneAutoClearSetup = !1
-       }
- ... (10 more removed lines; see GitHub link above)
+       if (await Promise.all(sU), uU.length < AU) {
+         let FU;
+         const tU = Math.pow(2, AU - 1 - uU.length),
+           aU = tU * tU * 4;
+         switch (UU.type) {
+           case 0:
+             FU = new Uint8Array(aU);
+             break;
+           case 2:
+             FU = new Uint16Array(aU);
+             break;
+           case 1:
+             FU = new Float32Array(aU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L332-L337` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L206-L207) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L332-L337)

```diff
-         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
-           for (const yU of this._sceneUBOs) yU.dispose();
-         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
-       }
-       _rebuild() {
-         this.refreshRate === mU.REFRESHRATE_RENDER_ONCE && (this.refreshRate = mU.REFRESHRATE_RENDER_ONCE)
+         for (let gU = uU.length; gU < AU; gU++)
+           for (let uU = 0; uU < 6; uU++) KU._uploadArrayBufferViewToTexture(bU?.texture || UU, FU, uU, gU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L339-L340` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L209-L211) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L339-L340)

```diff
-       freeRenderingGroups() {
-         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       if (bU) {
+         const uU = UU._irradianceTexture;
+         UU._irradianceTexture = null, KU._releaseTexture(UU), bU._swapAndDie(UU), UU._irradianceTexture = uU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L343-L742` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L215-L220) · [Before (L343-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L343-L742)

```diff
-     mU.REFRESHRATE_RENDER_ONCE = 0, mU.REFRESHRATE_RENDER_ONEVERYFRAME = 1, mU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
-     var CU = yU(43262);
-     class wU extends DU.f {
-       get renderListPredicate() {
-         return this._objectRenderer.renderListPredicate
-       }
-       set renderListPredicate(UU) {
-         this._objectRenderer.renderListPredicate = UU
-       }
-       get renderList() {
-         return this._objectRenderer.renderList
-       }
-       set renderList(UU) {
-         this._objectRenderer.renderList = UU
-       }
-       get particleSystemList() {
- ... (384 more removed lines; see GitHub link above)
+ 
+     function GU(UU, uU) {
+       const FU = (uU = LU(uU)).irradiance;
+       if (!FU) return;
+       const tU = new pU.e;
+       aU.p.FromArrayToRef(FU.x, 0, tU.x), aU.p.FromArrayToRef(FU.y, 0, tU.y), aU.p.FromArrayToRef(FU.z, 0, tU.z), aU.p.FromArrayToRef(FU.xx, 0, tU.xx), aU.p.FromArrayToRef(FU.yy, 0, tU.yy), aU.p.FromArrayToRef(FU.zz, 0, tU.zz), aU.p.FromArrayToRef(FU.yz, 0, tU.yz), aU.p.FromArray … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L744-L760` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L222) · [Before (L744-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L744-L760)

```diff
-     wU.REFRESHRATE_RENDER_ONCE = mU.REFRESHRATE_RENDER_ONCE, wU.REFRESHRATE_RENDER_ONEVERYFRAME = mU.REFRESHRATE_RENDER_ONEVERYFRAME, wU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = mU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
-     Object.getOwnPropertyDescriptor(wU.prototype, "noPrePassRenderer") || Object.defineProperty(wU.prototype, "noPrePassRenderer", (0, CU.d)("RenderTargetTexture", "noPrePassRenderer"))
-   },
-   56242: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => ZU,
-       d: () => nU
-     });
-     var qU = yU(43520),
-       RU = yU(41034),
-       DU = yU(40003),
-       VU = yU(43240),
-       kU = yU(43693);
-     const MU = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
- ... (1 more removed lines; see GitHub link above)
+     var PU = FU(56891);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L762-L772` → after: `L224-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L224-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L224-L239) · [Before (L762-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L762-L772)

```diff
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
-         this._fullscreenViewport = new RU.b(0, 0, 1, 1);
-         const yU = oU.positions ?? MU.positions,
-           DU = oU.indices ?? MU.indices;
-         this.engine = UU, this._vertexBuffers = {
-           [qU.n.PositionKind]: new qU.n(UU, yU, qU.n.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = UU.createIndexBuffer(DU), this._indexBufferLength = DU.length, this._onContextRestoredObserver = UU.Xp.add((() => {
-           this._indexBuffer = UU.createIndexBuffer(DU);
-           for (const UU in this._vertexBuffers) {
-             this._vertexBuffers[UU]._rebuild()
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(UU, uU, FU, tU, aU) {
+         if (Array.isArray(UU)) return;
+         const gU = xU(UU);
+         if (gU) {
+           uU.width = gU.width, uU.height = gU.width;
+           try {
+             (0, PU.c)(), GU(uU, gU), qU(uU, UU, gU).then((() => {
+               uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), tU && tU()
+             }), (UU => {
+               aU?.("Can not upload environment levels", UU)
+             }))
+           } catch (pU) {
+             aU?.("Can not upload environment file", pU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L774-L820` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L241) · [Before (L774-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L774-L820)

```diff
-         }))
-       }
-       setViewport() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
-         this.engine.setViewport(UU)
-       }
-       bindBuffers(UU) {
-         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, UU)
-       }
-       applyEffectWrapper(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.engine.setState(!0), this.engine.depthCullingState.depthTest = oU, this.engine.stencilState.stencilTest = yU, this.engine.enableEffect(UU.drawWrapper), this.bindBuffers(UU.effect), UU.onApplyObservable.notifyObservers({})
-       }
-       saveStates() {
-         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
- ... (31 more removed lines; see GitHub link above)
+         } else aU && aU("Can not parse the environment file", null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L822-L931` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L243-L244) · [Before (L822-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L822-L931)

```diff
-       set name(UU) {
-         this.options.name = UU
-       }
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
-       }
-       get drawWrapper() {
-         return this._drawWrapper
-       }
-       get effect() {
-         return this._drawWrapper.effect
-       }
-       set effect(UU) {
-         this._drawWrapper.effect = UU
-       }
-       constructor(UU) {
- ... (94 more removed lines; see GitHub link above)
+       loadData() {
+         throw ".env not supported in 2d."
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L936-L944` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L248-L250) · [Before (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L936-L944)

```diff
-   56269: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       Dispose: () => KU,
-       DumpData: () => wU,
-       DumpDataAsync: () => CU,
-       DumpFramebuffer: () => mU,
-       DumpTools: () => FU,
-       EncodeImageAsync: () => pU,
-       RegisterDumpTools: () => lU
+   56891: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L946-L1076` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L252-L253) · [Before (L946-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L946-L1076)

```diff
-     var qU = yU(43384),
-       RU = yU(56242),
-       DU = yU(43483),
-       VU = yU(40012),
-       kU = yU(39996),
-       MU = yU(41680),
-       ZU = yU(43447),
-       nU = yU(43388);
-     let TU = null;
-     async function hU() {
-       return TU || (TU = async function() {
-         const UU = kU.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         UU instanceof OffscreenCanvas && MU.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: oU
-         } = await Promise.resolve().then((() => yU(43237)));
- ... (115 more removed lines; see GitHub link above)
+     var tU = FU(56837),
+       aU = FU(43761);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1080-L1082` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L257-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L257-L274) · [Before (L1080-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1080-L1082)

```diff
-       if (eU) return;
-       eU = !0;
-       DU.m.DumpData = wU, DU.m.DumpDataAsync = CU, DU.m.DumpFramebuffer = mU
+       gU || (gU = !0, aU.e.prototype._sphericalPolynomialTargetSize = 0, aU.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(aU.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+         },
+         set: function(UU) {
+           this._texture && (this._texture._sphericalPolynomial = UU)
+         },
+         enumerable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1085` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L277) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1085)

```diff
-   56252: (UU, oU, yU) => {
+   56837: (UU, uU, FU) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1087-L1089` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L279) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1087-L1089)

```diff
-       b: () => PU,
-       e: () => pU,
-       i: () => mU
+       e: () => dU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1091-L1120` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L281-L288) · [Before (L1091-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1091-L1120)

```diff
-     var qU = yU(43857),
-       RU = yU(56255),
-       DU = yU(43384),
-       VU = yU(56240),
-       kU = yU(43411),
-       MU = yU(56260),
-       ZU = yU(43388);
-     class nU extends VU.b {
-       getClassName() {
-         return "PassPostProcess"
-       }
-       constructor(UU, oU) {
-         let yU = arguments.length > 4 ? arguments[4] : void 0;
-         const qU = {
-           size: "number" === typeof oU ? oU : void 0,
-           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
- ... (14 more removed lines; see GitHub link above)
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(43759),
+       pU = FU(40409),
+       nU = FU(40516);
+     class NU {
+       constructor(UU, uU, FU, tU) {
+         this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1204-L1329` → after: `L291-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L291-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L291-L318) · [Before (L1204-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1204-L1329)

```diff
-     async function pU(UU, oU, DU) {
-       let kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         MU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         ZU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-       await async function(UU) {
-         if (UU.isReady()) return;
-         if (UU.loadingError) throw new Error(UU.errorObject?.message || `Texture ${UU.name} errored while loading.`);
-         const oU = UU.onLoadObservable;
-         if (oU) return await new Promise((UU => oU.addOnce((() => UU()))));
-         const yU = UU._texture?.onLoadedObservable;
-         if (yU) return await new Promise((UU => yU.addOnce((() => UU()))));
-         throw new Error(`Cannot determine readiness of texture ${UU.name}.`)
-       }(UU);
-       const hU = UU.getInternalTexture(),
-         PU = UU.is3D || !!hU?.is3D,
- ... (110 more removed lines; see GitHub link above)
+     class dU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+         UU.vY()?.uL().flushFramebuffer();
+         const uU = UU.getSize().width,
+           FU = UU._sphericalPolynomialTargetSize,
+           tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
+           aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
+           gU = tU > 0 && tU < uU && aU,
+           pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
+           nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
+           NU = UU.readPixels(0, pU, void 0, !1),
+           dU = UU.readPixels(1, pU, void 0, !1);
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1331-L1335` → after: `L320-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L320-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L320-L334) · [Before (L1331-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1331-L1335)

```diff
-             throw Error("Render to texture failed.")
-           } finally {
-             mU.dispose(), pU.dispose()
-           }
-         }(UU, CU, wU, kU, MU, nU)
+             const WU = {
+               size: oU,
+               right: gU,
+               left: aU,
+               up: pU,
+               down: NU,
+               front: dU,
+               back: AU,
+               format: 5,
+               type: aU instanceof Float32Array ? 1 : 0,
+               gammaSpace: xU
+             };
+             UU(this.ConvertCubeMapToSphericalPolynomial(WU))
+           }))
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1337-L1346` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L336-L337) · [Before (L1337-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1337-L1346)

```diff
-       let KU = await UU.readPixels(kU, MU);
-       if (!KU) throw new Error(`Failed to read pixels from texture ${UU.name}.`);
-       if (KU instanceof Float32Array) {
-         const UU = new Uint8Array(KU.length);
-         let oU = KU.length;
-         for (; oU--;) {
-           const yU = KU[oU];
-           UU[oU] = Math.round(255 * (0, TU.Clamp)(yU))
-         }
-         KU = UU
+       static _AreaElement(UU, uU) {
+         return Math.atan2(UU * uU, Math.sqrt(UU * UU + uU * uU + 1))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1348-L1358` → after: `L339-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L339-L356) · [Before (L1348-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1348-L1358)

```diff
-       const FU = CU * wU,
-         eU = 4 * FU;
-       if (KU.length !== eU) {
-         const UU = 0 === FU ? 0 : KU.length / FU;
-         if (1 === UU || 2 === UU || 3 === UU) {
-           const oU = new Uint8Array(eU);
-           for (let yU = 0, qU = 0, RU = 0; yU < FU; yU++, RU += 4) {
-             const yU = KU[qU++];
-             if (1 === UU) {
-               oU[RU] = yU, oU[RU + 1] = yU, oU[RU + 2] = yU, oU[RU + 3] = 255;
-               continue
+       static _DownsampleFace(UU, uU, FU, tU) {
+         const aU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
+           gU = FU * FU * tU,
+           pU = new Float32Array(gU),
+           nU = uU / FU,
+           NU = 1 / (nU * nU);
+         for (let AU = 0; AU < FU; AU++) {
+           const UU = Math.floor(AU * nU),
+             gU = Math.floor((AU + 1) * nU);
+           for (let dU = 0; dU < FU; dU++) {
+             const oU = Math.floor(dU * nU),
+               WU = Math.floor((dU + 1) * nU),
+               KU = (AU * FU + dU) * tU;
+             for (let FU = 0; FU < tU; FU++) {
+               let nU = 0;
+               for (let pU = UU; pU < gU; pU++)
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1366-L1689` → after: `L365-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L365-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L365-L376) · [Before (L1366-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1366-L1689)

```diff
-       return KU
-     }
-     const mU = {
-       CreateResizedCopy: function(UU, oU, yU) {
-         let DU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const VU = UU.iW(),
-           kU = VU.Ep(),
-           MU = new RU.c("resized" + UU.name, {
-             width: oU,
-             height: yU
-           }, VU, !UU.noMipmap, !0, UU._texture.type, !1, UU.samplingMode, !1);
-         MU.wrapU = UU.wrapU, MU.wrapV = UU.wrapV, MU.uOffset = UU.uOffset, MU.vOffset = UU.vOffset, MU.uScale = UU.uScale, MU.vScale = UU.vScale, MU.uAng = UU.uAng, MU.vAng = UU.vAng, MU.wAng = UU.wAng, MU.coordinatesIndex = UU.coordinatesIndex, MU.level = UU.level, MU.anisotropi … [truncated]
-         const ZU = new nU("pass", 1, null, DU ? qU.f.BILINEAR_SAMPLINGMODE : qU.f.NEAREST_SAMPLINGMODE, kU, !1, 0);
-         return ZU.externalTextureSamplerBinding = !0, ZU.onEffectCreatedObservable.addOnce((oU => {
-           oU.executeWhenCompiled((() => {
-             ZU.onApply = function(oU) {
- ... (308 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
+         if (FU > 0 && UU.size > FU) {
+           const uU = 5 === UU.format ? 4 : 3,
+             tU = ["right", "left", "up", "down", "front", "back"],
+             aU = {};
+           for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
+           UU = {
+             ...UU,
+             ...aU,
+             size: FU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1691-L1705` → after: `L378-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L378-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L378-L409) · [Before (L1691-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1691-L1705)

```diff
-           _disposeTextureCache() {
-             for (let UU = this._textureCache.length - 1; UU >= 0; UU--) this._textureCache[UU].texture.dispose();
-             this._textureCache.length = 0
-           }
-           setPrePassRenderer(UU) {
-             return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = UU.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
-           }
-           dispose(UU) {
-             let oU;
-             if (UU = UU || this.zoU, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (oU = this._parentContainer.postProcesses.indexOf(this), oU > -1 && this._ … [truncated]
-               if (UU.detachPostProcess(this), oU = UU._postProcesses.indexOf(this), 0 === oU && UU._postProcesses.length > 0) {
-                 const UU = this.zoU._getFirstPostProcess();
-                 UU && UU.markTextureDirty()
-               }
-               this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
+         }
+         const tU = new gU.b;
+         let NU = 0;
+         const dU = 2 / UU.size,
+           AU = dU,
+           oU = .5 * dU,
+           WU = oU - 1;
+         for (let gU = 0; gU < 6; gU++) {
+           const uU = this._FileFaces[gU],
+             FU = UU[uU.name];
+           let KU = WU;
+           const xU = 5 === UU.format ? 4 : 3;
+           for (let gU = 0; gU < UU.size; gU++) {
+             let LU = WU;
+             for (let AU = 0; AU < UU.size; AU++) {
+               const WU = uU.worldAxisForFileX.scale(LU).add(uU.worldAxisForFileY.scale(KU)).add(uU.worldAxisForNormal);
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1708-L1952` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L413-L416) · [Before (L1708-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1708-L1952)

```diff
-           serialize() {
-             const UU = ZU.c.Serialize(this),
-               oU = this.getCamera() || this._scene && this._scene.activeCamera;
-             return UU.customType = "BABYLON." + this.getClassName(), UU.cameraId = oU ? oU.id : null, UU.reusable = this._reusable, UU.textureType = this._textureType, UU.fragmentUrl = this._fragmentUrl, UU.parameters = this._parameters, UU.samplers = this._samplers, UU.uniformBu … [truncated]
-           }
-           clone() {
-             const oU = this.serialize();
-             oU._engine = this._engine, oU.cameraId = null;
-             const yU = UU.Parse(oU, this._scene, "");
-             return yU ? (yU.onActivateObservable = this.onActivateObservable.clone(), yU.onSizeChangedObservable = this.onSizeChangedObservable.clone(), yU.onApplyObservable = this.onApplyObservable.clone(), yU.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), yU. … [truncated]
-           }
-           static Parse(UU, oU, yU) {
-             const qU = (0, nU.b)(UU.customType);
-             if (!qU || !qU._Parse) return null;
-             const RU = oU ? oU.getCameraById(UU.cameraId) : null;
-             return qU._Parse(UU, RU, oU, yU)
- ... (229 more removed lines; see GitHub link above)
+         }
+         const KU = 6 * (4 * Math.PI) / 6 / NU;
+         return tU.scaleInPlace(KU), tU.convertIncidentRadianceToIrradiance(), tU.convertIrradianceToLambertianRadiance(), gU.e.FromHarmonics(tU)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1955` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L420) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1955)

```diff
-   56260: (UU, oU, yU) => {
+   56877: (UU, uU, FU) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1957-L1958` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L422) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1957-L1958)

```diff
-       c: () => VU,
-       d: () => DU
+       e: () => gU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1960-L1974` → after: `L424-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L424-L455) · [Before (L1960-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1960-L1974)

```diff
-     var qU = yU(56242),
-       RU = yU(39996);
-     class DU extends qU.d {
-       _gatherImports(UU, oU) {
-         UU ? (this._webGPUReady = !0, oU.push(Promise.all([yU.e(720).then((() => yU(66959)))]))) : oU.push(Promise.all([yU.e(721).then((() => yU(66963)))])), super._gatherImports(UU, oU)
-       }
-       constructor(UU) {
-         let oU = arguments.length > 2 ? arguments[2] : void 0;
-         const yU = {
-           name: UU,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || RU.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: DU.FragmentUrl,
-           ...oU
+     var tU = FU(56862),
+       aU = FU(56880);
+     class gU {
+       static ExpandRGBDTexture(UU) {
+         const uU = UU._texture;
+         if (!uU || !UU.isRGBD) return;
+         const aU = uU.uL(),
+           gU = aU.getCaps(),
+           pU = uU.isReady;
+         let nU = !1;
+         gU.textureHalfFloatRender && gU.textureHalfFloatLinearFiltering ? (nU = !0, uU.type = 2) : gU.textureFloatRender && gU.textureFloatLinearFiltering && (nU = !0, uU.type = 1), nU && (uU.isReady = !1, uU._isRGBD = !1, uU.invertY = !1);
+         const NU = async () => {
+           const gU = aU.isWebGPU,
+             pU = gU ? 1 : 0;
+           uU.isReady = !1, gU ? await FU.e(695).then((() => FU(67460))) : await FU.e(677).then((() => FU(67462)));
+           const nU = new tU.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aU, !1, void 0, uU.type, void 0, null, !1, void 0, pU);
+ ... (16 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1976-L1982` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L457) · [Before (L1976-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1976-L1982)

```diff
-         yU.engine || (yU.engine = RU.c.LastCreatedEngine), super(yU)
-       }
-     }
-     DU.FragmentUrl = "pass";
-     class VU extends qU.d {
-       _gatherImports(UU, oU) {
-         UU ? (this._webGPUReady = !0, oU.push(Promise.all([yU.e(722).then((() => yU(66966)))]))) : oU.push(Promise.all([yU.e(723).then((() => yU(66973)))])), super._gatherImports(UU, oU)
+         nU && (pU ? NU() : UU.onLoadObservable.addOnce(NU))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/661.js` (Changed code · before: `L1984-L2017` → after: `L459-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7adR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-41a287bd4bc63aa5885b743bb03b748091b5019a245d787ec43a84ab3c9ab7ad) · [After (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/661.js#L459-L461) · [Before (L1984-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/661.js#L1984-L2017)

```diff
-       constructor(UU) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: UU,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || RU.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: VU.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
-       }
-       get face() {
-         return this._face
-       }
-       set face(UU) {
-         if (!(UU < 0 || UU > 5)) switch (this._face = UU, this._face) {
- ... (18 more removed lines; see GitHub link above)
+       static async EncodeTextureToRGBD(UU, uU) {
+         let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return uU.uL().isWebGPU ? await FU.e(696).then((() => FU(67478))) : await FU.e(678).then((() => FU(67472))), await (0, aU.c)("rgbdEncode", UU, uU, tU, 1, 5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/662.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/662.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L4)

```diff
-   56278: (UU, oU, yU) => {
+   56842: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L6)

```diff
-       _HDRTextureLoader: () => nU
+       _IESTextureLoader: () => nU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L8-L73` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L17) · [Before (L8-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L8-L73)

```diff
-     var qU = yU(39975);
-     class RU {
-       static ConvertPanoramaToCubemap(UU, oU, yU, qU) {
-         let RU, DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           VU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (UU.length != oU * yU * 3) {
-           if (UU.length != oU * yU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           RU = 4
-         } else RU = 3;
-         return {
-           front: this.CreateCubemapTexture(qU, this.FACE_FRONT, UU, oU, yU, DU, VU, RU),
-           back: this.CreateCubemapTexture(qU, this.FACE_BACK, UU, oU, yU, DU, VU, RU),
-           left: this.CreateCubemapTexture(qU, this.FACE_LEFT, UU, oU, yU, DU, VU, RU),
-           right: this.CreateCubemapTexture(qU, this.FACE_RIGHT, UU, oU, yU, DU, VU, RU),
-           up: this.CreateCubemapTexture(qU, this.FACE_UP, UU, oU, yU, DU, VU, RU),
- ... (50 more removed lines; see GitHub link above)
+     var tU = FU(40429);
+ 
+     function aU(UU) {
+       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
+     }
+ 
+     function gU(UU, uU, FU) {
+       for (; FU.length !== uU;) {
+         const uU = aU(UU.lines[UU.index++]);
+         FU.push(...uU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L77-L80` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L21-L44) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L77-L80)

```diff
-     function DU(UU, oU, yU, qU, RU, DU) {
-       RU > 0 ? (RU = function(UU, oU) {
-         return oU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, oU - 1023) : oU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, oU + 1074) : UU * Math.pow(2, oU)
-       }(1, RU - 136), UU[DU + 0] = oU * RU, UU[DU + 1] = yU * RU, UU[DU + 2] = qU * RU) : (UU[DU + 0] = 0, UU[DU + 1] = 0, UU[DU + 2] = 0)
+     function pU(UU, uU, FU) {
+       let aU = 0,
+         gU = 0,
+         pU = 0,
+         nU = 0,
+         NU = 0,
+         dU = 0;
+       for (let tU = 0; tU < UU.numberOfHorizontalAngles - 1; tU++)
+         if (FU < UU.horizontalAngles[tU + 1] || tU === UU.numberOfHorizontalAngles - 2) {
+           gU = tU, pU = UU.horizontalAngles[tU], nU = UU.horizontalAngles[tU + 1];
+           break
+         } for (let tU = 0; tU < UU.numberOfVerticalAngles - 1; tU++)
+         if (uU < UU.verticalAngles[tU + 1] || tU === UU.numberOfVerticalAngles - 2) {
+           aU = tU, NU = UU.verticalAngles[tU], dU = UU.verticalAngles[tU + 1];
+           break
+         } const AU = nU - pU,
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L158` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L51) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L158)

```diff
-         throw ".hdr not supported in Cube."
+         throw ".ies not supported in Cube."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/662.js` (Changed code · before: `L161-L169` → after: `L54-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-595fcbf566fba53824e13aec89f20cab380ae437b75a490cef5824113e217ba3) · [After (L54-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/662.js#L54-L98) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/662.js#L161-L169)

```diff
-         const qU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
-           RU = kU(qU),
-           DU = MU(qU, RU),
-           VU = RU.width * RU.height,
-           ZU = new Float32Array(4 * VU);
-         for (let kU = 0; kU < VU; kU += 1) ZU[4 * kU] = DU[3 * kU], ZU[4 * kU + 1] = DU[3 * kU + 1], ZU[4 * kU + 2] = DU[3 * kU + 2], ZU[4 * kU + 3] = 1;
-         yU(RU.width, RU.height, oU.generateMipMaps, !1, (() => {
-           const UU = oU.Ep();
-           oU.type = 1, oU.format = 5, oU._gammaSpace = !1, UU._uploadDataToTextureDirectly(oU, ZU)
+         const tU = function(UU) {
+           const uU = {
+               lines: new TextDecoder("utf-8").decode(UU).split("\n"),
+               index: 0
+             },
+             FU = {
+               version: uU.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (uU.index = 1; uU.lines.length > 0 && !uU.lines[uU.index].includes("TILT=");) uU.index++;
+           uU.lines[uU.index].includes("INCLUDE"), uU.index++;
+           const tU = aU(uU.lines[uU.index++]);
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/663.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/663.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L4)

```diff
-   56285: (UU, oU, yU) => {
+   56847: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L6)

```diff
-       _KTXTextureLoader: () => pU
+       _BasisTextureLoader: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L8-L36` → after: `L8-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L58) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L8-L36)

```diff
-     var qU = yU(41680);
-     class RU {
-       constructor(UU, oU) {
-         if (this.data = UU, this.isInvalid = !1, !RU.IsValid(UU)) return this.isInvalid = !0, void qU.d.Error("texture missing KTX identifier");
-         const yU = Uint32Array.BYTES_PER_ELEMENT,
-           DU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * yU),
-           VU = 67305985 === DU.getUint32(0, !0);
-         return this.glType = DU.getUint32(1 * yU, VU), this.glTypeSize = DU.getUint32(2 * yU, VU), this.glFormat = DU.getUint32(3 * yU, VU), this.glInternalFormat = DU.getUint32(4 * yU, VU), this.glBaseInternalFormat = DU.getUint32(5 * yU, VU), this.pixelWidth = DU.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(UU, oU) {
-         switch (this.loadType) {
-           case RU.COMPRESSED_2D:
-             this._upload2DCompressedLevels(UU, oU);
-           case RU.TEX_2D:
-           case RU.COMPRESSED_3D:
-           case RU.TEX_3D:
- ... (13 more removed lines; see GitHub link above)
+     var tU, aU = FU(43859),
+       gU = FU(42047),
+       pU = FU(44262),
+       nU = FU(43616);
+ 
+     function NU() {
+       const UU = 0,
+         uU = 1,
+         FU = 2,
+         tU = 3,
+         aU = 6,
+         gU = 8,
+         pU = 9,
+         nU = 10,
+         NU = 14;
+       let dU = null;
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L38-L67` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L60-L63) · [Before (L38-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L38-L67)

```diff
-           qU = Math.max(1, .5 * qU), DU = Math.max(1, .5 * DU)
-         }
-       }
-       static IsValid(UU) {
-         if (UU.byteLength >= 12) {
-           const oU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
-           if (171 === oU[0] && 75 === oU[1] && 84 === oU[2] && 88 === oU[3] && 32 === oU[4] && 49 === oU[5] && 49 === oU[6] && 187 === oU[7] && 13 === oU[8] && 10 === oU[9] && 26 === oU[10] && 10 === oU[11]) return !0
-         }
-         return !1
-       }
-     }
-     RU.HEADER_LEN = 64, RU.COMPRESSED_2D = 0, RU.COMPRESSED_3D = 1, RU.TEX_2D = 2, RU.TEX_3D = 3;
-     var DU, VU, kU, MU = yU(56294),
-       ZU = yU(43483);
- 
-     function nU(UU, oU) {
- ... (14 more removed lines; see GitHub link above)
+           dU || (dU = BASIS({
+             wasmBinary: oU.data.wasmBinary
+           })), null !== dU && dU.then((UU => {
+             BASIS = UU, UU.initializeBasis(), postMessage({
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L69-L194` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L65) · [Before (L69-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L69-L194)

```diff
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             UU.KTX2Decoder.DefaultDecoderOptions = yU.data.options;
-             break;
-           case "decode":
-             oU.decode(yU.data.data, yU.data.caps, yU.data.options).then((UU => {
-               const oU = [];
-               for (let yU = 0; yU < UU.mipmaps.length; ++yU) {
-                 const qU = UU.mipmaps[yU];
-                 qU && qU.data && oU.push(qU.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
- ... (110 more removed lines; see GitHub link above)
+             })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L196-L356` → after: `L67-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L67-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L67-L117) · [Before (L196-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L196-L356)

```diff
-         }
-         if (hU._DecoderModulePromise) {
-           const qU = await hU._DecoderModulePromise;
-           return hU.DefaultDecoderOptions.isDirty && (hU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = hU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((RU, DU) => {
-             qU.decode(UU, yU, oU).then((UU => {
-               RU(UU)
-             })).catch((UU => {
-               DU({
-                 message: UU
-               })
-             }))
-           }))
-         }
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(UU, oU, yU) {
- ... (145 more removed lines; see GitHub link above)
+         } else if ("transcode" === oU.data.action) {
+           const dU = oU.data.config,
+             WU = oU.data.imageData,
+             KU = new BASIS.BasisFile(WU),
+             xU = function(UU) {
+               const uU = UU.getHasAlpha(),
+                 FU = UU.getNumImages(),
+                 tU = [];
+               for (let aU = 0; aU < FU; aU++) {
+                 const uU = {
+                     levels: []
+                   },
+                   FU = UU.getNumLevels(aU);
+                 for (let tU = 0; tU < FU; tU++) {
+                   const FU = {
+                     width: UU.getImageWidth(aU, tU),
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L359-L360` → after: `L120-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L120-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L120-L237) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L359-L360)

```diff
-         }), this._ktx2DecoderOptions = UU, UU
-       }
+           KU.close(), KU.delete(), eU && (LU = -1), bU ? postMessage({
+             action: "transcode",
+             success: bU,
+             id: oU.data.id,
+             fileInfo: xU,
+             format: LU
+           }, qU) : postMessage({
+             action: "transcode",
+             success: bU,
+             id: oU.data.id
+           })
+         }
+       }
+     }! function(UU) {
+       UU[UU.cTFETC1 = 0] = "cTFETC1", UU[UU.cTFETC2 = 1] = "cTFETC2", UU[UU.cTFBC1 = 2] = "cTFBC1", UU[UU.cTFBC3 = 3] = "cTFBC3", UU[UU.cTFBC4 = 4] = "cTFBC4", UU[UU.cTFBC5 = 5] = "cTFBC5", UU[UU.cTFBC7 = 6] = "cTFBC7", UU[UU.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", UU[UU.cTFPVR … [truncated]
+     }(tU || (tU = {}));
+ ... (102 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L366` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L243) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L366)

```diff
-       loadCubeData(UU, oU, yU, qU) {
+       loadCubeData(UU, uU, FU, tU, gU) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L368-L388` → after: `L245-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L245-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L245-L279) · [Before (L368-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L368-L388)

```diff
-         oU._invertVScale = !oU.invertY;
-         const DU = oU.Ep(),
-           VU = new RU(UU, 6),
-           kU = PU(VU.glInternalFormat);
-         null !== kU ? (oU.format = kU, oU._useSRGBBuffer = DU._getUseSRGBBuffer(!0, !oU.generateMipMaps), oU._gammaSpace = !0) : oU.format = VU.glInternalFormat;
-         const MU = VU.numberOfMipmapLevels > 1 && oU.generateMipMaps;
-         DU._unpackFlipY(!0), VU.uploadLevels(oU, oU.generateMipMaps), oU.width = VU.pixelWidth, oU.height = VU.pixelHeight, DU._setCubeMapTextureParams(oU, MU, VU.numberOfMipmapLevels - 1), oU.isReady = !0, oU.onLoadedObservable.notifyObservers(oU), oU.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(UU, oU, yU, DU) {
-         if (RU.IsValid(UU)) {
-           oU._invertVScale = !oU.invertY;
-           const qU = new RU(UU, 1),
-             DU = PU(qU.glInternalFormat);
-           null !== DU ? (oU.format = DU, oU._useSRGBBuffer = oU.Ep()._getUseSRGBBuffer(!0, !oU.generateMipMaps), oU._gammaSpace = !0) : oU.format = qU.glInternalFormat, yU(qU.pixelWidth, qU.pixelHeight, oU.generateMipMaps, !0, (() => {
-             qU.uploadLevels(oU, oU.generateMipMaps)
-           }), qU.isInvalid)
- ... (5 more removed lines; see GitHub link above)
+         const pU = uU.uL().getCaps(),
+           nU = {
+             supportedCompressionFormats: {
+               etc1: !!pU.etc1,
+               s3tc: !!pU.s3tc,
+               pvrtc: !!pU.pvrtc,
+               etc2: !!pU.etc2,
+               astc: !!pU.astc,
+               bc7: !!pU.bptc
+             }
+           };
+         xU(UU, nU).then((UU => {
+           const FU = UU.fileInfo.images[0].levels.length > 1 && uU.generateMipMaps;
+           eU(uU, UU), uU.uL()._setCubeMapTextureParams(uU, FU), uU.isReady = !0, uU.onLoadedObservable.notifyObservers(uU), uU.onLoadedObservable.clear(), tU && tU()
+         })).catch((UU => {
+           aU.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), uU.isReady = !0, gU && gU(UU)
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/663.js` (Changed code · before: `L390-L424` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-81dc9de601f0205694a54e72bb4f5864630749bc6d6ce91586c7b67101a0711a) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/663.js#L281-L282) · [Before (L390-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/663.js#L390-L424)

```diff
-         } else qU.d.Error("texture missing KTX identifier"), yU(0, 0, !1, !1, (() => {}), !0)
-       }
-     }
-   },
-   56294: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => RU
-     });
-     class qU {
-       constructor(UU) {
-         this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
-           workerPromise: Promise.resolve(UU),
-           idle: !0
-         })))
-       }
-       dispose() {
- ... (19 more removed lines; see GitHub link above)
+         })).catch((UU => {
+           aU.i.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), aU.i.Warn(`Failed to transcode Basis file: ${UU}`), FU(0, 0, !1, !1, (() => {}), !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/664.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/664.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373)

#### 1. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L4` → after: `L4-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L4-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L4-L936) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L4)

```diff
-   56301: (UU, oU, yU) => {
+   56883: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => bU
+     });
+     var tU = FU(40427),
+       aU = FU(40401),
+       gU = FU(44262),
+       pU = FU(43908),
+       nU = FU(43705),
+       NU = FU(42047),
+       dU = FU(43897),
+       AU = FU(43918),
+       oU = FU(40417),
+       WU = FU(43664),
+       KU = FU(43867),
+       xU = FU(43961);
+ ... (917 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L6` → after: `L938-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L938-L944) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L6)

```diff
-       _TGATextureLoader: () => kU
+       Dispose: () => qU,
+       DumpData: () => bU,
+       DumpDataAsync: () => eU,
+       DumpFramebuffer: () => LU,
+       DumpTools: () => CU,
+       EncodeImageAsync: () => xU,
+       RegisterDumpTools: () => iU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L23` → after: `L946-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L946-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L946-L1051) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L8-L23)

```diff
-     var qU = yU(41680);
- 
-     function RU(UU) {
-       let oU = 0;
-       return {
-         id_length: UU[oU++],
-         colormap_type: UU[oU++],
-         image_type: UU[oU++],
-         colormap_index: UU[oU++] | UU[oU++] << 8,
-         colormap_length: UU[oU++] | UU[oU++] << 8,
-         colormap_size: UU[oU++],
-         origin: [UU[oU++] | UU[oU++] << 8, UU[oU++] | UU[oU++] << 8],
-         width: UU[oU++] | UU[oU++] << 8,
-         height: UU[oU++] | UU[oU++] << 8,
-         pixel_size: UU[oU++],
-         flags: UU[17]
+     var tU = FU(43768),
+       aU = FU(56871),
+       gU = FU(43859),
+       pU = FU(40429),
+       nU = FU(40425),
+       NU = FU(42047),
+       dU = FU(43823),
+       AU = FU(43775);
+     let oU = null;
+     async function WU() {
+       return oU || (oU = async function() {
+         const UU = nU.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         UU instanceof OffscreenCanvas && NU.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: uU
+         } = await Promise.resolve().then((() => FU(43626)));
+ ... (90 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L27-L85` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1066-L1069) · [Before (L27-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L27-L85)

```diff
-     function DU(UU, oU) {
-       if (oU.length < 19) return void qU.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let yU = 18;
-       const DU = RU(oU);
-       if (DU.id_length + yU > oU.length) return void qU.d.Error("Unable to load TGA file - Not enough data");
-       yU += DU.id_length;
-       let kU, MU = !1,
-         ZU = !1,
-         nU = !1;
-       switch (DU.image_type) {
-         case 9:
-           MU = !0;
-         case 1:
-           ZU = !0;
-           break;
-         case 10:
- ... (43 more removed lines; see GitHub link above)
+     function qU() {
+       oU && (oU?.then((UU => {
+         UU.canvas instanceof HTMLCanvasElement && UU.canvas.remove(), UU.dumpEngine && (UU.dumpEngine.engine.dispose(), UU.dumpEngine.renderer.dispose(), UU.dumpEngine.wrapper.dispose())
+       })), oU = null)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L88-L113` → after: `L1072-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1072-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1072-L1277) · [Before (L88-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L88-L113)

```diff
-       GetTGAHeader: RU,
-       UploadContent: DU,
-       _getImageData8bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-         const ZU = yU,
-           nU = oU,
-           TU = UU.width,
-           hU = UU.height;
-         let PU, pU, mU, CU = 0;
-         const wU = new Uint8Array(TU * hU * 4);
-         for (mU = qU; mU !== DU; mU += RU)
-           for (pU = VU; pU !== MU; pU += kU, CU++) PU = ZU[CU], wU[4 * (pU + TU * mU) + 3] = 255, wU[4 * (pU + TU * mU) + 2] = nU[3 * PU + 0], wU[4 * (pU + TU * mU) + 1] = nU[3 * PU + 1], wU[4 * (pU + TU * mU) + 0] = nU[3 * PU + 2];
-         return wU
-       },
-       _getImageData16bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-         const ZU = yU,
-           nU = UU.width,
- ... (10 more removed lines; see GitHub link above)
+       DumpData: bU,
+       DumpDataAsync: eU,
+       DumpFramebuffer: LU,
+       Dispose: qU
+     };
+     let vU = !1;
+ 
+     function iU() {
+       if (vU) return;
+       vU = !0;
+       gU.i.DumpData = bU, gU.i.DumpDataAsync = eU, gU.i.DumpFramebuffer = LU
+     }
+   },
+   56880: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => KU,
+ ... (190 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L115-L145` → after: `L1279-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1279-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1279-L1387) · [Before (L115-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L115-L145)

```diff
-         return CU
-       },
-       _getImageData24bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-         const ZU = yU,
-           nU = UU.width,
-           TU = UU.height;
-         let hU, PU, pU = 0;
-         const mU = new Uint8Array(nU * TU * 4);
-         for (PU = qU; PU !== DU; PU += RU)
-           for (hU = VU; hU !== MU; hU += kU, pU += 3) mU[4 * (hU + nU * PU) + 3] = 255, mU[4 * (hU + nU * PU) + 2] = ZU[pU + 0], mU[4 * (hU + nU * PU) + 1] = ZU[pU + 1], mU[4 * (hU + nU * PU) + 0] = ZU[pU + 2];
-         return mU
-       },
-       _getImageData32bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-         const ZU = yU,
-           nU = UU.width,
-           TU = UU.height;
- ... (15 more removed lines; see GitHub link above)
+         }(UU.textureFormat) || eU !== xU || bU !== LU) {
+         if (UU.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${dU?"RTT":"compression"} is not supported.`);
+         return await async function(UU, uU, gU, nU, NU) {
+           let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const AU = UU.vY(),
+             oU = AU.uL(),
+             WU = UU.getInternalTexture(),
+             KU = UU.is3D || !!WU?.is3D;
+           let xU;
+           if (oU.isWebGPU ? KU ? await FU.e(721).then((() => FU(67500))) : UU.isCube ? await FU.e(722).then((() => FU(67506))) : await FU.e(723).then((() => FU(67512))) : KU ? await FU.e(718).then((() => FU(67486))) : UU.isCube ? await FU.e(719).then((() => FU(67489))) : await FU … [truncated]
+             uniforms: ["lod", "gamma", "slice"],
+             samplingMode: tU.h.NEAREST_NEAREST_MIPNEAREST,
+             engine: oU,
+             shaderLanguage: oU.isWebGPU ? 1 : 0
+           });
+           else if (UU.isCube) {
+ ... (93 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L147-L155` → after: `L1389-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1389-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1389-L1964) · [Before (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L147-L155)

```diff
-       _getImageDataGrey16bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
-         const ZU = yU,
-           nU = UU.width,
-           TU = UU.height;
-         let hU, PU, pU = 0;
-         const mU = new Uint8Array(nU * TU * 4);
-         for (PU = qU; PU !== DU; PU += RU)
-           for (hU = VU; hU !== MU; hU += kU, pU += 2) mU[4 * (hU + nU * PU) + 0] = ZU[pU + 0], mU[4 * (hU + nU * PU) + 1] = ZU[pU + 0], mU[4 * (hU + nU * PU) + 2] = ZU[pU + 0], mU[4 * (hU + nU * PU) + 3] = ZU[pU + 1];
-         return mU
+       ApplyPostProcess: KU,
+       ToHalfFloat: WU.j,
+       FromHalfFloat: WU.b,
+       GetTextureDataAsync: xU
+     }
+   },
+   56862: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => xU
+     });
+     var tU = FU(43768),
+       aU = FU(43867),
+       gU = FU(40427),
+       pU = FU(40401),
+       nU = FU(43629),
+       NU = FU(43775),
+ ... (560 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L157-L160` → after: `L1966-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1966-L1976) · [Before (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L157-L160)

```diff
-     };
-     class kU {
-       constructor() {
-         this.supportCascades = !1
+       constructor(UU) {
+         let uU = arguments.length > 2 ? arguments[2] : void 0;
+         const FU = {
+           name: UU,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aU.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: gU.FragmentUrl,
+           ...uU
+         };
+         FU.engine || (FU.engine = aU.e.LastCreatedEngine), super(FU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L162-L163` → after: `L1978-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1978-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1978-L1982) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+     }
+     gU.FragmentUrl = "pass";
+     class pU extends tU.e {
+       _gatherImports(UU, uU) {
+         UU ? (this._webGPUReady = !0, uU.push(Promise.all([FU.e(726).then((() => FU(67527)))]))) : uU.push(Promise.all([FU.e(727).then((() => FU(67531)))])), super._gatherImports(UU, uU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L165-L170` → after: `L1984-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L1984-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/664.js#L1984-L2017) · [Before (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/664.js#L165-L170)

```diff
-       loadData(UU, oU, yU) {
-         const qU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
-           VU = RU(qU);
-         yU(VU.width, VU.height, oU.generateMipMaps, !1, (() => {
-           DU(oU, qU)
-         }))
+       constructor(UU) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: UU,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aU.e.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: pU.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+       get face() {
+         return this._face
+       }
+       set face(UU) {
+         if (!(UU < 0 || UU > 5)) switch (this._face = UU, this._face) {
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/665.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/665.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577)

#### 1. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L4)

```diff
-   56305: (UU, oU, yU) => {
+   56895: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L6-L7)

```diff
-       ReadExrDataAsync: () => To,
-       _ExrTextureLoader: () => no
+       _HDRTextureLoader: () => AU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L9-L26` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L8-L75) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L9-L26)

```diff
-     var qU = yU(41680),
-       RU = yU(40012),
-       DU = yU(43452);
-     const VU = 4,
-       kU = 4,
-       MU = 1,
-       ZU = 2,
-       nU = 8,
-       TU = 65536,
-       hU = TU >> 3,
-       PU = 14,
-       pU = 65537,
-       mU = 1 << PU,
-       CU = mU - 1,
-       wU = 59,
-       KU = 63,
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(40401);
+     class aU {
+       static ConvertPanoramaToCubemap(UU, uU, FU, tU) {
+         let aU, gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (UU.length != uU * FU * 3) {
+           if (UU.length != uU * FU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           aU = 4
+         } else aU = 3;
+         return {
+           front: this.CreateCubemapTexture(tU, this.FACE_FRONT, UU, uU, FU, gU, pU, aU),
+           back: this.CreateCubemapTexture(tU, this.FACE_BACK, UU, uU, FU, gU, pU, aU),
+           left: this.CreateCubemapTexture(tU, this.FACE_LEFT, UU, uU, FU, gU, pU, aU),
+           right: this.CreateCubemapTexture(tU, this.FACE_RIGHT, UU, uU, FU, gU, pU, aU),
+           up: this.CreateCubemapTexture(tU, this.FACE_UP, UU, uU, FU, gU, pU, aU),
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L28-L33` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L77-L80) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L28-L33)

```diff
-     function sU(UU, oU) {
-       const yU = new Uint8Array(UU);
-       let qU = 0;
-       for (; 0 != yU[oU.value + qU];) qU += 1;
-       const RU = (new TextDecoder).decode(yU.slice(oU.value, oU.value + qU));
-       return oU.value = oU.value + qU + 1, RU
+     function gU(UU, uU, FU, tU, aU, gU) {
+       aU > 0 ? (aU = function(UU, uU) {
+         return uU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, uU - 1023) : uU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, uU + 1074) : UU * Math.pow(2, uU)
+       }(1, aU - 136), UU[gU + 0] = uU * aU, UU[gU + 1] = FU * aU, UU[gU + 2] = tU * aU) : (UU[gU + 0] = 0, UU[gU + 1] = 0, UU[gU + 2] = 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L37-L164` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L84-L86) · [Before (L37-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L37-L164)

```diff
-       const yU = UU.getInt32(oU.value, !0);
-       return oU.value += VU, yU
-     }
- 
-     function aU(UU, oU) {
-       const yU = UU.getUint32(oU.value, !0);
-       return oU.value += VU, yU
-     }
- 
-     function OU(UU, oU) {
-       const yU = UU.getUint8(oU.value);
-       return oU.value += MU, yU
-     }
- 
-     function JU(UU, oU) {
-       const yU = UU.getUint16(oU.value, !0);
- ... (112 more removed lines; see GitHub link above)
+       let FU, tU = "";
+       for (let aU = uU; aU < UU.length - uU && (FU = String.fromCharCode(UU[aU]), "\n" != FU); aU++) tU += FU;
+       return tU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L168-L170` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L90-L108) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L168-L170)

```diff
-       for (let oU = 1; oU < UU.length; oU++) {
-         const yU = UU[oU - 1] + UU[oU] - 128;
-         UU[oU] = yU
+       let uU = pU(UU, 0);
+       if ("#" != uU[0] || "?" != uU[1]) throw "Bad HDR Format.";
+       let FU = !1,
+         tU = !1,
+         aU = 0;
+       do {
+         aU += uU.length + 1, uU = pU(UU, aU), "FORMAT=32-bit_rle_rgbe" == uU ? tU = !0 : 0 == uU.length && (FU = !0)
+       } while (!FU);
+       if (!tU) throw "HDR Bad header format, unsupported FORMAT";
+       aU += uU.length + 1, uU = pU(UU, aU);
+       const gU = /^-Y (.*) \+X (.*)$/g.exec(uU);
+       if (!gU || gU.length < 3) throw "HDR Bad header format, no size";
+       const nU = parseInt(gU[2]),
+         NU = parseInt(gU[1]);
+       if (nU < 8 || nU > 32767) throw "HDR Bad header format, unsupported size";
+       return aU += uU.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L175-L274` → after: `L113-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L113-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L113-L133) · [Before (L175-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L175-L274)

```diff
-       let yU = 0,
-         qU = Math.floor((UU.length + 1) / 2),
-         RU = 0;
-       const DU = UU.length - 1;
-       for (; !(RU > DU) && (oU[RU++] = UU[yU++], !(RU > DU));) oU[RU++] = UU[qU++]
-     }! function(UU) {
-       UU[UU.NO_COMPRESSION = 0] = "NO_COMPRESSION", UU[UU.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", UU[UU.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", UU[UU.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", UU[UU.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", UU[UU.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(eU || (eU = {})),
-     function(UU) {
-       UU[UU.INCREASING_Y = 0] = "INCREASING_Y", UU[UU.DECREASING_Y = 1] = "DECREASING_Y"
-     }(lU || (lU = {}));
-     const zU = 20000630;
- 
-     function vU(UU, oU) {
-       if (UU.getUint32(0, !0) != zU) throw new Error("Incorrect OpenEXR format");
-       const yU = UU.getUint8(4),
- ... (84 more removed lines; see GitHub link above)
+       return function(UU, uU) {
+         let FU = uU.height;
+         const tU = uU.width;
+         let aU, pU, nU, NU, AU, oU, WU, KU, xU = uU.dataPosition;
+         const LU = new ArrayBuffer(4 * tU),
+           eU = new Uint8Array(LU),
+           bU = new ArrayBuffer(uU.width * uU.height * 4 * 3),
+           qU = new Float32Array(bU);
+         for (; FU > 0;) {
+           if (aU = UU[xU++], pU = UU[xU++], nU = UU[xU++], NU = UU[xU++], 2 != aU || 2 != pU || 128 & nU || uU.width < 8 || uU.width > 32767) return dU(UU, uU);
+           if ((nU << 8 | NU) != tU) throw "HDR Bad header format, wrong scan line width";
+           for (oU = 0, KU = 0; KU < 4; KU++)
+             for (WU = (KU + 1) * tU; oU < WU;)
+               if (aU = UU[xU++], pU = UU[xU++], aU > 128) {
+                 if (AU = aU - 128, 0 == AU || AU > WU - oU) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; AU-- > 0;) eU[oU++] = pU
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L277-L388` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L136-L137) · [Before (L277-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L277-L388)

```diff
-       }! function(UU) {
-         for (let yU = 0; yU <= 58; ++yU) jU[yU] = 0;
-         for (let yU = 0; yU < pU; ++yU) jU[UU[yU]] += 1;
-         let oU = 0;
-         for (let yU = 58; yU > 0; --yU) {
-           const UU = oU + jU[yU] >> 1;
-           jU[yU] = oU, oU = UU
-         }
-         for (let yU = 0; yU < pU; ++yU) {
-           const oU = UU[yU];
-           oU > 0 && (UU[yU] = oU | jU[oU]++ << 6)
-         }
-       }(DU)
-     }
- 
-     function dU(UU) {
- ... (96 more removed lines; see GitHub link above)
+         return qU
+       }(UU, uU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L392-L454` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L141-L148) · [Before (L392-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L392-L454)

```diff
-       const yU = WU(UU),
-         qU = WU(oU),
-         RU = yU + (1 & qU) + (qU >> 1);
-       return {
-         a: RU,
-         b: RU - qU
-       }
-     }
- 
-     function iU(UU, oU) {
-       const yU = EU(UU),
-         qU = EU(oU),
-         RU = yU - (qU >> 1) & gU;
-       return {
-         a: qU + RU - tU & gU,
-         b: RU
- ... (47 more removed lines; see GitHub link above)
+       let FU = uU.height;
+       const tU = uU.width;
+       let aU, pU, nU, NU, dU, AU = uU.dataPosition;
+       const oU = new ArrayBuffer(uU.width * uU.height * 4 * 3),
+         WU = new Float32Array(oU);
+       for (; FU > 0;) {
+         for (dU = 0; dU < uU.width; dU++) aU = UU[AU++], pU = UU[AU++], nU = UU[AU++], NU = UU[AU++], gU(WU, aU, pU, nU, NU, (uU.height - FU) * tU * 3 + 3 * dU);
+         FU--
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L458-L720` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L152) · [Before (L458-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L458-L720)

```diff
- 
-     function Uo(UU) {
-       return new DataView(UU.array.buffer, UU.offset.value, UU.size)
-     }
- 
-     function oo(UU) {
-       const oU = UU.viewer.buffer.slice(UU.offset.value, UU.offset.value + UU.size),
-         yU = new Uint8Array(function(UU) {
-           let oU = UU.byteLength;
-           const yU = [];
-           let qU = 0;
-           const RU = new DataView(UU);
-           for (; oU > 0;) {
-             const UU = RU.getInt8(qU++);
-             if (UU < 0) {
-               const DU = -UU;
- ... (247 more removed lines; see GitHub link above)
+     aU.FACE_LEFT = [new tU.p(-1, -1, -1), new tU.p(1, -1, -1), new tU.p(-1, 1, -1), new tU.p(1, 1, -1)], aU.FACE_RIGHT = [new tU.p(1, -1, 1), new tU.p(-1, -1, 1), new tU.p(1, 1, 1), new tU.p(-1, 1, 1)], aU.FACE_FRONT = [new tU.p(1, -1, -1), new tU.p(1, -1, 1), new tU.p(1, 1, -1), … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L725-L726` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L157-L158) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L725-L726)

```diff
-       loadCubeData(UU, oU, yU, qU, RU) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L729-L743` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/665.js#L161-L169) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/665.js#L729-L743)

```diff
-         const RU = new DataView(UU.buffer),
-           DU = {
-             value: 0
-           },
-           VU = vU(RU, DU);
-         Mo(VU, RU, DU, ko.DefaultOutputType).then((UU => {
-           Zo(UU, VU, RU, DU);
-           const qU = VU.dataWindow.xMax - VU.dataWindow.xMin + 1,
-             kU = VU.dataWindow.yMax - VU.dataWindow.yMin + 1;
-           yU(qU, kU, oU.generateMipMaps, !1, (() => {
-             const yU = oU.Ep();
-             oU.format = VU.format, oU.type = UU.textureType, oU.invertY = !1, oU._gammaSpace = !VU.linearSpace, UU.byteArray && yU._uploadDataToTextureDirectly(oU, UU.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((UU => {
-           qU.d.Error("Failed to load EXR texture: ", UU)
+         const tU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
+           aU = nU(tU),
+           gU = NU(tU, aU),
+           pU = aU.width * aU.height,
+           dU = new Float32Array(4 * pU);
+         for (let nU = 0; nU < pU; nU += 1) dU[4 * nU] = gU[3 * nU], dU[4 * nU + 1] = gU[3 * nU + 1], dU[4 * nU + 2] = gU[3 * nU + 2], dU[4 * nU + 3] = 1;
+         FU(aU.width, aU.height, uU.generateMipMaps, !1, (() => {
+           const UU = uU.uL();
+           uU.type = 1, uU.format = 5, uU._gammaSpace = !1, UU._uploadDataToTextureDirectly(uU, dU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/666.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/666.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030)

#### 1. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/666.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/666.js#L4-L6)

```diff
-   56486: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   56904: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       _KTXTextureLoader: () => xU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L14` → after: `L8-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L8-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L391) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L14)

```diff
-     var qU = yU(43243);
-     const RU = "bumpVertex",
-       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
+     var tU = FU(42047);
+     class aU {
+       constructor(UU, uU) {
+         if (this.data = UU, this.isInvalid = !1, !aU.IsValid(UU)) return this.isInvalid = !0, void tU.c.Error("texture missing KTX identifier");
+         const FU = Uint32Array.BYTES_PER_ELEMENT,
+           gU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FU),
+           pU = 67305985 === gU.getUint32(0, !0);
+         return this.glType = gU.getUint32(1 * FU, pU), this.glTypeSize = gU.getUint32(2 * FU, pU), this.glFormat = gU.getUint32(3 * FU, pU), this.glInternalFormat = gU.getUint32(4 * FU, pU), this.glBaseInternalFormat = gU.getUint32(5 * FU, pU), this.pixelWidth = gU.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(UU, uU) {
+         switch (this.loadType) {
+           case aU.COMPRESSED_2D:
+             this._upload2DCompressedLevels(UU, uU);
+           case aU.TEX_2D:
+           case aU.COMPRESSED_3D:
+           case aU.TEX_3D:
+ ... (368 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L17-L30` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/666.js#L394) · [Before (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/666.js#L17-L30)

```diff
-   56378: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "bumpVertexDeclaration",
-       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56327: (UU, oU, yU) => {
+   56909: (UU, uU, FU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L34-L104` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/666.js#L398-L457) · [Before (L34-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/666.js#L34-L104)

```diff
-     var qU = yU(43243);
-     yU(56318), yU(56325);
-     const RU = "defaultUboDeclaration",
-       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56307: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       defaultVertexShader: () => EU
-     });
-     var qU = yU(43243),
-       RU = yU(56310);
- ... (55 more removed lines; see GitHub link above)
+     class tU {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/667.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/667.js#L4-L6)

```diff
-   56460: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   56912: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       _TGATextureLoader: () => nU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "bakedVertexAnimation",
-       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(42047);
+ 
+     function aU(UU) {
+       let uU = 0;
+       return {
+         id_length: UU[uU++],
+         colormap_type: UU[uU++],
+         image_type: UU[uU++],
+         colormap_index: UU[uU++] | UU[uU++] << 8,
+         colormap_length: UU[uU++] | UU[uU++] << 8,
+         colormap_size: UU[uU++],
+         origin: [UU[uU++] | UU[uU++] << 8, UU[uU++] | UU[uU++] << 8],
+         width: UU[uU++] | UU[uU++] << 8,
+         height: UU[uU++] | UU[uU++] << 8,
+         pixel_size: UU[uU++],
+         flags: UU[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L13-L404` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/667.js#L88-L171) · [Before (L13-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/667.js#L13-L404)

```diff
-       name: RU,
-       shader: DU
-     }
-   },
-   56353: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "bakedVertexAnimationDeclaration",
-       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
- ... (376 more removed lines; see GitHub link above)
+       GetTGAHeader: aU,
+       UploadContent: gU,
+       _getImageData8bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         const dU = FU,
+           AU = uU,
+           oU = UU.width,
+           WU = UU.height;
+         let KU, xU, LU, eU = 0;
+         const bU = new Uint8Array(oU * WU * 4);
+         for (LU = tU; LU !== gU; LU += aU)
+           for (xU = pU; xU !== NU; xU += nU, eU++) KU = dU[eU], bU[4 * (xU + oU * LU) + 3] = 255, bU[4 * (xU + oU * LU) + 2] = AU[3 * KU + 0], bU[4 * (xU + oU * LU) + 1] = AU[3 * KU + 1], bU[4 * (xU + oU * LU) + 0] = AU[3 * KU + 2];
+         return bU
+       },
+       _getImageData16bits: function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         const dU = FU,
+           AU = UU.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L6)

```diff
-   56511: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
+   56920: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ReadExrDataAsync: () => ou,
+       _ExrTextureLoader: () => Au
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L183` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/668.js#L9-L771) · [Before (L8-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L183)

```diff
-     var qU = yU(43243);
-     const RU = "decalFragmentDeclaration",
-       DU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56627: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "depthPrePass",
-       DU = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
- ... (160 more removed lines; see GitHub link above)
+     var tU = FU(42047),
+       aU = FU(40429),
+       gU = FU(43832);
+     const pU = 4,
+       nU = 4,
+       NU = 1,
+       dU = 2,
+       AU = 8,
+       oU = 65536,
+       WU = oU >> 3,
+       KU = 14,
+       xU = 65537,
+       LU = 1 << KU,
+       eU = LU - 1,
+       bU = 59,
+       qU = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L4-L83)

```diff
-   56619: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "bumpFragment",
-       DU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56597: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
- ... (64 more removed lines; see GitHub link above)
+   57085: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L87-L90` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L11) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L87-L90)

```diff
-     var qU = yU(43243);
-     const RU = "objectIdFunctions",
-       DU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "bumpVertex",
+       gU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L96` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L17) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L96)

```diff
-   67261: (UU, oU, yU) => {
+   56996: (UU, uU, FU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L100-L103` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L21-L24) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L100-L103)

```diff
-     var qU = yU(43243);
-     const RU = "openpbrDielectricReflectance",
-       DU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "bumpVertexDeclaration",
+       gU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L109-L148` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L30) · [Before (L109-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L109-L148)

```diff
-   67270: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "openpbrGeometryInfo",
-       DU = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67276: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
- ... (24 more removed lines; see GitHub link above)
+   56942: (UU, uU, FU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L152-L181` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L34-L38) · [Before (L152-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L152-L181)

```diff
-     var qU = yU(43243);
-     const RU = "openpbrTransmissionLayerData",
-       DU = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67030: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "pbrBRDFFunctions",
-       DU = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     FU(56938), FU(56940);
+     const aU = "defaultUboDeclaration",
+       gU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L187-L241` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L44-L46) · [Before (L187-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L187-L241)

```diff
-   67100: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "pbrIBLFunctions",
-       DU = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56568: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
- ... (39 more removed lines; see GitHub link above)
+   56929: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       defaultVertexShader: () => mU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L243-L246` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L48-L52) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L243-L246)

```diff
-     var qU = yU(43243);
-     const RU = "sceneUboDeclaration",
-       DU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(56932);
+     const gU = "defaultVertexDeclaration",
+       pU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     tU.b.IncludesShadersStore[gU] || (tU.b.IncludesShadersStore[gU] = pU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L250-L261` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L56-L91) · [Before (L250-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L250-L261)

```diff
-     }
-   },
-   67343: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       geometryPixelShader: () => QU
-     });
-     var qU = yU(43243),
-       RU = yU(56517),
-       DU = yU(56605);
-     const VU = "mrtFragmentDeclaration",
-       kU = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     qU.c.IncludesShadersStore[VU] || (qU.c.IncludesShadersStore[VU] = kU);
+     };
+     var NU = FU(56938),
+       dU = FU(56940),
+       AU = FU(56942),
+       oU = FU(56945),
+       WU = FU(56950),
+       KU = FU(56958),
+       xU = FU(56962),
+       LU = FU(56968),
+       eU = FU(56971),
+       bU = FU(56978),
+       qU = FU(56987),
+       CU = FU(56996),
+       vU = FU(57005),
+       iU = FU(57007),
+       sU = FU(57010),
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L266-L287` → after: `L96-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/669.js#L96-L101) · [Before (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/669.js#L266-L287)

```diff
-     var ZU = yU(56591),
-       nU = yU(56563),
-       TU = yU(56597),
-       hU = yU(56342),
-       PU = yU(67054),
-       pU = yU(67256),
-       mU = yU(56318),
-       CU = yU(67030),
-       wU = yU(67261),
-       KU = yU(67100),
-       FU = yU(56568),
-       eU = yU(67270),
-       lU = yU(67276),
-       sU = yU(56616),
-       rU = yU(56619),
-       aU = yU(67287),
- ... (6 more removed lines; see GitHub link above)
+     var lU = FU(57120);
+     const OU = "defaultVertexShader",
+       TU = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     tU.b.ShadersStore[OU] || (tU.b.ShadersStore[OU] = TU);
+     const HU = [aU.b, nU, NU.e, dU.e, AU.b, oU.c, WU.d, KU.b, xU.b, LU.c, eU.d, bU.e, qU.e, CU.d, vU.b, iU.e, sU.e, GU.b, PU.c, hU.d, EU.e, yU.e, cU.b, zU.e, JU.c, SU.c, ZU.d, jU.b, QU.b, rU.c, IU.d, kU.c, BU.b, MU.d, fU, lU.d];
+     for (const wU of HU) tU.b.IncludesShadersStore[wU.name] || (tU.b.IncludesShadersStore[wU.name] = wU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L4)

```diff
-   56460: (UU, oU, yU) => {
+   57061: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L8)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L11)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L17)

```diff
-   56353: (UU, oU, yU) => {
+   56962: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L19)

```diff
-       e: () => VU
+       b: () => pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L21)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L24)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L30)

```diff
-   56349: (UU, oU, yU) => {
+   56958: (UU, uU, FU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L34)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L37)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L43)

```diff
-   56457: (UU, oU, yU) => {
+   57054: (UU, uU, FU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L45)

```diff
-       e: () => VU
+       c: () => pU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L47)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L50)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L56)

```diff
-   56486: (UU, oU, yU) => {
+   57094: (UU, uU, FU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L58)

```diff
-       c: () => VU
+       d: () => pU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L60-L63)

```diff
-     var qU = yU(43243);
-     const RU = "bumpVertex",
-       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "clipPlaneVertex",
+       gU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L69)

```diff
-   56492: (UU, oU, yU) => {
+   57005: (UU, uU, FU) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L71)

```diff
-       c: () => VU
+       b: () => pU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L73-L76)

```diff
-     var qU = yU(43243);
-     const RU = "clipPlaneVertex",
-       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "clipPlaneVertexDeclaration",
+       gU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L82)

```diff
-   56386: (UU, oU, yU) => {
+   56932: (UU, uU, FU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L86-L89)

```diff
-     var qU = yU(43243);
-     const RU = "clipPlaneVertexDeclaration",
-       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "decalVertexDeclaration",
+       gU = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L95)

```diff
-   67036: (UU, oU, yU) => {
+   57103: (UU, uU, FU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L99-L102)

```diff
-     var qU = yU(43243);
-     const RU = "harmonicsFunctions",
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "fogVertex",
+       gU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L108)

```diff
-   56356: (UU, oU, yU) => {
+   57007: (UU, uU, FU) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L110` → after: `L110-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L110-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L110-L136) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L110)

```diff
-       b: () => VU
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "fogVertexDeclaration",
+       gU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   56950: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L112` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L138) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L112)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L115` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L141) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L115)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L121` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L147) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L121)

```diff
-   56452: (UU, oU, yU) => {
+   57046: (UU, uU, FU) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L123` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L149) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L123)

```diff
-       b: () => VU
+       e: () => pU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L125` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L151) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L125)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L128` → after: `L154-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L154-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L154-L193) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L128)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57010: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "lightVxFragmentDeclaration",
+       gU = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L134` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L199) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L134)

```diff
-   56443: (UU, oU, yU) => {
+   57120: (UU, uU, FU) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L138` → after: `L203-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L203-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L203-L242) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L138)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
+     const aU = "logDepthVertex",
+       gU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   56978: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "mainUVVaryingDeclaration",
+       gU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+ ... (24 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L141` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L245) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L141)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L147` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L251) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L147)

```diff
-   56423: (UU, oU, yU) => {
+   57030: (UU, uU, FU) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L151` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L255) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L151)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L154` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L258) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L154)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L160` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L264) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L160)

```diff
-   56434: (UU, oU, yU) => {
+   57035: (UU, uU, FU) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L164` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L268) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L164)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L167` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L271) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L167)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L173` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L277) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L173)

```diff
-   56415: (UU, oU, yU) => {
+   57022: (UU, uU, FU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L177` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L281) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L177)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L180` → after: `L284-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L284-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L284-L323) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L180)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57063: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "prePassVertex",
+       gU = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L186` → after: `L329-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L329-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L329-L342) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L186)

```diff
-   56318: (UU, oU, yU) => {
+   57076: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "samplerVertexImplementation",
+       gU = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (v_INFONAME_==0.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}\n#ifdef UV2\nelse if (v_INFONAME_==1.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}\n#endif\n#ifd … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   56938: (UU, uU, FU) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L190` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L346) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L190)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L193` → after: `L349-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L349-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L349-L362) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L193)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57108: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "shadowsVertex",
+       gU = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L199-L201` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L368-L370) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L199-L201)

```diff
-   67341: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       geometryVertexShader: () => YU
+   56945: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L203-L211` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L372-L375) · [Before (L203-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L203-L211)

```diff
-     var qU = yU(43243),
-       RU = yU(56349),
-       DU = yU(56353),
-       VU = yU(56415),
-       kU = yU(56423),
-       MU = yU(56356);
-     const ZU = "geometryVertexDeclaration",
-       nU = "uniform mat4 viewProjection;uniform mat4 view;";
-     qU.c.IncludesShadersStore[ZU] || (qU.c.IncludesShadersStore[ZU] = nU);
+     var tU = FU(43635);
+     const aU = "uvAttributeDeclaration",
+       gU = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L215-L219` → after: `L379-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L379-L388) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L215-L219)

```diff
-     };
-     var hU = yU(56318);
-     const PU = "geometryUboDeclaration",
-       pU = "#include<sceneUboDeclaration>\n";
-     qU.c.IncludesShadersStore[PU] || (qU.c.IncludesShadersStore[PU] = pU);
+     }
+   },
+   57069: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "uvVariableDeclaration",
+       gU = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L223-L237` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/670.js#L392-L401) · [Before (L223-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/670.js#L223-L237)

```diff
-     };
-     var CU = yU(56386),
-       wU = yU(67036),
-       KU = yU(56434),
-       FU = yU(56443),
-       eU = yU(56452),
-       lU = yU(56457),
-       sU = yU(56460),
-       rU = yU(56492),
-       aU = yU(56486);
-     const OU = "geometryVertexShader",
-       JU = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
-     qU.c.ShadersStore[OU] || (qU.c.ShadersStore[OU] = JU);
-     const GU = [RU.b, DU.e, VU.c, kU.d, MU.b, TU, hU.e, mU, CU.b, wU.c, KU.e, FU.d, eU.b, lU.e, sU.c, rU.c, aU.c];
-     for (const QU of GU) qU.c.IncludesShadersStore[QU.name] || (qU.c.IncludesShadersStore[QU.name] = QU.shader);
+     }
+   },
+   57112: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "vertexColorMixing",
+       gU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L30) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L4)

```diff
-   56327: (UU, oU, yU) => {
+   57127: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "decalFragmentDeclaration",
+       gU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57245: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L8-L12` → after: `L34-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L34-L50) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L8-L12)

```diff
-     var qU = yU(43243);
-     yU(56318), yU(56325);
-     const RU = "defaultUboDeclaration",
-       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "lightFragmentDeclaration",
+       gU = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57154: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "lightUboDeclaration",
+       gU = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L18-L20` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L56-L58) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L18-L20)

```diff
-   56509: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       defaultPixelShader: () => fU
+   57160: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L22-L26` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L60-L63) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L22-L26)

```diff
-     var qU = yU(43243),
-       RU = yU(56511);
-     const DU = "defaultFragmentDeclaration",
-       VU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
+     var tU = FU(43635);
+     const aU = "ltcHelperFunctions",
+       gU = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L30-L45` → after: `L67-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L67-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L67-L76) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L30-L45)

```diff
-     };
-     var MU = yU(56318),
-       ZU = yU(56325),
-       nU = yU(56327),
-       TU = yU(56517),
-       hU = yU(56526),
-       PU = yU(56529),
-       pU = yU(56367),
-       mU = yU(56342),
-       CU = yU(56531),
-       wU = yU(56538),
-       KU = yU(56542),
-       FU = yU(56548);
-     const eU = "lightsFragmentFunctions",
-       lU = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
-     qU.c.IncludesShadersStore[eU] || (qU.c.IncludesShadersStore[eU] = lU);
+     }
+   },
+   56978: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "mainUVVaryingDeclaration",
+       gU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L49-L54` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L80-L89) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L49-L54)

```diff
-     };
-     var rU = yU(56554),
-       aU = yU(56563);
-     const OU = "fresnelFunction",
-       JU = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     qU.c.IncludesShadersStore[OU] || (qU.c.IncludesShadersStore[OU] = JU);
+     }
+   },
+   56940: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "meshUboDeclaration",
+       gU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L58-L73` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L93-L102) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L58-L73)

```diff
-     };
-     var YU = yU(56568),
-       QU = yU(56574),
-       AU = yU(56583),
-       HU = yU(56589),
-       bU = yU(56591),
-       xU = yU(56597),
-       NU = yU(56605),
-       zU = yU(56429),
-       vU = yU(56608),
-       tU = yU(56616),
-       gU = yU(56619),
-       LU = yU(56624);
-     const IU = "defaultFragmentAlpha",
-       BU = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
-     qU.c.IncludesShadersStore[IU] || (qU.c.IncludesShadersStore[IU] = BU);
+     }
+   },
+   57142: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "oitDeclaration",
+       gU = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L77-L87` → after: `L106-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L106-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/671.js#L106-L180) · [Before (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/671.js#L77-L87)

```diff
-     };
-     var SU = yU(56627),
-       dU = yU(56630),
-       uU = yU(56635),
-       XU = yU(56641),
-       EU = yU(56645);
-     const WU = "defaultPixelShader",
-       cU = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     qU.c.ShadersStore[WU] || (qU.c.ShadersStore[WU] = cU);
-     const iU = [RU.b, kU, MU.e, ZU.c, nU.e, TU.c, hU.b, PU.c, pU.c, mU.d, CU.e, wU.e, KU.d, FU.e, sU, rU.b, aU.c, GU, YU.b, QU.d, AU.e, HU.c, bU.b, xU.e, NU.e, zU.e, vU.c, tU.b, gU.e, LU.b, jU, SU.c, dU.e, uU.b, XU.d, EU.c];
-     for (const Uo of iU) qU.c.IncludesShadersStore[Uo.name] || (qU.c.IncludesShadersStore[Uo.name] = Uo.shader);
+     }
+   },
+   57276: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "oitFragment",
+       gU = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57189: (UU, uU, FU) => {
+ ... (59 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L4)

```diff
-   56616: (UU, oU, yU) => {
+   57236: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "bumpFragment",
+       gU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57213: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L48) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L8)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L11` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L51) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L11)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L17` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L17)

```diff
-   56605: (UU, oU, yU) => {
+   57217: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L19)

```diff
-       e: () => VU
+       d: () => pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L21` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L61) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L21)

```diff
-     var qU = yU(43243);
+     var tU = FU(43635);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L24` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L64) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L24)

```diff
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L30` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L70) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L30)

```diff
-   56641: (UU, oU, yU) => {
+   56950: (UU, uU, FU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L34-L37` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L74-L77) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L34-L37)

```diff
-     var qU = yU(43243);
-     const RU = "fogFragment",
-       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "helperFunctions",
+       gU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L43` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L83) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L43)

```diff
-   56608: (UU, oU, yU) => {
+   57130: (UU, uU, FU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L45` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L85) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L45)

```diff
-       c: () => VU
+       b: () => pU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L47-L50` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L87-L90) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L47-L50)

```diff
-     var qU = yU(43243);
-     const RU = "fogFragmentDeclaration",
-       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "objectIdFunctions",
+       gU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L56` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L96) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L56)

```diff
-   56342: (UU, oU, yU) => {
+   67795: (UU, uU, FU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L60-L63` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L100-L103) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L60-L63)

```diff
-     var qU = yU(43243);
-     const RU = "helperFunctions",
-       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "openpbrDielectricReflectance",
+       gU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L69` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L109) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L69)

```diff
-   56574: (UU, oU, yU) => {
+   67803: (UU, uU, FU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L73-L76` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L113-L116) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L73-L76)

```diff
-     var qU = yU(43243);
-     const RU = "imageProcessingDeclaration",
-       DU = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "openpbrGeometryInfo",
+       gU = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L82` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L122) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L82)

```diff
-   56583: (UU, oU, yU) => {
+   67810: (UU, uU, FU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L84` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L124) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L84)

```diff
-       e: () => VU
+       c: () => pU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L86-L89` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L126-L129) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L86-L89)

```diff
-     var qU = yU(43243);
-     const RU = "imageProcessingFunctions",
-       DU = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "openpbrIblFunctions",
+       gU = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L95` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L135) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L95)

```diff
-   56429: (UU, oU, yU) => {
+   67820: (UU, uU, FU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L97` → after: `L137-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L137-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L137-L150) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L97)

```diff
-       e: () => VU
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "openpbrSubsurfaceLayerData",
+       gU = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67814: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L99-L102` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L152-L155) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L99-L102)

```diff
-     var qU = yU(43243);
-     const RU = "logDepthDeclaration",
-       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "openpbrTransmissionLayerData",
+       gU = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L108` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L161) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L108)

```diff
-   56635: (UU, oU, yU) => {
+   67575: (UU, uU, FU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L112-L115` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L165-L168) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L112-L115)

```diff
-     var qU = yU(43243);
-     const RU = "logDepthFragment",
-       DU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "pbrBRDFFunctions",
+       gU = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L121` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L174) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L121)

```diff
-   56517: (UU, oU, yU) => {
+   67606: (UU, uU, FU) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L123` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L176) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L123)

```diff
-       c: () => VU
+       b: () => pU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L125-L128` → after: `L178-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L178-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L178-L194) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L125-L128)

```diff
-     var qU = yU(43243);
-     const RU = "objectIdFunctions",
-       DU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "pbrFragmentReflectionDeclaration",
+       gU = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   67656: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "pbrIBLFunctions",
+       gU = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L134` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L200) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L134)

```diff
-   56526: (UU, oU, yU) => {
+   57189: (UU, uU, FU) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L138-L142` → after: `L204-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L204-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/672.js#L204-L287) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/672.js#L138-L142)

```diff
-     var qU = yU(43243);
-     yU(56517);
-     const RU = "prePassDeclaration",
-       DU = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "reflectionFunction",
+       gU = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57182: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "samplerFragmentDeclaration",
+       gU = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4-L30` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L69) · [Before (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L30)

```diff
-   56616: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "clipPlaneFragment",
-       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56605: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
- ... (11 more removed lines; see GitHub link above)
+   57061: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "bakedVertexAnimation",
+       gU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   56962: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L34-L56` → after: `L73-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L73-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/673.js#L73-L147) · [Before (L34-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/673.js#L34-L56)

```diff
-     var qU = yU(43243);
-     const RU = "fogFragment",
-       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56608: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "fogFragmentDeclaration",
-       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "clipPlaneVertex",
+       gU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57005: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "clipPlaneVertexDeclaration",
+       gU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L60-L95` → after: `L151-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L151-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/673.js#L151-L199) · [Before (L60-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/673.js#L60-L95)

```diff
-     var qU = yU(43243);
-     const RU = "helperFunctions",
-       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   56429: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "logDepthDeclaration",
-       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
- ... (20 more removed lines; see GitHub link above)
+     var tU = FU(43635);
+     const aU = "morphTargetsVertexDeclaration",
+       gU = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57035: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "morphTargetsVertexGlobal",
+       gU = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L97-L118` → after: `L201-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L201-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/673.js#L201-L237) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/673.js#L97-L118)

```diff
-       skyPixelShader: () => wU
-     });
-     var qU = yU(43243),
-       RU = yU(56605),
-       DU = yU(56429),
-       VU = yU(56608),
-       kU = yU(56342),
-       MU = yU(56616),
-       ZU = yU(56635),
-       nU = yU(56641);
-     const TU = "imageProcessingCompatibility",
-       hU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
-     qU.c.IncludesShadersStore[TU] || (qU.c.IncludesShadersStore[TU] = hU);
-     const PU = {
-         name: TU,
-         shader: hU
- ... (6 more removed lines; see GitHub link above)
+       geometryVertexShader: () => cU
+     });
+     var tU = FU(43635),
+       aU = FU(56958),
+       gU = FU(56962),
+       pU = FU(57022),
+       nU = FU(57030),
+       NU = FU(56968);
+     const dU = "geometryVertexDeclaration",
+       AU = "uniform mat4 viewProjection;uniform mat4 view;";
+     tU.b.IncludesShadersStore[dU] || (tU.b.IncludesShadersStore[dU] = AU);
+     const oU = {
+       name: dU,
+       shader: AU
+     };
+     var WU = FU(56938);
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   56342: (UU, oU, yU) => {
+   56942: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L6)

```diff
-       d: () => VU
+       b: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "helperFunctions",
-       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     FU(56938), FU(56940);
+     const aU = "defaultUboDeclaration",
+       gU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L17)

```diff
-   66903: (UU, oU, yU) => {
+   57122: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L19)

```diff
-       rgbdDecodePixelShader: () => MU
+       defaultPixelShader: () => DU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L21-L27` → after: `L22-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L22-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/674.js#L22-L87) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/674.js#L21-L27)

```diff
-     var qU = yU(43243),
-       RU = yU(56342);
-     const DU = "rgbdDecodePixelShader",
-       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
-     const kU = [RU.d];
-     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
+     var tU = FU(43635),
+       aU = FU(57127);
+     const gU = "defaultFragmentDeclaration",
+       pU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     tU.b.IncludesShadersStore[gU] || (tU.b.IncludesShadersStore[gU] = pU);
+     const nU = {
+       name: gU,
+       shader: pU
+     };
+     var NU = FU(56938),
+       dU = FU(56940),
+       AU = FU(56942),
+       oU = FU(57130),
+       WU = FU(57136),
+       KU = FU(57142),
+       xU = FU(56978),
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/675.js#L4)

```diff
-   56342: (UU, oU, yU) => {
+   57234: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/675.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/675.js#L6)

```diff
-       d: () => VU
+       b: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "helperFunctions",
-       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "clipPlaneFragment",
+       gU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/675.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/675.js#L17-L19)

```diff
-   66917: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       rgbdEncodePixelShader: () => MU
+   57217: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L21-L27` → after: `L21-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L21-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/675.js#L21-L142) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/675.js#L21-L27)

```diff
-     var qU = yU(43243),
-       RU = yU(56342);
-     const DU = "rgbdEncodePixelShader",
-       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
-     const kU = [RU.d];
-     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
+     var tU = FU(43635);
+     const aU = "clipPlaneFragmentDeclaration",
+       gU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
+     const pU = {
+       name: aU,
+       shader: gU
+     }
+   },
+   57268: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU
+     });
+     var tU = FU(43635);
+     const aU = "fogFragment",
+       gU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+ ... (106 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L4)

```diff
-   56460: (UU, oU, yU) => {
+   57234: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L6)

```diff
-       c: () => VU
+       b: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "bakedVertexAnimation",
-       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "clipPlaneFragment",
+       gU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L17)

```diff
-   56353: (UU, oU, yU) => {
+   57217: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L19)

```diff
-       e: () => VU
+       d: () => pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L21-L24)

```diff
-     var qU = yU(43243);
-     const RU = "bakedVertexAnimationDeclaration",
-       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "clipPlaneFragmentDeclaration",
+       gU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L30)

```diff
-   56349: (UU, oU, yU) => {
+   57268: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L32)

```diff
-       b: () => VU
+       e: () => pU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L34-L37)

```diff
-     var qU = yU(43243);
-     const RU = "bonesDeclaration",
-       DU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "fogFragment",
+       gU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L43)

```diff
-   56457: (UU, oU, yU) => {
+   57225: (UU, uU, FU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L45)

```diff
-       e: () => VU
+       c: () => pU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L47-L50)

```diff
-     var qU = yU(43243);
-     const RU = "bonesVertex",
-       DU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "fogFragmentDeclaration",
+       gU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L56)

```diff
-   56492: (UU, oU, yU) => {
+   56950: (UU, uU, FU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L58)

```diff
-       c: () => VU
+       d: () => pU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L60-L63)

```diff
-     var qU = yU(43243);
-     const RU = "clipPlaneVertex",
-       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "helperFunctions",
+       gU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L69)

```diff
-   56386: (UU, oU, yU) => {
+   57032: (UU, uU, FU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L71)

```diff
-       b: () => VU
+       e: () => pU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L73-L76)

```diff
-     var qU = yU(43243);
-     const RU = "clipPlaneVertexDeclaration",
-       DU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "logDepthDeclaration",
+       gU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L82)

```diff
-   56498: (UU, oU, yU) => {
+   57260: (UU, uU, FU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L86-L89)

```diff
-     var qU = yU(43243);
-     const RU = "fogVertex",
-       DU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "logDepthFragment",
+       gU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L95-L97)

```diff
-   56394: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   67387: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       skyPixelShader: () => bU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L99-L102` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L99-L109) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L99-L102)

```diff
-     var qU = yU(43243);
-     const RU = "fogVertexDeclaration",
-       DU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635),
+       aU = FU(57217),
+       gU = FU(57032),
+       pU = FU(57225),
+       nU = FU(56950),
+       NU = FU(57234),
+       dU = FU(57260),
+       AU = FU(57268);
+     const oU = "imageProcessingCompatibility",
+       WU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     tU.b.IncludesShadersStore[oU] || (tU.b.IncludesShadersStore[oU] = WU);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L104-L167` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/676.js#L111-L118) · [Before (L104-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/676.js#L104-L167)

```diff
-       name: RU,
-       shader: DU
-     }
-   },
-   56356: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "instancesDeclaration",
-       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
- ... (48 more removed lines; see GitHub link above)
+         name: oU,
+         shader: WU
+       },
+       xU = "skyPixelShader",
+       LU = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     tU.b.ShadersStore[xU] || (tU.b.ShadersStore[xU] = LU);
+     const eU = [aU.d, gU.e, pU.c, nU.d, NU.b, dU.d, AU.e, KU];
+     for (const qU of eU) tU.b.IncludesShadersStore[qU.name] || (tU.b.IncludesShadersStore[qU.name] = qU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/677.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/677.js#L4)

```diff
-   56356: (UU, oU, yU) => {
+   56950: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/677.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/677.js#L6)

```diff
-       b: () => VU
+       d: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "instancesDeclaration",
-       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "helperFunctions",
+       gU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/677.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/677.js#L17-L19)

```diff
-   56452: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU
+   67462: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       rgbdDecodePixelShader: () => NU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L21-L41` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/677.js#L21-L27) · [Before (L21-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/677.js#L21-L41)

```diff
-     var qU = yU(43243);
-     const RU = "instancesVertex",
-       DU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67379: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       greasedLineVertexShader: () => ZU
-     });
-     var qU = yU(43243),
-       RU = yU(56356),
-       DU = yU(56452);
- ... (5 more removed lines; see GitHub link above)
+     var tU = FU(43635),
+       aU = FU(56950);
+     const gU = "rgbdDecodePixelShader",
+       pU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     tU.b.ShadersStore[gU] || (tU.b.ShadersStore[gU] = pU);
+     const nU = [aU.d];
+     for (const dU of nU) tU.b.IncludesShadersStore[dU.name] || (tU.b.IncludesShadersStore[dU.name] = dU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/678.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/678.js#L4)

```diff
-   56486: (UU, oU, yU) => {
+   56950: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/678.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/678.js#L6)

```diff
-       c: () => VU
+       d: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "bumpVertex",
-       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "helperFunctions",
+       gU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/678.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/678.js#L17-L19)

```diff
-   56378: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
+   67472: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       rgbdEncodePixelShader: () => NU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L21-L122` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/678.js#L21-L27) · [Before (L21-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/678.js#L21-L122)

```diff
-     var qU = yU(43243);
-     const RU = "bumpVertexDeclaration",
-       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
-     const VU = {
-       name: RU,
-       shader: DU
-     }
-   },
-   67036: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(43243);
-     const RU = "harmonicsFunctions",
-       DU = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
- ... (86 more removed lines; see GitHub link above)
+     var tU = FU(43635),
+       aU = FU(56950);
+     const gU = "rgbdEncodePixelShader",
+       pU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     tU.b.ShadersStore[gU] || (tU.b.ShadersStore[gU] = pU);
+     const nU = [aU.d];
+     for (const dU of nU) tU.b.IncludesShadersStore[dU.name] || (tU.b.IncludesShadersStore[dU.name] = dU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/679.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/679.js#L4)

```diff
-   56492: (UU, oU, yU) => {
+   57061: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L11)

```diff
-     var qU = yU(43243);
-     const RU = "clipPlaneVertex",
-       DU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     var tU = FU(43635);
+     const aU = "bakedVertexAnimation",
+       gU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     tU.b.IncludesShadersStore[aU] || (tU.b.IncludesShadersStore[aU] = gU);
```
