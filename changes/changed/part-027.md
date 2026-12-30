# Changed — Bundle Modifications Report (Part 027 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `27 / 85` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 12. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L183-L191` → after: `L1507-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1507-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1507-L1579) · [Before (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L183-L191)

```diff
-     }, Rm = (mm, Hm) => {
-       let Um = Hm._gl?.TEXTURE_2D;
-       mm.isCube && (Um = Hm._gl?.TEXTURE_CUBE_MAP), Hm._bindTextureDirectly(Um, mm, !0)
-     }, lm = (mm, Hm) => {
-       const Um = mm.JR();
-       for (let xm = 0; xm < Hm.fileInfo.images.length; xm++) {
-         const Pm = Hm.fileInfo.images[xm].levels[0];
-         if (mm._invertVScale = mm.invertY, -1 === Hm.format || Hm.format === dm.cTFRGB565)
-           if (mm.type = 10, mm.format = 4, !Um._features.basisNeedsPOT || Math.log2(Pm.width) % 1 === 0 && Math.log2(Pm.height) % 1 === 0) mm._invertVScale = !mm.invertY, mm.width = Pm.width + 3 & -4, mm.height = Pm.height + 3 & -4, mm.samplingMode = 2, Rm(mm, Um), Um._uploadData … [truncated]
+     }
+     async function qm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Em;
+       const am = mm.mD();
+       mm.format = 5, mm.type = 0, mm.generateMipMaps = !0, mm._cachedAnisotropicFilteringLevel = null, am.updateTextureSamplingMode(3, mm), await Lm(mm, xm, !0, Qm), mm.isReady = !0
+     }
+     async function zm(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em,
+         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Om = mm.mD(),
+         nm = new gm.c(Om, 5),
+         cm = new Ym.d(Om, nm);
+       mm._irradianceTexture = cm, cm._dominantDirection = Xm, nm.isCube = !0, nm.format = 5, nm.type = 0, nm.generateMipMaps = !0, nm._cachedAnisotropicFilteringLevel = null, nm.generateMipMaps = !0, nm.width = Qm, nm.height = Qm, Om.updateTextureSamplingMode(3, nm), await Lm(nm, … [truncated]
+     }
+     async function Lm(mm, xm, Xm) {
+       let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Em;
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L193-L195` → after: `L1581-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1581-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1581-L1589) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L193-L195)

```diff
-             const Hm = new Bm.e(Um, 2);
-             mm._invertVScale = mm.invertY, Hm.type = 10, Hm.format = 4, Hm.width = Pm.width + 3 & -4, Hm.height = Pm.height + 3 & -4, Rm(Hm, Um), Um._uploadDataToTextureDirectly(Hm, new Uint16Array(Pm.transcodedPixels.buffer), xm, 0, 4, !0), Um._rescaleTexture(Hm, mm, Um.scenes[0 … [truncated]
-               Um._releaseTexture(Hm), Rm(mm, Um)
+             const xm = new Image;
+             xm.src = Ym, cm = new Promise(((Xm, Om) => {
+               xm.onload = () => {
+                 jm(xm, Km, ym, Fm, Ym, am, Qm, em, Vm, bm, mm).then((() => Xm())).catch((mm => {
+                   Om(mm)
+                 }))
+               }, xm.onerror = mm => {
+                 Om(mm)
+               }
```

#### 14. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L198-L206` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1592) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L198-L206)

```diff
-         else {
-           mm.width = Pm.width, mm.height = Pm.height, mm.generateMipMaps = Hm.fileInfo.images[xm].levels.length > 1;
-           const dm = Im.GetInternalFormatFromBasisFormat(Hm.format, Um);
-           mm.format = dm, Rm(mm, Um);
-           const Bm = Hm.fileInfo.images[xm].levels;
-           for (let Hm = 0; Hm < Bm.length; Hm++) {
-             const Am = Bm[Hm];
-             Um._uploadCompressedDataToTextureDirectly(mm, dm, Am.width, Am.height, Am.transcodedPixels, xm, Hm)
-           }!Um._features.basisNeedsPOT || Math.log2(mm.width) % 1 === 0 && Math.log2(mm.height) % 1 === 0 || (Am.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           tm.push(cm)
```

#### 15. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L208-L212` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1594) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L208-L212)

```diff
-       }
-     }, Im = {
-       JSModuleURL: Lm.JSModuleURL,
-       WasmModuleURL: Lm.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (mm, Hm) => {
+       if (await Promise.all(tm), xm.length < cm) {
```

#### 16. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L214-L225` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1596-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1596-L1600) · [Before (L214-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L214-L225)

```diff
-         switch (mm) {
-           case dm.cTFETC1:
-             Um = 36196;
-             break;
-           case dm.cTFBC1:
-             Um = 33776;
-             break;
-           case dm.cTFBC4:
-             Um = 33779;
-             break;
-           case dm.cTFASTC_4x4:
-             Um = 37808;
+         const am = Math.pow(2, cm - 1 - xm.length),
+           Xm = am * am * 4;
+         switch (mm.type) {
+           case 0:
+             Qm = new Uint8Array(Xm);
```

#### 17. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L227-L228` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1602-L1603) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L227-L228)

```diff
-           case dm.cTFETC2:
-             Um = 37496;
+           case 2:
+             Qm = new Uint16Array(Xm);
```

#### 18. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L230-L231` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1605-L1606) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L230-L231)

```diff
-           case dm.cTFBC7:
-             Um = 36492
+           case 1:
+             Qm = new Float32Array(Xm)
```

#### 19. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L233-L238` → after: `L1608-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1608-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1608-L1625) · [Before (L233-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L233-L238)

```diff
-         if (void 0 === Um) throw "The chosen Basis transcoder format is not currently supported";
-         return Um
-       },
-       TranscodeAsync: km,
-       LoadTextureFromTranscodeResult: lm
-     };
+         for (let Om = xm.length; Om < cm; Om++)
+           for (let xm = 0; xm < 6; xm++) Km._uploadArrayBufferViewToTexture(bm?.texture || mm, Qm, xm, Om)
+       }
+       if (bm) {
+         const xm = mm._irradianceTexture;
+         mm._irradianceTexture = null, Km._releaseTexture(mm), bm._swapAndDie(mm), mm._irradianceTexture = xm
+       }
+       Fm && Fm.dispose(), em && (mm._lodTextureHigh && mm._lodTextureHigh._texture && (mm._lodTextureHigh._texture.isReady = !0), mm._lodTextureMid && mm._lodTextureMid._texture && (mm._lodTextureMid._texture.isReady = !0), mm._lodTextureLow && mm._lodTextureLow._texture && (mm._ … [truncated]
+     }
+ 
+     function Cm(mm, xm) {
+       const Qm = (xm = lm(xm)).irradiance;
+       if (!Qm) return;
+       const am = new nm.h;
+       Xm.n.FromArrayToRef(Qm.x, 0, am.x), Xm.n.FromArrayToRef(Qm.y, 0, am.y), Xm.n.FromArrayToRef(Qm.z, 0, am.z), Xm.n.FromArrayToRef(Qm.xx, 0, am.xx), Xm.n.FromArrayToRef(Qm.yy, 0, am.yy), Xm.n.FromArrayToRef(Qm.zz, 0, am.zz), Xm.n.FromArrayToRef(Qm.yz, 0, am.yz), Xm.n.FromArray … [truncated]
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L245-L253` → after: `L1632-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1632-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1632-L1898) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L245-L253)

```diff
-         const Dm = Hm.JR().getCaps(),
-           Bm = {
-             supportedCompressionFormats: {
-               etc1: !!Dm.etc1,
-               s3tc: !!Dm.s3tc,
-               pvrtc: !!Dm.pvrtc,
-               etc2: !!Dm.etc2,
-               astc: !!Dm.astc,
-               bc7: !!Dm.bptc
+         const Om = pm(mm);
+         if (Om) {
+           xm.width = Om.width, xm.height = Om.width;
+           try {
+             Hm || (Hm = !0, Ym.d.prototype._sphericalPolynomialTargetSize = 0, Ym.d.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Ym.d.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Rm.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = mm, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+                 return null
+               },
+ ... (251 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L255-L260` → after: `L1900-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1900-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1900-L1913) · [Before (L255-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L255-L260)

```diff
-           };
-         km(mm, Bm).then((mm => {
-           const Um = mm.fileInfo.images[0].levels.length > 1 && Hm.generateMipMaps;
-           lm(Hm, mm), Hm.JR()._setCubeMapTextureParams(Hm, Um), Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), dm && dm()
-         })).catch((mm => {
-           xm.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Hm.isReady = !0, Am && Am(mm)
+             const em = {
+               size: ym,
+               right: Om,
+               left: Xm,
+               up: nm,
+               down: Ym,
+               front: cm,
+               back: Km,
+               format: 5,
+               type: Xm instanceof Float32Array ? 1 : 0,
+               gammaSpace: bm
+             };
+             mm(this.ConvertCubeMapToSphericalPolynomial(em))
+           }))
```

#### 22. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L263-L264` → after: `L1916-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1916-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1916-L1952) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L263-L264)

```diff
-       loadData(mm, Hm, Um) {
-         const dm = Hm.JR().getCaps(),
+       static _AreaElement(mm, xm) {
+         return Math.atan2(mm * xm, Math.sqrt(mm * mm + xm * xm + 1))
+       }
+       static _DownsampleFace(mm, xm, Qm, am) {
+         const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
+           Om = Qm * Qm * am,
+           nm = new Float32Array(Om),
+           gm = xm / Qm,
+           Ym = 1 / (gm * gm);
+         for (let Km = 0; Km < Qm; Km++) {
+           const mm = Math.floor(Km * gm),
+             Om = Math.floor((Km + 1) * gm);
+           for (let cm = 0; cm < Qm; cm++) {
+             const ym = Math.floor(cm * gm),
+               em = Math.floor((cm + 1) * gm),
+               Fm = (Km * Qm + cm) * am;
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L266-L272` → after: `L1954-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1954-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1954-L1989) · [Before (L266-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L266-L272)

```diff
-             supportedCompressionFormats: {
-               etc1: !!dm.etc1,
-               s3tc: !!dm.s3tc,
-               pvrtc: !!dm.pvrtc,
-               etc2: !!dm.etc2,
-               astc: !!dm.astc,
-               bc7: !!dm.bptc
+             ...mm,
+             ...Xm,
+             size: Qm
+           }
+         }
+         const am = new Om.e;
+         let Ym = 0;
+         const cm = 2 / mm.size,
+           Km = cm,
+           ym = .5 * cm,
+           em = ym - 1;
+         for (let Om = 0; Om < 6; Om++) {
+           const xm = this._FileFaces[Om],
+             Qm = mm[xm.name];
+           let Fm = em;
+           const bm = 5 === mm.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L274-L279` → after: `L1991-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L1991-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L1991-L2071) · [Before (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L274-L279)

```diff
-           };
-         km(mm, Am).then((mm => {
-           const dm = mm.fileInfo.images[0].levels[0],
-             xm = mm.fileInfo.images[0].levels.length > 1 && Hm.generateMipMaps;
-           Um(dm.width, dm.height, xm, -1 !== mm.format, (() => {
-             lm(Hm, mm)
+             Fm += Km
+           }
+         }
+         const Fm = 6 * (4 * Math.PI) / 6 / Ym;
+         return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
+       }
+     }
+     cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), ne … [truncated]
+   },
+   55541: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Dispose: () => Pm,
+       DumpData: () => um,
+       DumpDataAsync: () => Dm,
+       DumpFramebuffer: () => Vm,
+       DumpTools: () => tm,
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L281-L283` → after: `L2073-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L2073-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L2073-L2115) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L281-L283)

```diff
-         })).catch((mm => {
-           xm.g.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), xm.g.Warn(`Failed to transcode Basis file: ${mm}`), Um(0, 0, !1, !1, (() => {}), !0)
-         }))
+         }
+       }, (() => {
+         const Xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         xm = [Km.f], (0, am.i)(mm, null, xm, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: mm => "EncodeImageAsync" in mm,
+             get: mm => mm.EncodeImageAsync
+           },
+           metadata: Xm
+         }, null, Qm), Xm && Object.defineProperty(mm, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   55804: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => sm
+   55511: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       _IESTextureLoader: () => gm
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L8) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L8-L18)

```diff
-     var dm = Um(44259),
-       xm = Um(44264),
-       Am = Um(44085),
-       Dm = Um(44226),
-       Bm = Um(44255),
-       Pm = Um(44252),
-       Lm = Um(44136),
-       Fm = Um(44148),
-       hm = Um(44342),
-       bm = Um(44442),
-       am = Um(44299);
+     var am = Qm(43891);
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L20-L44` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L10-L11) · [Before (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L20-L44)

```diff
-     function km(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const dm = Hm.width,
-         xm = Hm.height;
-       if (mm instanceof Float32Array) {
-         let Hm = mm.byteLength / mm.BYTES_PER_ELEMENT;
-         const Um = new Uint8Array(Hm);
-         for (; --Hm >= 0;) {
-           let dm = mm[Hm];
-           dm < 0 ? dm = 0 : dm > 1 && (dm = 1), Um[Hm] = 255 * dm
-         }
-         mm = Um
-       }
-       const Am = document.createElement("canvas");
-       Am.width = dm, Am.height = xm;
-       const Dm = Am.getContext("2d");
- ... (9 more removed lines; see GitHub link above)
+     function Xm(mm) {
+       return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L47-L53` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L14-L18) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L47-L53)

```diff
-     function Rm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const dm = mm.getInternalTexture();
-       if (!dm) return null;
-       const xm = mm._readPixelsSync(Hm, Um);
-       return xm ? km(xm, mm.getSize(), dm.invertY) : null
+     function Om(mm, xm, Qm) {
+       for (; Qm.length !== xm;) {
+         const xm = Xm(mm.lines[mm.index++]);
+         Qm.push(...xm)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L55-L61` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L20-L44) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L55-L61)

```diff
-     async function lm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const dm = mm.getInternalTexture();
-       if (!dm) return null;
-       const xm = await mm.readPixels(Hm, Um);
-       return xm ? km(xm, mm.getSize(), dm.invertY) : null
+ 
+     function nm(mm, xm, Qm) {
+       let Xm = 0,
+         Om = 0,
+         nm = 0,
+         gm = 0,
+         Ym = 0,
+         cm = 0;
+       for (let am = 0; am < mm.numberOfHorizontalAngles - 1; am++)
+         if (Qm < mm.horizontalAngles[am + 1] || am === mm.numberOfHorizontalAngles - 2) {
+           Om = am, nm = mm.horizontalAngles[am], gm = mm.horizontalAngles[am + 1];
+           break
+         } for (let am = 0; am < mm.numberOfVerticalAngles - 1; am++)
+         if (xm < mm.verticalAngles[am + 1] || am === mm.numberOfVerticalAngles - 2) {
+           Xm = am, Ym = mm.verticalAngles[am], cm = mm.verticalAngles[am + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L63-L134` → after: `L46-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L46-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L46-L57) · [Before (L63-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L63-L134)

```diff
-     var Im = Um(44593),
-       Nm = Um(44282);
-     let sm = (() => {
-       var mm;
-       let Hm, Um, km, sm, pm, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm = Bm.e,
-         Cm = [],
-         nm = [],
-         om = [],
-         zm = [],
-         Jm = [],
-         um = [],
-         Tm = [],
-         em = [],
-         Sm = [],
-         rm = [],
-         gm = [],
- ... (56 more removed lines; see GitHub link above)
+     class gm {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(mm, xm, Qm) {
+         const am = function(mm) {
+           const xm = {
+               lines: new TextDecoder("utf-8").decode(mm).split("\n"),
+               index: 0
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L136-L140` → after: `L59-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L59-L65) · [Before (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L136-L140)

```diff
-             Xm = (Hm, Um) => {
-               this._loadingError = !0, this._errorObject = {
-                 message: Hm,
-                 exception: Um
-               }, hm && hm(Hm, Um), mm.OnTextureLoadErrorObservable.notifyObservers(this)
+             Qm = {
+               version: xm.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 8. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L142-L158` → after: `L67-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L67-L88) · [Before (L142-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L142-L158)

```diff
-           if (!this.url && !Mm) return this._delayedOnLoad = cm, void(this._delayedOnError = Xm);
-           if (this._texture = Mm ?? this._getFromCache(this.url, Bm, Pm, this._invertY, pm, this.isCube), this._texture)
-             if (this._texture.isReady) Fm.b.SetImmediate((() => cm()));
-             else {
-               const mm = this._texture.onLoadedObservable.add(cm);
-               this._texture.onErrorObservable.add((Hm => {
-                 Xm(Hm.message, Hm.exception), this._texture?.onLoadedObservable.remove(mm)
-               }))
-             }
-           else if (Qm && Qm.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = cm, this._delayedOnError = Xm;
-           else {
-             try {
-               this._texture = qm.createTexture(this.url, Bm, this._invertY, Qm, Pm, cm, Xm, this._buffer, void 0, this._format, this._forcedExtension, Rm, lm, Nm, pm)
-             } catch (tm) {
-               throw Xm("error loading", tm), tm
-             }
- ... (1 more removed lines; see GitHub link above)
+           for (xm.index = 1; xm.lines.length > 0 && !xm.lines[xm.index].includes("TILT=");) xm.index++;
+           xm.lines[xm.index].includes("INCLUDE"), xm.index++;
+           const am = Xm(xm.lines[xm.index++]);
+           Qm.numberOfLights = am[0], Qm.lumensPerLamp = am[1], Qm.numberOfVerticalAngles = am[3], Qm.numberOfHorizontalAngles = am[4], Qm.photometricType = am[5], Qm.unitsType = am[6], Qm.width = am[7], Qm.length = am[8], Qm.height = am[9], xm.index++;
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Qm.candelaValues[Xm] = [];
+           Om(xm, Qm.numberOfVerticalAngles, Qm.verticalAngles), Om(xm, Qm.numberOfHorizontalAngles, Qm.horizontalAngles);
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++) Om(xm, Qm.numberOfVerticalAngles, Qm.candelaValues[Xm]);
+           let gm = -1;
+           for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
+             for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) gm = Math.max(gm, Qm.candelaValues[Xm][mm]);
+           if (gm > 0)
+             for (let Xm = 0; Xm < Qm.numberOfHorizontalAngles; Xm++)
+               for (let mm = 0; mm < Qm.numberOfVerticalAngles; mm++) Qm.candelaValues[Xm][mm] /= gm;
+           const Ym = 180,
+             cm = 360,
+             Km = new Float32Array(64800),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L160-L195` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L90-L93) · [Before (L160-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L160-L195)

```diff
-         }
-         updateURL(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             Um = arguments.length > 2 ? arguments[2] : void 0,
-             dm = arguments.length > 3 ? arguments[3] : void 0;
-           this.url && (this.releaseInternalTexture(), this.xUm().markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = mm), this.url = mm, this._buffer = Hm, this._forcedExtension = dm, this.delayLoadState = 4;
-           const xm = this._delayedOnLoad;
-           this._delayedOnLoad = () => {
-             xm ? xm() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Um && Um()
-           }, this.delayLoad()
-         }
-         delayLoad() {
-           if (4 !== this.delayLoadState) return;
-           const mm = this.xUm();
-           if (!mm) return;
-           let Hm = this.url;
- ... (20 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: Km
```

#### 10. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L197-L534` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/378.js#L95-L101) · [Before (L197-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/378.js#L197-L534)

```diff
-           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Dm.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Dm.c.Zero());
-           const Um = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
-             case mm.PLANAR_MODE:
-               Dm.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
-               break;
-             case mm.PROJECTION_MODE: {
-               Dm.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-               const mm = Hm.getProjectionMatrix();
-               this._cachedReflectionProjectionMatrixId = mm.updateFlag, mm.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-               break
-             }
-             default:
-               Dm.c.IdentityToRef(this._cachedReflectionTextureMatrix)
-           }
-           return Um && Hm.markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this))), this._cachedReflectionTextureMatrix
- ... (322 more removed lines; see GitHub link above)
+         }(new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength));
+         Qm(am.width, am.height, !!xm.useMipMaps, !1, (() => {
+           const mm = xm.mD();
+           xm.type = 1, xm.format = 6, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, am.data)
+         }))
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L4)

```diff
-   55832: (mm, Hm, Um) => {
+   55522: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L6)

```diff
-       _HDRTextureLoader: () => Fm
+       _BasisTextureLoader: () => Pm
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L8-L34) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L8-L44)

```diff
-     var dm = Um(44226);
-     class xm {
-       static ConvertPanoramaToCubemap(mm, Hm, Um, dm) {
-         let xm, Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Dm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (mm.length != Hm * Um * 3) {
-           if (mm.length != Hm * Um * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           xm = 4
-         } else xm = 3;
-         return {
-           front: this.CreateCubemapTexture(dm, this.FACE_FRONT, mm, Hm, Um, Am, Dm, xm),
-           back: this.CreateCubemapTexture(dm, this.FACE_BACK, mm, Hm, Um, Am, Dm, xm),
-           left: this.CreateCubemapTexture(dm, this.FACE_LEFT, mm, Hm, Um, Am, Dm, xm),
-           right: this.CreateCubemapTexture(dm, this.FACE_RIGHT, mm, Hm, Um, Am, Dm, xm),
-           up: this.CreateCubemapTexture(dm, this.FACE_UP, mm, Hm, Um, Am, Dm, xm),
- ... (21 more removed lines; see GitHub link above)
+     var am, Xm = Qm(44001),
+       Om = Qm(43756),
+       nm = Qm(55524),
+       gm = Qm(43734);
+ 
+     function Ym() {
+       const mm = 0,
+         xm = 1,
+         Qm = 2,
+         am = 3,
+         Xm = 6,
+         Om = 8,
+         nm = 9,
+         gm = 10,
+         Ym = 14;
+       let cm = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L37-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L37-L58) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L47-L52)

```diff
-                 const Fm = Pm.subtract(Am).scale(lm).add(Am);
-                 Fm.normalize();
-                 const hm = this.CalcProjectionSpherical(Fm, Um, dm, xm, Bm, Dm);
-                 Lm[Im * mm * 3 + 3 * Hm + 0] += hm.r * bm, Lm[Im * mm * 3 + 3 * Hm + 1] += hm.g * bm, Lm[Im * mm * 3 + 3 * Hm + 2] += hm.b * bm, Am = Am.add(am), Pm = Pm.add(km)
-               }
-             lm += Rm * hm
+                 const gm = xm + 8 * (Ym * nm + am);
+                 Xm[0] = mm[gm] | mm[gm + 1] << 8, Xm[1] = mm[gm + 2] | mm[gm + 3] << 8, Xm[2] = (2 * (31 & Xm[0]) + 1 * (31 & Xm[1])) / 3 | (2 * (2016 & Xm[0]) + 1 * (2016 & Xm[1])) / 3 & 2016 | (2 * (63488 & Xm[0]) + 1 * (63488 & Xm[1])) / 3 & 63488, Xm[3] = (2 * (31 & Xm[1]) +  … [truncated]
+                 for (let xm = 0; xm < 4; xm++) {
+                   const nm = mm[gm + 4 + xm];
+                   let cm = (4 * Ym + xm) * Qm + 4 * am;
+                   Om[cm++] = Xm[3 & nm], Om[cm++] = Xm[nm >> 2 & 3], Om[cm++] = Xm[nm >> 4 & 3], Om[cm] = Xm[nm >> 6 & 3]
+                 }
+               }
+             return Om
+           }(nm, 0, mm.getImageWidth(xm, Qm) + 3 & -4, mm.getImageHeight(xm, Qm) + 3 & -4)
+         }
+         return nm
+       }
+       onmessage = ym => {
+         if ("init" === ym.data.action) {
+           if (ym.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L235-L238) · [Before (L55-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(mm, Hm, Um, dm, xm, Am) {
-         let Dm = Math.atan2(mm.z, mm.x);
-         const Bm = Math.acos(mm.y);
-         for (; Dm < -Math.PI;) Dm += 2 * Math.PI;
-         for (; Dm > Math.PI;) Dm -= 2 * Math.PI;
-         let Pm = Dm / Math.PI;
-         const Lm = Bm / Math.PI;
-         Pm = .5 * Pm + .5;
-         let Fm = Math.round(Pm * Um);
-         Fm < 0 ? Fm = 0 : Fm >= Um && (Fm = Um - 1);
-         let hm = Math.round(Lm * dm);
-         hm < 0 ? hm = 0 : hm >= dm && (hm = dm - 1);
-         const bm = Am ? dm - hm - 1 : hm;
-         return {
-           r: Hm[bm * Um * xm + Fm * xm + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: bm,
+       LoadTextureFromTranscodeResult: Dm
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L243-L261) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(mm, xm, Qm, am, Om) {
+         if (Array.isArray(mm)) return;
+         const nm = xm.mD().getCaps(),
+           gm = {
+             supportedCompressionFormats: {
+               etc1: !!nm.etc1,
+               s3tc: !!nm.s3tc,
+               pvrtc: !!nm.pvrtc,
+               etc2: !!nm.etc2,
+               astc: !!nm.astc,
+               bc7: !!nm.bptc
+             }
+           };
+         bm(mm, gm).then((mm => {
+           const Qm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
+           Dm(xm, mm), xm.mD()._setCubeMapTextureParams(xm, Qm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/379.js#L264-L282) · [Before (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/379.js#L161-L169)

```diff
-         const dm = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
-           xm = Bm(dm),
-           Am = Pm(dm, xm),
-           Dm = xm.width * xm.height,
-           Lm = new Float32Array(4 * Dm);
-         for (let Bm = 0; Bm < Dm; Bm += 1) Lm[4 * Bm] = Am[3 * Bm], Lm[4 * Bm + 1] = Am[3 * Bm + 1], Lm[4 * Bm + 2] = Am[3 * Bm + 2], Lm[4 * Bm + 3] = 1;
-         Um(xm.width, xm.height, Hm.generateMipMaps, !1, (() => {
-           const mm = Hm.JR();
-           Hm.type = 1, Hm.format = 5, Hm._gammaSpace = !1, mm._uploadDataToTextureDirectly(Hm, Lm)
+         const am = xm.mD().getCaps(),
+           Om = {
+             supportedCompressionFormats: {
+               etc1: !!am.etc1,
+               s3tc: !!am.s3tc,
+               pvrtc: !!am.pvrtc,
+               etc2: !!am.etc2,
+               astc: !!am.astc,
+               bc7: !!am.bptc
+             }
+           };
+         bm(mm, Om).then((mm => {
+           const am = mm.fileInfo.images[0].levels[0],
+             Xm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
+           Qm(am.width, am.height, Xm, -1 !== mm.format, (() => {
+             Dm(xm, mm)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L4-L6)

```diff
-   55841: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       _KTXTextureLoader: () => Rm
+   55524: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => tm
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L111` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L8-L18) · [Before (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L8-L111)

```diff
-     var dm = Um(44114);
-     class xm {
-       constructor(mm, Hm) {
-         if (this.data = mm, this.isInvalid = !1, !xm.IsValid(mm)) return this.isInvalid = !0, void dm.c.Error("texture missing KTX identifier");
-         const Um = Uint32Array.BYTES_PER_ELEMENT,
-           Am = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Um),
-           Dm = 67305985 === Am.getUint32(0, !0);
-         return this.glType = Am.getUint32(1 * Um, Dm), this.glTypeSize = Am.getUint32(2 * Um, Dm), this.glFormat = Am.getUint32(3 * Um, Dm), this.glInternalFormat = Am.getUint32(4 * Um, Dm), this.glBaseInternalFormat = Am.getUint32(5 * Um, Dm), this.pixelWidth = Am.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(mm, Hm) {
-         switch (this.loadType) {
-           case xm.COMPRESSED_2D:
-             this._upload2DCompressedLevels(mm, Hm);
-           case xm.TEX_2D:
-           case xm.COMPRESSED_3D:
-           case xm.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var am = Qm(43914),
+       Xm = Qm(43921),
+       Om = Qm(43736),
+       nm = Qm(43874),
+       gm = Qm(43912),
+       Ym = Qm(43903),
+       cm = Qm(43785),
+       Km = Qm(43791),
+       ym = Qm(44011),
+       em = Qm(44094),
+       Fm = Qm(43977);
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L114-L115` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L21-L44) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L114-L115)

```diff
-       const Um = Hm?.jsDecoderModule || KTX2DECODER;
-       mm && (mm.wasmBaseUrl && (Um.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Um.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Um.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const am = xm.width,
+         Xm = xm.height;
+       if (mm instanceof Float32Array) {
+         let xm = mm.byteLength / mm.BYTES_PER_ELEMENT;
+         const Qm = new Uint8Array(xm);
+         for (; --xm >= 0;) {
+           let am = mm[xm];
+           am < 0 ? am = 0 : am > 1 && (am = 1), Qm[xm] = 255 * am
+         }
+         mm = Qm
+       }
+       const Om = document.createElement("canvas");
+       Om.width = am, Om.height = Xm;
+       const nm = Om.getContext("2d");
+       if (!nm) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L119-L130` → after: `L48-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L48-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L48-L158) · [Before (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L119-L130)

```diff
-       let Hm;
-       "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Um => {
-         if (Um.data) switch (Um.data.action) {
-           case "init": {
-             const dm = Um.data.urls;
-             dm && (dm.jsDecoderModule && "undefined" === typeof mm && (importScripts(dm.jsDecoderModule), mm = KTX2DECODER), hm(dm)), Um.data.wasmBinaries && hm(void 0, {
-               ...Um.data.wasmBinaries,
-               jsDecoderModule: mm
-             }), Hm = new mm.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const am = mm.getInternalTexture();
+       if (!am) return null;
+       const Xm = mm._readPixelsSync(xm, Qm);
+       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+     }
+     async function Dm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const am = mm.getInternalTexture();
+       if (!am) return null;
+       const Xm = await mm.readPixels(xm, Qm);
+       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+     }
+     var um = Qm(44243),
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L155-L214` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L161-L169) · [Before (L155-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L155-L214)

```diff
-       }
-     }! function(mm) {
-       mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
-     }(Bm || (Bm = {})),
-     function(mm) {
-       mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(Pm || (Pm = {})),
-     function(mm) {
-       mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(Lm || (Lm = {}));
-     class am {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(mm) {
-         if (am._WorkerPoolPromise || am._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         updateURL(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Qm = arguments.length > 2 ? arguments[2] : void 0,
+             am = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.Vxm().markAllMaterialsAsDirty(1, (mm => mm.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = mm), this.url = mm, this._buffer = xm, this._forcedExtension = am, this.delayLoadState = 4;
+           const Xm = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             Xm ? Xm() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Qm && Qm()
+           }, this.delayLoad()
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L216-L229` → after: `L171-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L171-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L171-L227) · [Before (L216-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L216-L229)

```diff
-       }
-       async _uploadAsync(mm, Hm, Um) {
-         const dm = await this._decodeAsync(mm, Um);
-         this._createTexture(dm, Hm, Um)
-       }
-       async _decodeAsync(mm, Hm) {
-         const Um = this._engine.getCaps(),
-           dm = {
-             astc: !!Um.astc,
-             bptc: !!Um.bptc,
-             s3tc: !!Um.s3tc,
-             pvrtc: !!Um.pvrtc,
-             etc2: !!Um.etc2,
-             etc1: !!Um.etc1
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const mm = this.Vxm();
+           if (!mm) return;
+           let xm = this.url;
+           !xm && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (xm = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(xm, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
+         }
+         _prepareRowForTextureGeneration(mm, xm, Qm, am) {
+           mm *= this._cachedUScale, xm *= this._cachedVScale, mm -= this.uRotationCenter * this._cachedUScale, xm -= this.vRotationCenter * this._cachedVScale, Qm -= this.wRotationCenter, nm.n.TransformCoordinatesFromFloatsToRef(mm, xm, Qm, this._rowGenerationMatrix, am), am.x += … [truncated]
+         }
+         getTextureMatrix() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * mm === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * mm, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const xm = this.Vxm();
+           if (!xm) return this._cachedTextureMatrix;
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L231-L255` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L229) · [Before (L231-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L231-L255)

```diff
-         if (am._WorkerPoolPromise) {
-           const Um = await am._WorkerPoolPromise;
-           return await new Promise(((xm, Am) => {
-             Um.push(((Um, Dm) => {
-               const Bm = mm => {
-                   Um.removeEventListener("error", Bm), Um.removeEventListener("message", Pm), Am(mm), Dm()
-                 },
-                 Pm = mm => {
-                   "decoded" === mm.data.action && (Um.removeEventListener("error", Bm), Um.removeEventListener("message", Pm), mm.data.success ? xm(mm.data.decodedData) : Am({
-                     message: mm.data.BB
-                   }), Dm())
-                 };
-               Um.addEventListener("error", Bm), Um.addEventListener("message", Pm), Um.postMessage({
-                 action: "setDefaultDecoderOptions",
-                 options: am.DefaultDecoderOptions._getKTX2DecoderOptions()
-               });
- ... (9 more removed lines; see GitHub link above)
+           return Pm.d.Clone((() => new mm(this._texture ? this._texture.url : null, this.Vxm(), xm)), this)
```

#### 8. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L257-L267` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L231-L242) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L257-L267)

```diff
-         if (am._DecoderModulePromise) {
-           const dm = await am._DecoderModulePromise;
-           return am.DefaultDecoderOptions.isDirty && (am._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = am.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xm, Am) => {
-             dm.decode(mm, Um, Hm).then((mm => {
-               xm(mm)
-             })).catch((mm => {
-               Am({
-                 message: mm
-               })
-             }))
-           }))
+         serialize() {
+           const xm = this.name;
+           mm.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const Qm = super.serialize(mm._SerializeInternalTextureUniqueId);
+           if (!Qm) return null;
+           if (mm.SerializeBuffers || mm.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Qm.base64String = this._buffer, Qm.name = Qm.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const mm = this.mimeType || "image/png";
+             Qm.base64String = `data:${mm};base64,${(0,Fm.g)(this._buffer)}`
+           } else(mm.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Qm.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Vm(this) : Dm(this));
+           return Qm.invertY = this._invertY, Qm.samplingMode = this.samplingMode, Qm._creationFlags = this._creationFlags, Qm._useSRGBBuffer = this._useSRGBBuffer, mm._SerializeInternalTextureUniqueId && (Qm.internalTextureUniqueId = this._texture?.uniqueId), Qm.internalTextureLa … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L269-L286` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L244-L245) · [Before (L269-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L269-L286)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(mm, Hm, Um) {
-         if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, Hm), Um && (Um.transcodedFormat = mm.transcodedFormat, Um.isInGammaSpace = mm.isInGammaSpace, Um.hasAlpha = mm.hasAlpha, Um.transcoderName = mm.transcoderName);
-         let dm = !0;
-         switch (mm.transcodedFormat) {
-           case 32856:
-             Hm.type = 0, Hm.format = 5;
-             break;
-           case 33321:
-             Hm.type = 0, Hm.format = 6;
-             break;
-           case 33323:
-             Hm.type = 0, Hm.format = 7;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Texture"
```

#### 10. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L288-L292` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L247-L248) · [Before (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L288-L292)

```diff
-         if (Hm._gammaSpace = mm.isInGammaSpace, Hm.generateMipMaps = mm.mipmaps.length > 1, Hm.width = mm.mipmaps[0].width, Hm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
-         for (let xm = 0; xm < mm.mipmaps.length; ++xm) {
-           const Um = mm.mipmaps[xm];
-           if (!Um || !Um.data) throw new Error("KTX2 container - could not transcode one of the image");
-           dm ? (Hm.width = Um.width, Hm.height = Um.height, this._engine._uploadDataToTextureDirectly(Hm, Um.data, 0, xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Hm, mm.transcodedFormat, Um.width, Um.height, Um.data, 0, xm)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 11. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L294-L299` → after: `L250-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L250-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L250-L335) · [Before (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L294-L299)

```diff
-         Hm._extension = ".ktx2", Hm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(mm) {
-         if (mm.byteLength >= 12) {
-           const Hm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
-           if (171 === Hm[0] && 75 === Hm[1] && 84 === Hm[2] && 88 === Hm[3] && 32 === Hm[4] && 50 === Hm[5] && 48 === Hm[6] && 187 === Hm[7] && 13 === Hm[8] && 10 === Hm[9] && 26 === Hm[10] && 10 === Hm[11]) return !0
+         static Parse(xm, Qm, am) {
+           if (xm.customType) {
+             const mm = ym.c.Instantiate(xm.customType).Parse(xm, Qm, am);
+             return xm.samplingMode && mm.updateSamplingMode && mm._samplingMode && mm._samplingMode !== xm.samplingMode && mm.updateSamplingMode(xm.samplingMode), mm
+           }
+           if (xm.isCube && !xm.isRenderTarget) return mm._CubeTextureParser(xm, Qm, am);
+           const Xm = void 0 !== xm.internalTextureUniqueId;
+           if (!xm.name && !xm.isRenderTarget && !Xm) return null;
+           let Om;
+           if (Xm) {
+             const mm = Qm.mD().getLoadedTexturesCache();
+             for (const Qm of mm)
+               if (Qm.uniqueId === xm.internalTextureUniqueId) {
+                 Om = Qm;
+                 break
+               }
+ ... (70 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L301-L416` → after: `L337-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L337-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L337-L374) · [Before (L301-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function km(mm) {
-       switch (mm) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
- ... (100 more removed lines; see GitHub link above)
+         static CreateFromBase64String(xm, Qm, am, Xm, Om) {
+           let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm.TRILINEAR_SAMPLINGMODE;
+           return new mm("data:" + Qm, am, Xm, Om, nm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, xm, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(xm, Qm, am) {
+           let Xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             Om = arguments.length > 4 ? arguments[4] : void 0,
+             nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mm.TRILINEAR_SAMPLINGMODE,
+             Ym = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             cm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             Km = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             ym = arguments.length > 10 ? arguments[10] : void 0,
+             em = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== xm.substring(0, 5) && (xm = "data:" + xm), new mm(xm, am, Om, nm, gm, Ym, cm, Qm, Xm, Km, void 0, void 0, ym, em)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L418-L452` → after: `L376-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L376-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/380.js#L376-L534) · [Before (L418-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/380.js#L418-L452)

```diff
-           }
-         }), this._ktx2DecoderOptions = mm, mm
-       }
-     };
-     class Rm {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(mm, Hm, Um, dm) {
-         if (Array.isArray(mm)) return;
-         Hm._invertVScale = !Hm.invertY;
-         const Am = Hm.JR(),
-           Dm = new xm(mm, 6),
-           Bm = km(Dm.glInternalFormat);
-         null !== Bm ? (Hm.format = Bm, Hm._useSRGBBuffer = Am._getUseSRGBBuffer(!0, !Hm.generateMipMaps), Hm._gammaSpace = !0) : Hm.format = Dm.glInternalFormat;
-         const Pm = Dm.numberOfMipmapLevels > 1 && Hm.generateMipMaps;
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: Om
+         }, fm, hm), (0, am.i)(null, null, Qm, {
+           kind: "field",
+           name: "uOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "uOffset" in mm,
+             get: mm => mm.uOffset,
+             set: (mm, xm) => {
+               mm.uOffset = xm
+             }
+           },
+           metadata: Om
+         }, Um, Nm), (0, am.i)(null, null, bm, {
+ ... (143 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   55848: (mm, Hm, Um) => {
+   55550: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       _TGATextureLoader: () => Bm
+       _HDRTextureLoader: () => Km
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L8-L87) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L8)

```diff
-     var dm = Um(44114);
+     var am = Qm(43874);
+     class Xm {
+       static ConvertPanoramaToCubemap(mm, xm, Qm, am) {
+         let Xm, Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (mm.length != xm * Qm * 3) {
+           if (mm.length != xm * Qm * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Xm = 4
+         } else Xm = 3;
+         return {
+           front: this.CreateCubemapTexture(am, this.FACE_FRONT, mm, xm, Qm, Om, nm, Xm),
+           back: this.CreateCubemapTexture(am, this.FACE_BACK, mm, xm, Qm, Om, nm, Xm),
+           left: this.CreateCubemapTexture(am, this.FACE_LEFT, mm, xm, Qm, Om, nm, Xm),
+           right: this.CreateCubemapTexture(am, this.FACE_RIGHT, mm, xm, Qm, Om, nm, Xm),
+           up: this.CreateCubemapTexture(am, this.FACE_UP, mm, xm, Qm, Om, nm, Xm),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L90-L108) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L11-L23)

```diff
-       let Hm = 0;
-       return {
-         id_length: mm[Hm++],
-         colormap_type: mm[Hm++],
-         image_type: mm[Hm++],
-         colormap_index: mm[Hm++] | mm[Hm++] << 8,
-         colormap_length: mm[Hm++] | mm[Hm++] << 8,
-         colormap_size: mm[Hm++],
-         origin: [mm[Hm++] | mm[Hm++] << 8, mm[Hm++] | mm[Hm++] << 8],
-         width: mm[Hm++] | mm[Hm++] << 8,
-         height: mm[Hm++] | mm[Hm++] << 8,
-         pixel_size: mm[Hm++],
-         flags: mm[17]
+       let xm = nm(mm, 0);
+       if ("#" != xm[0] || "?" != xm[1]) throw "Bad HDR Format.";
+       let Qm = !1,
+         am = !1,
+         Xm = 0;
+       do {
+         Xm += xm.length + 1, xm = nm(mm, Xm), "FORMAT=32-bit_rle_rgbe" == xm ? am = !0 : 0 == xm.length && (Qm = !0)
+       } while (!Qm);
+       if (!am) throw "HDR Bad header format, unsupported FORMAT";
+       Xm += xm.length + 1, xm = nm(mm, Xm);
+       const Om = /^-Y (.*) \+X (.*)$/g.exec(xm);
+       if (!Om || Om.length < 3) throw "HDR Bad header format, no size";
+       const gm = parseInt(Om[2]),
+         Ym = parseInt(Om[1]);
+       if (gm < 8 || gm > 32767) throw "HDR Bad header format, unsupported size";
+       return Xm += xm.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L113-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L113-L148) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L28-L49)

```diff
-       if (Hm.length < 19) return void dm.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let Um = 18;
-       const Am = xm(Hm);
-       if (Am.id_length + Um > Hm.length) return void dm.c.Error("Unable to load TGA file - Not enough data");
-       Um += Am.id_length;
-       let Bm, Pm = !1,
-         Lm = !1,
-         Fm = !1;
-       switch (Am.image_type) {
-         case 9:
-           Pm = !0;
-         case 1:
-           Lm = !0;
-           break;
-         case 10:
-           Pm = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(mm, xm) {
+         let Qm = xm.height;
+         const am = xm.width;
+         let Xm, nm, gm, Ym, Km, ym, em, Fm, bm = xm.dataPosition;
+         const Vm = new ArrayBuffer(4 * am),
+           Dm = new Uint8Array(Vm),
+           um = new ArrayBuffer(xm.width * xm.height * 4 * 3),
+           Pm = new Float32Array(um);
+         for (; Qm > 0;) {
+           if (Xm = mm[bm++], nm = mm[bm++], gm = mm[bm++], Ym = mm[bm++], 2 != Xm || 2 != nm || 128 & gm || xm.width < 8 || xm.width > 32767) return cm(mm, xm);
+           if ((gm << 8 | Ym) != am) throw "HDR Bad header format, wrong scan line width";
+           for (ym = 0, Fm = 0; Fm < 4; Fm++)
+             for (em = (Fm + 1) * am; ym < em;)
+               if (Xm = mm[bm++], nm = mm[bm++], Xm > 128) {
+                 if (Km = Xm - 128, 0 == Km || Km > em - ym) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; Km-- > 0;) Dm[ym++] = nm
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L150) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L51-L85)

```diff
-       const hm = Am.pixel_size >> 3,
-         bm = Am.width * Am.height * hm;
-       let am, km, Rm, lm, Im, Nm, sm;
-       if (Lm && (am = Hm.subarray(Um, Um += Am.colormap_length * (Am.colormap_size >> 3))), Pm) {
-         let mm, dm, xm;
-         Bm = new Uint8Array(bm);
-         let Am = 0;
-         const Dm = new Uint8Array(hm);
-         for (; Um < bm && Am < bm;)
-           if (mm = Hm[Um++], dm = 1 + (127 & mm), 128 & mm) {
-             for (xm = 0; xm < hm; ++xm) Dm[xm] = Hm[Um++];
-             for (xm = 0; xm < dm; ++xm) Bm.set(Dm, Am + xm * hm);
-             Am += hm * dm
-           } else {
-             for (dm *= hm, xm = 0; xm < dm; ++xm) Bm[Am + xm] = Hm[Um++];
-             Am += dm
- ... (19 more removed lines; see GitHub link above)
+       return em
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L152) · [Before (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L87-L157)

```diff
-     const Dm = {
-       GetTGAHeader: xm,
-       UploadContent: Am,
-       _getImageData8bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
-         const Lm = Um,
-           Fm = Hm,
-           hm = mm.width,
-           bm = mm.height;
-         let am, km, Rm, lm = 0;
-         const Im = new Uint8Array(hm * bm * 4);
-         for (Rm = dm; Rm !== Am; Rm += xm)
-           for (km = Dm; km !== Pm; km += Bm, lm++) am = Lm[lm], Im[4 * (km + hm * Rm) + 3] = 255, Im[4 * (km + hm * Rm) + 2] = Fm[3 * am + 0], Im[4 * (km + hm * Rm) + 1] = Fm[3 * am + 1], Im[4 * (km + hm * Rm) + 0] = Fm[3 * am + 2];
-         return Im
-       },
-       _getImageData16bits: function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
-         const Lm = Um,
- ... (55 more removed lines; see GitHub link above)
+     Xm.FACE_LEFT = [new am.n(-1, -1, -1), new am.n(1, -1, -1), new am.n(-1, 1, -1), new am.n(1, 1, -1)], Xm.FACE_RIGHT = [new am.n(1, -1, 1), new am.n(-1, -1, 1), new am.n(1, 1, 1), new am.n(-1, 1, 1)], Xm.FACE_FRONT = [new am.n(1, -1, -1), new am.n(1, -1, 1), new am.n(1, 1, -1), … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L158) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L162-L166) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L167)

```diff
-           Dm = xm(dm);
+           Xm = gm(am),
+           Om = Ym(am, Xm),
+           nm = Xm.width * Xm.height,
+           cm = new Float32Array(4 * nm);
+         for (let gm = 0; gm < nm; gm += 1) cm[4 * gm] = Om[3 * gm], cm[4 * gm + 1] = Om[3 * gm + 1], cm[4 * gm + 2] = Om[3 * gm + 2], cm[4 * gm + 3] = 1;
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/381.js#L168-L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/381.js#L169)

```diff
-           Am(Hm, dm)
+           const mm = xm.mD();
+           xm.type = 1, xm.format = 5, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, cm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   55852: (mm, Hm, Um) => {
+   55559: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L6-L7)

```diff
-       ReadExrDataAsync: () => bH,
-       _ExrTextureLoader: () => hH
+       _KTXTextureLoader: () => Vm
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L9-L43` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L8-L47) · [Before (L9-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L9-L43)

```diff
-     var dm = Um(44114),
-       xm = Um(44246),
-       Am = Um(44311);
-     const Dm = 4,
-       Bm = 4,
-       Pm = 1,
-       Lm = 2,
-       Fm = 8,
-       hm = 65536,
-       bm = hm >> 3,
-       am = 14,
-       km = 65537,
-       Rm = 1 << am,
-       lm = Rm - 1,
-       Im = 59,
-       Nm = 63,
- ... (19 more removed lines; see GitHub link above)
+     var am = Qm(43756);
+     class Xm {
+       constructor(mm, xm) {
+         if (this.data = mm, this.isInvalid = !1, !Xm.IsValid(mm)) return this.isInvalid = !0, void am.c.Error("texture missing KTX identifier");
+         const Qm = Uint32Array.BYTES_PER_ELEMENT,
+           Om = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qm),
+           nm = 67305985 === Om.getUint32(0, !0);
+         return this.glType = Om.getUint32(1 * Qm, nm), this.glTypeSize = Om.getUint32(2 * Qm, nm), this.glFormat = Om.getUint32(3 * Qm, nm), this.glInternalFormat = Om.getUint32(4 * Qm, nm), this.glBaseInternalFormat = Om.getUint32(5 * Qm, nm), this.pixelWidth = Om.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(mm, xm) {
+         switch (this.loadType) {
+           case Xm.COMPRESSED_2D:
+             this._upload2DCompressedLevels(mm, xm);
+           case Xm.TEX_2D:
+           case Xm.COMPRESSED_3D:
+           case Xm.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L45-L48` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L49-L78) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L45-L48)

```diff
- 
-     function cm(mm, Hm) {
-       const Um = mm.getUint8(Hm.value);
-       return Hm.value += Pm, Um
+     Xm.HEADER_LEN = 64, Xm.COMPRESSED_2D = 0, Xm.COMPRESSED_3D = 1, Xm.TEX_2D = 2, Xm.TEX_3D = 3;
+     class Om {
+       constructor(mm) {
+         this._pendingActions = new Array, this._workerInfos = mm.map((mm => ({
+           workerPromise: Promise.resolve(mm),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const mm of this._workerInfos) mm.workerPromise.then((mm => {
+           mm.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(mm) {
+         this._executeOnIdleWorker(mm) || this._pendingActions.push(mm)
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L50-L53` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L80-L106) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L50-L53)

```diff
- 
-     function Xm(mm, Hm) {
-       const Um = mm.getUint16(Hm.value, !0);
-       return Hm.value += Lm, Um
+     class nm extends Om {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.DefaultOptions;
+         super([]), this._maxWorkers = mm, this._createWorkerAsync = xm, this._options = Qm
+       }
+       push(mm) {
+         if (!this._executeOnIdleWorker(mm))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const xm = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(xm), this._execute(xm, mm)
+           } else this._pendingActions.push(mm)
+       }
+       _execute(mm, xm) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L57-L58` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L114-L115) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L57-L58)

```diff
-       const Um = mm[Hm.value];
-       return Hm.value += Pm, Um
+       const Qm = xm?.jsDecoderModule || KTX2DECODER;
+       mm && (mm.wasmBaseUrl && (Qm.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Qm.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Qm.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L61` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L118) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L61)

```diff
-     function jm(mm, Hm) {
+     function em(mm) {
```

#### 8. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L63-L104` → after: `L120-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L120-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L120-L151) · [Before (L63-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L63-L104)

```diff
-       return Um = "getBigInt64" in DataView.prototype ? Number(mm.getBigInt64(Hm.value, !0)) : mm.getUint32(Hm.value + 4, !0) + Number(mm.getUint32(Hm.value, !0) << 32), Hm.value += Fm, Um
-     }
- 
-     function Zm(mm, Hm) {
-       const Um = mm.getFloat32(Hm.value, !0);
-       return Hm.value += Bm, Um
-     }
- 
-     function Cm(mm, Hm) {
-       return (0, Am.d)(Xm(mm, Hm))
-     }
- 
-     function nm(mm, Hm) {
-       return (0, Am.g)((0, xm.c)(Zm(mm, Hm), -Am.f, Am.f))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Qm => {
+         if (Qm.data) switch (Qm.data.action) {
+           case "init": {
+             const am = Qm.data.urls;
+             am && (am.jsDecoderModule && "undefined" === typeof mm && (importScripts(am.jsDecoderModule), mm = KTX2DECODER), ym(am)), Qm.data.wasmBinaries && ym(void 0, {
+               ...Qm.data.wasmBinaries,
+               jsDecoderModule: mm
+             }), xm = new mm.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             mm.KTX2Decoder.DefaultDecoderOptions = Qm.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L106-L170` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L153-L154) · [Before (L106-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L106-L170)

```diff
-             }
-             return Hm.value += 1, xm
-           }(mm, Hm, dm);
-         case "chromaticities":
-           return function(mm, Hm) {
-             return {
-               redX: Zm(mm, Hm),
-               redY: Zm(mm, Hm),
-               greenX: Zm(mm, Hm),
-               greenY: Zm(mm, Hm),
-               blueX: Zm(mm, Hm),
-               blueY: Zm(mm, Hm),
-               whiteX: Zm(mm, Hm),
-               whiteY: Zm(mm, Hm)
-             }
-           }(mm, Hm);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L181` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L157) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L181)

```diff
-       mm[mm.NO_COMPRESSION = 0] = "NO_COMPRESSION", mm[mm.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", mm[mm.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", mm[mm.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", mm[mm.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", mm[mm.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
```

#### 11. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L184` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L160-L163) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L184)

```diff
-       mm[mm.INCREASING_Y = 0] = "INCREASING_Y", mm[mm.DECREASING_Y = 1] = "DECREASING_Y"
+       mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(Ym || (Ym = {})),
+     function(mm) {
+       mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L186-L224` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L165-L167) · [Before (L186-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L186-L224)

```diff
-     const um = 20000630;
- 
-     function Tm(mm, Hm) {
-       if (mm.getUint32(0, !0) != um) throw new Error("Incorrect OpenEXR format");
-       const Um = mm.getUint8(4),
-         xm = mm.getUint8(5),
-         Am = {
-           singleTile: !!(2 & xm),
-           longName: !!(4 & xm),
-           deepFormat: !!(8 & xm),
-           multiPart: !!(16 & xm)
-         };
-       Hm.value = 8;
-       const Dm = {};
-       let Bm = !0;
-       for (; Bm;) {
- ... (23 more removed lines; see GitHub link above)
+     class Fm {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 13. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L226-L231` → after: `L169-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L169-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L169-L204) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L226-L231)

```diff
-     }
- 
-     function gm(mm, Hm, Um, dm) {
-       return {
-         c: mm = mm << 8 | tm(Um, dm),
-         lc: Hm += 8
+       static _Initialize(mm) {
+         if (Fm._WorkerPoolPromise || Fm._DecoderModulePromise) return;
+         const xm = {
+           wasmBaseUrl: Km.f.ScriptBaseUrl,
+           jsDecoderModule: Km.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: Km.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: Km.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         mm && "function" === typeof Worker && "undefined" !== typeof URL ? Fm._WorkerPoolPromise = new Promise((Qm => {
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L233-L239` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L206-L214) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L233-L239)

```diff
-     }
- 
-     function ym(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
-       if (mm == Hm) {
-         if (dm < 8) {
-           const mm = gm(Um, dm, xm, Am);
-           Um = mm.c, dm = mm.lc
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm.DefaultNumWorkers;
+         this._engine = mm;
+         const Qm = "object" === typeof xm && xm.workerPool || Fm.WorkerPool;
+         if (Qm) Fm._WorkerPoolPromise = Promise.resolve(Qm);
+         else {
+           "object" === typeof xm ? Fm._KTX2DecoderModule = xm?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Fm._KTX2DecoderModule = KTX2DECODER);
+           const mm = "number" === typeof xm ? xm : xm.numWorkers ?? Fm.DefaultNumWorkers;
+           Fm._Initialize(mm)
```

#### 15. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L253-L283` → after: `L217-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L217-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L217-L255) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L253-L283)

```diff
-     }
-     const Em = new Array(59);
- 
-     function Vm(mm, Hm, Um, dm, xm, Am) {
-       const Dm = Hm;
-       let Bm = 0,
-         Pm = 0;
-       for (; dm <= xm; dm++) {
-         if (Dm.value - Hm.value > Um) return;
-         let Lm = rm(6, Bm, Pm, mm, Dm);
-         const Fm = Lm.l;
-         if (Bm = Lm.c, Pm = Lm.lc, Am[dm] = Fm, Fm == Nm) {
-           if (Dm.value - Hm.value > Um) throw new Error("Error in HufUnpackEncTable");
-           Lm = rm(8, Bm, Pm, mm, Dm);
-           let Fm = Lm.l + sm;
-           if (Bm = Lm.c, Pm = Lm.lc, dm + Fm > xm + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(mm, xm, Qm) {
+         const am = await this._decodeAsync(mm, Qm);
+         this._createTexture(am, xm, Qm)
+       }
+       async _decodeAsync(mm, xm) {
+         const Qm = this._engine.getCaps(),
+           am = {
+             astc: !!Qm.astc,
+             bptc: !!Qm.bptc,
+             s3tc: !!Qm.s3tc,
+             pvrtc: !!Qm.pvrtc,
+             etc2: !!Qm.etc2,
+             etc1: !!Qm.etc1
+           };
+         if (Fm._WorkerPoolPromise) {
+           const Qm = await Fm._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L285-L287` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L257-L267) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L285-L287)

```diff
-         for (let Um = 0; Um < km; ++Um) {
-           const Hm = mm[Um];
-           Hm > 0 && (mm[Um] = Hm | Em[Hm]++ << 6)
+         if (Fm._DecoderModulePromise) {
+           const am = await Fm._DecoderModulePromise;
+           return Fm.DefaultDecoderOptions.isDirty && (Fm._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Fm.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Xm, Om) => {
+             am.decode(mm, Qm, xm).then((mm => {
+               Xm(mm)
+             })).catch((mm => {
+               Om({
+                 message: mm
+               })
+             }))
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L289-L334` → after: `L269-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L269-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L269-L286) · [Before (L289-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L289-L334)

```diff
-       }(Am)
-     }
- 
-     function Wm(mm) {
-       return 63 & mm
-     }
- 
-     function Om(mm) {
-       return mm >> 6
-     }
- 
-     function fm(mm, Hm, Um, dm, xm, Am) {
-       const Dm = Um.value,
-         Bm = qm(Hm, Um),
-         Pm = qm(Hm, Um);
-       Um.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(mm, xm, Qm) {
+         if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, xm), Qm && (Qm.transcodedFormat = mm.transcodedFormat, Qm.isInGammaSpace = mm.isInGammaSpace, Qm.hasAlpha = mm.hasAlpha, Qm.transcoderName = mm.transcoderName);
+         let am = !0;
+         switch (mm.transcodedFormat) {
+           case 32856:
+             xm.type = 0, xm.format = 5;
+             break;
+           case 33321:
+             xm.type = 0, xm.format = 6;
+             break;
+           case 33323:
+             xm.type = 0, xm.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L336-L365` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L288-L292) · [Before (L336-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L336-L365)

```diff
-       }(Fm, Bm, Pm, hm),
-       function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
-         let Lm = 0,
-           Fm = 0;
-         const hm = Dm,
-           bm = Math.trunc(dm.value + (xm + 7) / 8);
-         for (; dm.value < bm;) {
-           let xm = gm(Lm, Fm, Um, dm);
-           for (Lm = xm.c, Fm = xm.lc; Fm >= am;) {
-             const Dm = Hm[Lm >> Fm - am & lm];
-             if (Dm.len) {
-               Fm -= Dm.len;
-               const mm = ym(Dm.lit, Am, Lm, Fm, Um, dm, Bm, Pm, hm);
-               mm && (Lm = mm.c, Fm = mm.lc)
-             } else {
-               if (!Dm.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (xm._gammaSpace = mm.isInGammaSpace, xm.generateMipMaps = mm.mipmaps.length > 1, xm.width = mm.mipmaps[0].width, xm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
+         for (let Xm = 0; Xm < mm.mipmaps.length; ++Xm) {
+           const Qm = mm.mipmaps[Xm];
+           if (!Qm || !Qm.data) throw new Error("KTX2 container - could not transcode one of the image");
+           am ? (xm.width = Qm.width, xm.height = Qm.height, this._engine._uploadDataToTextureDirectly(xm, Qm.data, 0, Xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(xm, mm.transcodedFormat, Qm.width, Qm.height, Qm.data, 0, Xm)
```

#### 19. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L367-L375` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L294-L299) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L367-L375)

```diff
-         const km = 8 - xm & 7;
-         for (Lm >>= km, Fm -= km; Fm > 0;) {
-           const mm = Hm[Lm << am - Fm & lm];
-           if (!mm.len) throw new Error("HufDecode issues");
-           {
-             Fm -= mm.len;
-             const Hm = ym(mm.lit, Am, Lm, Fm, Um, dm, Bm, Pm, hm);
-             Hm && (Lm = Hm.c, Fm = Hm.lc)
-           }
+         xm._extension = ".ktx2", xm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(mm) {
+         if (mm.byteLength >= 12) {
+           const xm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
+           if (171 === xm[0] && 75 === xm[1] && 84 === xm[2] && 88 === xm[3] && 32 === xm[4] && 50 === xm[5] && 48 === xm[6] && 187 === xm[7] && 13 === xm[8] && 10 === xm[9] && 26 === xm[10] && 10 === xm[11]) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L377-L383` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L301-L302) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L377-L383)

```diff
-       }(Fm, hm, mm, Um, Lm, Pm, Am, xm, {
-         value: 0
-       })
-     }
- 
-     function Gm(mm) {
-       return 65535 & mm
+         return !1
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L387-L397` → after: `L306-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L306-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L306-L348) · [Before (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L387-L397)

```diff
-       const Hm = Gm(mm);
-       return Hm > 32767 ? Hm - 65536 : Hm
-     }
- 
-     function Ym(mm, Hm) {
-       const Um = wm(mm),
-         dm = wm(Hm),
-         xm = Um + (1 & dm) + (dm >> 1);
-       return {
-         a: xm,
-         b: xm - dm
+       switch (mm) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L399-L407` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L350-L365) · [Before (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L399-L407)

```diff
-     }
- 
-     function im(mm, Hm) {
-       const Um = Gm(mm),
-         dm = Gm(Hm),
-         xm = Um - (dm >> 1) & Sm;
-       return {
-         a: dm + xm - em & Sm,
-         b: xm
+       return null
+     }
+     Fm.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Fm.DefaultNumWorkers = Fm.GetDefaultNumWorkers(), Fm.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 23. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L409-L454` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L367-L368) · [Before (L409-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L409-L454)

```diff
-     }
- 
-     function mH(mm, Hm, Um, dm, xm, Am, Dm) {
-       const Bm = Dm < 16384,
-         Pm = Um > xm ? xm : Um;
-       let Lm, Fm, hm = 1;
-       for (; hm <= Pm;) hm <<= 1;
-       for (hm >>= 1, Lm = hm, hm >>= 1; hm >= 1;) {
-         Fm = 0;
-         const Dm = Fm + Am * (xm - Lm),
-           Pm = Am * hm,
-           bm = Am * Lm,
-           am = dm * hm,
-           km = dm * Lm;
-         let Rm, lm, Im, Nm;
-         for (; Fm <= Dm; Fm += bm) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 24. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L456-L654` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L370-L371) · [Before (L456-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L456-L654)

```diff
-       return Fm
-     }
- 
-     function HH(mm) {
-       return new DataView(mm.array.buffer, mm.offset.value, mm.size)
-     }
- 
-     function UH(mm) {
-       const Hm = mm.viewer.buffer.slice(mm.offset.value, mm.offset.value + mm.size),
-         Um = new Uint8Array(function(mm) {
-           let Hm = mm.byteLength;
-           const Um = [];
-           let dm = 0;
-           const xm = new DataView(mm);
-           for (; Hm > 0;) {
-             const mm = xm.getInt8(dm++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 25. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L656-L670` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L373-L374) · [Before (L656-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L656-L670)

```diff
-       if (1 === xm.type) switch (dm) {
-         case DH.Float:
-           xm.getter = Cm, xm.inputSize = Lm;
-           break;
-         case DH.HalfFloat:
-           xm.getter = Xm, xm.inputSize = Lm
-       } else {
-         if (2 !== xm.type) throw new Error("Unsupported pixelType " + xm.type + " for " + mm.compression);
-         switch (dm) {
-           case DH.Float:
-             xm.getter = Zm, xm.inputSize = Bm;
-             break;
-           case DH.HalfFloat:
-             xm.getter = nm, xm.inputSize = Bm
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(mm) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== mm && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = mm, this._isDirty = !0)
```

#### 26. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L672-L714` → after: `L376-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L376-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L376-L416) · [Before (L672-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L672-L714)

```diff
-       xm.blockCount = xm.height / xm.scanlineBlockSize;
-       for (let Bm = 0; Bm < xm.blockCount; Bm++) jm(Hm, Um);
-       const Pm = xm.width * xm.height * xm.outputChannels;
-       switch (dm) {
-         case DH.Float:
-           xm.byteArray = new Float32Array(Pm), xm.textureType = 1, Dm && xm.byteArray.fill(1, 0, Pm);
-           break;
-         case DH.HalfFloat:
-           xm.byteArray = new Uint16Array(Pm), xm.textureType = 2, Dm && xm.byteArray.fill(15360, 0, Pm);
-           break;
-         default:
-           throw new Error("Unsupported type: " + dm)
-       }
-       let Fm = 0;
-       for (const Bm of mm.channels) void 0 !== xm.decodeChannels[Bm.name] && (xm.channelLineOffsets[Bm.name] = Fm * xm.width), Fm += 2 * Bm.pixelType;
-       return xm.bytesPerLine = xm.width * Fm, xm.outLineWidth = xm.width * xm.outputChannels, "INCREASING_Y" === mm.lineOrder ? xm.scanOrder = mm => mm : xm.scanOrder = mm => xm.height - 1 - mm, 4 == xm.outputChannels ? (xm.format = 5, xm.linearSpace = !0) : (xm.format = 6, xm.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(mm) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== mm && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = mm, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(mm) {
+         this._forceRGBA !== mm && (this._forceRGBA = mm, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L717` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L419) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = mm, mm
```

#### 28. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L719-L720` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L421) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L719-L720)

```diff
-     }
-     PH.DefaultOutputType = DH.HalfFloat, PH.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 29. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L725-L726` → after: `L426-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L426-L434) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L725-L726)

```diff
-       loadCubeData(mm, Hm, Um, dm, xm) {
-         throw ".exr not supported in Cube."
+       loadCubeData(mm, xm, Qm, am) {
+         if (Array.isArray(mm)) return;
+         xm._invertVScale = !xm.invertY;
+         const Om = xm.mD(),
+           nm = new Xm(mm, 6),
+           gm = bm(nm.glInternalFormat);
+         null !== gm ? (xm.format = gm, xm._useSRGBBuffer = Om._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = nm.glInternalFormat;
+         const Ym = nm.numberOfMipmapLevels > 1 && xm.generateMipMaps;
+         Om._unpackFlipY(!0), nm.uploadLevels(xm, xm.generateMipMaps), xm.width = nm.pixelWidth, xm.height = nm.pixelHeight, Om._setCubeMapTextureParams(xm, Ym, nm.numberOfMipmapLevels - 1), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L728-L740` → after: `L436-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L436-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L436-L448) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L728-L740)

```diff
-       loadData(mm, Hm, Um) {
-         const xm = new DataView(mm.buffer),
-           Am = {
-             value: 0
-           },
-           Dm = Tm(xm, Am);
-         LH(Dm, xm, Am, PH.DefaultOutputType).then((mm => {
-           FH(mm, Dm, xm, Am);
-           const dm = Dm.dataWindow.xMax - Dm.dataWindow.xMin + 1,
-             Bm = Dm.dataWindow.yMax - Dm.dataWindow.yMin + 1;
-           Um(dm, Bm, Hm.generateMipMaps, !1, (() => {
-             const Um = Hm.JR();
-             Hm.format = Dm.format, Hm.type = mm.textureType, Hm.invertY = !1, Hm._gammaSpace = !Dm.linearSpace, mm.byteArray && Um._uploadDataToTextureDirectly(Hm, mm.byteArray, 0, 0, void 0, !0)
+       loadData(mm, xm, Qm, Om) {
+         if (Xm.IsValid(mm)) {
+           xm._invertVScale = !xm.invertY;
+           const am = new Xm(mm, 1),
+             Om = bm(am.glInternalFormat);
+           null !== Om ? (xm.format = Om, xm._useSRGBBuffer = xm.mD()._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = am.glInternalFormat, Qm(am.pixelWidth, am.pixelHeight, xm.generateMipMaps, !0, (() => {
+             am.uploadLevels(xm, xm.generateMipMaps)
+           }), am.isInvalid)
+         } else if (Fm.IsValid(mm)) {
+           new Fm(xm.mD())._uploadAsync(mm, xm, Om).then((() => {
+             Qm(xm.width, xm.height, xm.generateMipMaps, !0, (() => {}), !1)
+           }), (mm => {
+             am.c.Warn(`Failed to load KTX2 texture data: ${mm.message}`), Qm(0, 0, !1, !1, (() => {}), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L742-L770` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/382.js#L450) · [Before (L742-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/382.js#L742-L770)

```diff
-         })).catch((mm => {
-           dm.c.Error("Failed to load EXR texture: ", mm)
-         }))
-       }
-     }
-     async function bH(mm) {
-       const Hm = new DataView(mm),
-         Um = {
-           value: 0
-         },
-         xm = Tm(Hm, Um);
-       try {
-         const mm = await LH(xm, Hm, Um, DH.Float);
-         return FH(mm, xm, Hm, Um), mm.byteArray ? {
-           width: xm.dataWindow.xMax - xm.dataWindow.xMin + 1,
-           height: xm.dataWindow.yMax - xm.dataWindow.yMin + 1,
- ... (13 more removed lines; see GitHub link above)
+         } else am.c.Error("texture missing KTX identifier"), Qm(0, 0, !1, !1, (() => {}), !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/383.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/383.js#L4-L6)

```diff
-   55940: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
+   55566: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       _TGATextureLoader: () => gm
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/383.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/383.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimation",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
+     var am = Qm(43756);
+ 
+     function Xm(mm) {
+       let xm = 0;
+       return {
+         id_length: mm[xm++],
+         colormap_type: mm[xm++],
+         image_type: mm[xm++],
+         colormap_index: mm[xm++] | mm[xm++] << 8,
+         colormap_length: mm[xm++] | mm[xm++] << 8,
+         colormap_size: mm[xm++],
+         origin: [mm[xm++] | mm[xm++] << 8, mm[xm++] | mm[xm++] << 8],
+         width: mm[xm++] | mm[xm++] << 8,
+         height: mm[xm++] | mm[xm++] << 8,
+         pixel_size: mm[xm++],
+         flags: mm[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L13-L236` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L88-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/383.js#L88-L99) · [Before (L13-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/383.js#L13-L236)

```diff
-       name: xm,
-       shader: Am
-     }
-   },
-   55896: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimationDeclaration",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
- ... (208 more removed lines; see GitHub link above)
+       GetTGAHeader: Xm,
+       UploadContent: Om,
+       _getImageData8bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+         const cm = Qm,
+           Km = xm,
+           ym = mm.width,
+           em = mm.height;
+         let Fm, bm, Vm, Dm = 0;
+         const um = new Uint8Array(ym * em * 4);
+         for (Vm = am; Vm !== Om; Vm += Xm)
+           for (bm = nm; bm !== Ym; bm += gm, Dm++) Fm = cm[Dm], um[4 * (bm + ym * Vm) + 3] = 255, um[4 * (bm + ym * Vm) + 2] = Km[3 * Fm + 0], um[4 * (bm + ym * Vm) + 1] = Km[3 * Fm + 1], um[4 * (bm + ym * Vm) + 0] = Km[3 * Fm + 2];
+         return um
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L238-L243` → after: `L101-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L101-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/383.js#L101-L156) · [Before (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/383.js#L238-L243)

```diff
-       Bm = "defaultVertexDeclaration",
-       Pm = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     dm.e.IncludesShadersStore[Bm] || (dm.e.IncludesShadersStore[Bm] = Pm);
-     const Lm = {
-       name: Bm,
-       shader: Pm
+       _getImageData16bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+         const cm = Qm,
+           Km = mm.width,
+           ym = mm.height;
+         let em, Fm, bm, Vm = 0;
+         const Dm = new Uint8Array(Km * ym * 4);
+         for (bm = am; bm !== Om; bm += Xm)
+           for (Fm = nm; Fm !== Ym; Fm += gm, Vm += 2) {
+             em = cm[Vm + 0] + (cm[Vm + 1] << 8);
+             const mm = 255 * ((31744 & em) >> 10) / 31 | 0,
+               xm = 255 * ((992 & em) >> 5) / 31 | 0,
+               Qm = 255 * (31 & em) / 31 | 0;
+             Dm[4 * (Fm + Km * bm) + 0] = mm, Dm[4 * (Fm + Km * bm) + 1] = xm, Dm[4 * (Fm + Km * bm) + 2] = Qm, Dm[4 * (Fm + Km * bm) + 3] = 32768 & em ? 0 : 255
+           }
+         return Dm
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L245-L388` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/383.js#L158-L171) · [Before (L245-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/383.js#L245-L388)

```diff
-     var Fm = Um(55869),
-       hm = Um(55877),
-       bm = Um(55883);
-     const am = "uvAttributeDeclaration",
-       km = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     dm.e.IncludesShadersStore[am] || (dm.e.IncludesShadersStore[am] = km);
-     const Rm = {
-       name: am,
-       shader: km
-     };
-     var lm = Um(55889),
-       Im = Um(55893),
-       Nm = Um(55896),
-       sm = Um(55904);
-     const pm = "prePassVertexDeclaration",
-       Mm = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     class gm {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(mm, xm, Qm) {
+         const am = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
+           nm = Xm(am);
+         Qm(nm.width, nm.height, xm.generateMipMaps, !1, (() => {
+           Om(xm, am)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/384.js#L4-L135)

```diff
-   55976: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "clipPlaneFragment",
-       Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   55966: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
- ... (116 more removed lines; see GitHub link above)
+   55568: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L137` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/384.js#L6-L7) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/384.js#L137)

```diff
-       defaultPixelShader: () => VH
+       ReadExrDataAsync: () => yx,
+       _ExrTextureLoader: () => Kx
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L139-L339` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/384.js#L9-L771) · [Before (L139-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/384.js#L139-L339)

```diff
-     var dm = Um(44116);
-     const xm = "decalFragmentDeclaration",
-       Am = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-         name: xm,
-         shader: Am
-       },
-       Bm = "defaultFragmentDeclaration",
-       Pm = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     dm.e.IncludesShadersStore[Bm] || (dm.e.IncludesShadersStore[Bm] = Pm);
-     const Lm = {
-       name: Bm,
-       shader: Pm
-     };
-     var Fm = Um(55869),
- ... (185 more removed lines; see GitHub link above)
+     var am = Qm(43756),
+       Xm = Qm(43891),
+       Om = Qm(43987);
+     const nm = 4,
+       gm = 4,
+       Ym = 1,
+       cm = 2,
+       Km = 8,
+       ym = 65536,
+       em = ym >> 3,
+       Fm = 14,
+       bm = 65537,
+       Vm = 1 << Fm,
+       Dm = Vm - 1,
+       um = 59,
+       Pm = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/385.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/385.js#L4)

```diff
-   55889: (mm, Hm, Um) => {
+   55658: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bakedVertexAnimation",
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55609: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+ ... (24 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L8` → after: `L47-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L47-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/385.js#L47-L126) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/385.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
+     const Xm = "bonesVertex",
+       Om = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55662: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneVertex",
+       Om = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+ ... (64 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L11-L17` → after: `L129-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L129-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/385.js#L129-L226) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/385.js#L11-L17)

```diff
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   66961: (mm, Hm, Um) => {
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55615: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "instancesDeclaration",
+       Om = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L19-L27` → after: `L228-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L228-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/385.js#L228-L385) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/385.js#L19-L27)

```diff
-       rgbdDecodePixelShader: () => Pm
-     });
-     var dm = Um(44116),
-       xm = Um(55889);
-     const Am = "rgbdDecodePixelShader",
-       Dm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     dm.e.ShadersStore[Am] || (dm.e.ShadersStore[Am] = Dm);
-     const Bm = [xm.b];
-     for (const Lm of Bm) dm.e.IncludesShadersStore[Lm.name] || (dm.e.IncludesShadersStore[Lm.name] = Lm.shader);
+       defaultVertexShader: () => sx
+     });
+     var am = Qm(43758);
+     const Xm = "decalVertexDeclaration",
+       Om = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+         name: Xm,
+         shader: Om
+       },
+       gm = "defaultVertexDeclaration",
+       Ym = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
+     const cm = {
+       name: gm,
+       shader: Ym
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/386.js#L4-L44) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/386.js#L4)

```diff
-   55889: (mm, Hm, Um) => {
+   55701: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragment",
+       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55686: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L8` → after: `L48-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L48-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/386.js#L48-L74) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/386.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
+     const Xm = "fogFragment",
+       Om = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55694: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "fogFragmentDeclaration",
+       Om = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L11` → after: `L77-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L77-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/386.js#L77-L103) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/386.js#L11)

```diff
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55641: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "logDepthDeclaration",
+       Om = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L109-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/386.js#L109-L135) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/386.js#L17)

```diff
-   66976: (mm, Hm, Um) => {
+   55587: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "meshUboDeclaration",
+       Om = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55580: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L19-L27` → after: `L137-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L137-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/386.js#L137-L336) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/386.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => Pm
-     });
-     var dm = Um(44116),
-       xm = Um(55889);
-     const Am = "rgbdEncodePixelShader",
-       Dm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     dm.e.ShadersStore[Am] || (dm.e.ShadersStore[Am] = Dm);
-     const Bm = [xm.b];
-     for (const Lm of Bm) dm.e.IncludesShadersStore[Lm.name] || (dm.e.IncludesShadersStore[Lm.name] = Lm.shader);
+       defaultPixelShader: () => Wx
+     });
+     var am = Qm(43758);
+     const Xm = "decalFragmentDeclaration",
+       Om = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     const nm = {
+         name: Xm,
+         shader: Om
+       },
+       gm = "defaultFragmentDeclaration",
+       Ym = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
+     const cm = {
+       name: gm,
+       shader: Ym
+ ... (184 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/387.js#L4)

```diff
-   55940: (mm, Hm, Um) => {
+   55600: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/387.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/387.js#L6)

```diff
-       e: () => Dm
+       c: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/387.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/387.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimation",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/387.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/387.js#L17-L19)

```diff
-   55896: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
+   66727: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdDecodePixelShader: () => Ym
```

#### 5. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/387.js#L21-L27) · [Before (L21-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/387.js#L21-L167)

```diff
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimationDeclaration",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   55893: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "bonesDeclaration",
-       Am = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55600);
+     const Om = "rgbdDecodePixelShader",
+       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     am.d.ShadersStore[Om] || (am.d.ShadersStore[Om] = nm);
+     const gm = [Xm.c];
+     for (const cm of gm) am.d.IncludesShadersStore[cm.name] || (am.d.IncludesShadersStore[cm.name] = cm.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/388.js#L4)

```diff
-   55976: (mm, Hm, Um) => {
+   55600: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/388.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/388.js#L6)

```diff
-       e: () => Dm
+       c: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/388.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/388.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "clipPlaneFragment",
-       Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/388.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/388.js#L17-L19)

```diff
-   55966: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
+   66739: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdEncodePixelShader: () => Ym
```

#### 5. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/388.js#L21-L27) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/388.js#L21-L69)

```diff
-     var dm = Um(44116);
-     const xm = "clipPlaneFragmentDeclaration",
-       Am = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   55979: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "fogFragment",
-       Am = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55600);
+     const Om = "rgbdEncodePixelShader",
+       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     am.d.ShadersStore[Om] || (am.d.ShadersStore[Om] = nm);
+     const gm = [Xm.c];
+     for (const cm of gm) am.d.IncludesShadersStore[cm.name] || (am.d.IncludesShadersStore[cm.name] = cm.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L4)

```diff
-   56071: (mm, Hm, Um) => {
+   55658: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L10-L11)

```diff
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L17)

```diff
-   56018: (mm, Hm, Um) => {
+   55609: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L19)

```diff
-       d: () => Dm
+       c: () => nm
```

#### 6. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L21)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 7. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L23-L24)

```diff
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 8. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L30)

```diff
-   56012: (mm, Hm, Um) => {
+   55602: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L32)

```diff
-       b: () => Dm
+       c: () => nm
```

#### 10. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L34)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 11. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L36-L37)

```diff
-       Am = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 12. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L43)

```diff
-   56062: (mm, Hm, Um) => {
+   55653: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L45)

```diff
-       c: () => Dm
+       b: () => nm
```

#### 14. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L47)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 15. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L49-L50)

```diff
-       Am = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 16. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L56)

```diff
-   56073: (mm, Hm, Um) => {
+   55662: (mm, xm, Qm) => {
```

#### 17. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L60)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 18. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L62-L63) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L62-L63)

```diff
-       Am = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 19. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L69)

```diff
-   56035: (mm, Hm, Um) => {
+   55630: (mm, xm, Qm) => {
```

#### 20. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L73)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 21. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L75-L76` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L75-L76) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L75-L76)

```diff
-       Am = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 22. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L82)

```diff
-   56004: (mm, Hm, Um) => {
+   55666: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L84-L98` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L84) · [Before (L84-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L84-L98)

```diff
-       d: () => Dm
-     });
-     var dm = Um(44116);
-     Um(55995), Um(55998);
-     const xm = "defaultUboDeclaration",
-       Am = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56077: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Dm
+       b: () => nm
```

#### 24. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L100` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L86) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L100)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 25. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L102-L103` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L88-L89) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L102-L103)

```diff
-       Am = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 26. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L109` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L95) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L109)

```diff
-   56044: (mm, Hm, Um) => {
+   55633: (mm, xm, Qm) => {
```

#### 27. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L111` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L97) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L111)

```diff
-       b: () => Dm
+       c: () => nm
```

#### 28. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L113` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L99) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L113)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 29. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L115-L116` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L101-L102) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L115-L116)

```diff
-       Am = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 30. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L122` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L108) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L122)

```diff
-   56007: (mm, Hm, Um) => {
+   55615: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L124-L137` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L110) · [Before (L124-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L124-L137)

```diff
-       b: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "helperFunctions",
-       Am = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56022: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm
+       e: () => nm
```

#### 32. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L139` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L112) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L139)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 33. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L141-L142` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L114-L115) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L141-L142)

```diff
-       Am = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 34. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L148` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L121) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L148)

```diff
-   56053: (mm, Hm, Um) => {
+   55645: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L150` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L123) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L150)

```diff
-       b: () => Dm
+       e: () => nm
```

#### 36. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L152` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L125) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L152)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 37. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L154-L181` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L127-L128) · [Before (L154-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L154-L181)

```diff
-       Am = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56049: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "logDepthDeclaration",
-       Am = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
- ... (12 more removed lines; see GitHub link above)
+       Om = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 38. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L187` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L134) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L187)

```diff
-   55998: (mm, Hm, Um) => {
+   55671: (mm, xm, Qm) => {
```

#### 39. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L189-L215` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L136) · [Before (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L189-L215)

```diff
-       c: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "meshUboDeclaration",
-       Am = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   55995: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm
-     });
-     var dm = Um(44116);
- ... (11 more removed lines; see GitHub link above)
+       d: () => nm
```

#### 40. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L217` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L138) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L217)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 41. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L219-L220` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L140-L141) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L219-L220)

```diff
-       Am = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 42. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L226` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L147) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L226)

```diff
-   55988: (mm, Hm, Um) => {
+   55873: (mm, xm, Qm) => {
```

#### 43. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L228-L378` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L149-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/389.js#L149-L167) · [Before (L228-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/389.js#L228-L378)

```diff
-       defaultVertexShaderWGSL: () => XH
-     });
-     var dm = Um(44116),
-       xm = Um(55995),
-       Am = Um(55998),
-       Dm = Um(56004);
-     const Bm = "uvAttributeDeclaration",
-       Pm = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     dm.e.IncludesShadersStoreWGSL[Bm] || (dm.e.IncludesShadersStoreWGSL[Bm] = Pm);
-     const Lm = {
-       name: Bm,
-       shader: Pm
-     };
-     var Fm = Um(56007),
-       hm = Um(56012),
-       bm = Um(56018),
- ... (135 more removed lines; see GitHub link above)
+       colorVertexShader: () => Pm
+     });
+     var am = Qm(43758),
+       Xm = Qm(55602),
+       Om = Qm(55609),
+       nm = Qm(55630),
+       gm = Qm(55633),
+       Ym = Qm(55615),
+       cm = Qm(55645),
+       Km = Qm(55653),
+       ym = Qm(55658),
+       em = Qm(55662),
+       Fm = Qm(55666),
+       bm = Qm(55671);
+     const Vm = "colorVertexShader",
+       Dm = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L4)

```diff
-   56110: (mm, Hm, Um) => {
+   55701: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L6)

```diff
-       c: () => Dm
+       e: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 4. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L10-L11)

```diff
-       Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 5. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L17)

```diff
-   56100: (mm, Hm, Um) => {
+   55686: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L19)

```diff
-       b: () => Dm
+       e: () => nm
```

#### 7. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L21)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 8. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L23-L24)

```diff
-       Am = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+       Om = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 9. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L30-L44` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L30) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L30-L44)

```diff
-   56004: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
-     });
-     var dm = Um(44116);
-     Um(55995), Um(55998);
-     const xm = "defaultUboDeclaration",
-       Am = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56112: (mm, Hm, Um) => {
+   55707: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L48` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L34) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L48)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
```

#### 11. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L50-L103` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L36-L37) · [Before (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L50-L103)

```diff
-       Am = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56108: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "fogFragmentDeclaration",
-       Am = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
- ... (38 more removed lines; see GitHub link above)
+       Om = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 12. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L109` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L43) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L109)

```diff
-   55998: (mm, Hm, Um) => {
+   55694: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L113-L129` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L47-L50) · [Before (L113-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L113-L129)

```diff
-     var dm = Um(44116);
-     const xm = "meshUboDeclaration",
-       Am = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   55995: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "sceneUboDeclaration",
-       Am = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(43758);
+     const Xm = "fogFragmentDeclaration",
+       Om = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
```

#### 14. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L56) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L135)

```diff
-   56093: (mm, Hm, Um) => {
+   55876: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L137` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L58) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L137)

```diff
-       defaultPixelShaderWGSL: () => gH
+       colorPixelShader: () => ym
```

#### 16. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L139-L329` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/390.js#L60-L69) · [Before (L139-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/390.js#L139-L329)

```diff
-     var dm = Um(44116),
-       xm = Um(55995),
-       Am = Um(55998),
-       Dm = Um(56004);
-     const Bm = "objectIdFunctions",
-       Pm = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     dm.e.IncludesShadersStoreWGSL[Bm] || (dm.e.IncludesShadersStoreWGSL[Bm] = Pm);
-     const Lm = {
-         name: Bm,
-         shader: Pm
-       },
-       Fm = "prePassDeclaration",
-       hm = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     dm.e.IncludesShadersStoreWGSL[Fm] || (dm.e.IncludesShadersStoreWGSL[Fm] = hm);
-     const bm = {
-         name: Fm,
- ... (175 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55686),
+       Om = Qm(55694),
+       nm = Qm(55701),
+       gm = Qm(55707);
+     const Ym = "colorPixelShader",
+       cm = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     am.d.ShadersStore[Ym] || (am.d.ShadersStore[Ym] = cm);
+     const Km = [Xm.e, Om.c, nm.e, gm.b];
+     for (const em of Km) am.d.IncludesShadersStore[em.name] || (am.d.IncludesShadersStore[em.name] = em.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/391.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/391.js#L4)

```diff
-   56007: (mm, Hm, Um) => {
+   55809: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bakedVertexAnimation",
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55765: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8` → after: `L60-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L60-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/391.js#L60-L126) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/391.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
+     const Xm = "clipPlaneVertex",
+       Om = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55775: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneVertexDeclaration",
+       Om = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L11` → after: `L129-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L129-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/391.js#L129-L142) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/391.js#L11)

```diff
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55768: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "instancesDeclaration",
+       Om = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L148-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L148-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/391.js#L148-L226) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/391.js#L17)

```diff
-   66955: (mm, Hm, Um) => {
+   55793: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "instancesVertex",
+       Om = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55785: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L19-L27` → after: `L228-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L228-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/391.js#L228-L378) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/391.js#L19-L27)

```diff
-       rgbdDecodePixelShaderWGSL: () => Pm
-     });
-     var dm = Um(44116),
-       xm = Um(56007);
-     const Am = "rgbdDecodePixelShader",
-       Dm = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     dm.e.ShadersStoreWGSL[Am] || (dm.e.ShadersStoreWGSL[Am] = Dm);
-     const Bm = [xm.b];
-     for (const Lm of Bm) dm.e.IncludesShadersStoreWGSL[Lm.name] || (dm.e.IncludesShadersStoreWGSL[Lm.name] = Lm.shader);
+       defaultVertexShaderWGSL: () => Tx
+     });
+     var am = Qm(43758),
+       Xm = Qm(55723),
+       Om = Qm(55732),
+       nm = Qm(55740);
+     const gm = "uvAttributeDeclaration",
+       Ym = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     am.d.IncludesShadersStoreWGSL[gm] || (am.d.IncludesShadersStoreWGSL[gm] = Ym);
+     const cm = {
+       name: gm,
+       shader: Ym
+     };
+     var Km = Qm(55748),
+       ym = Qm(55756),
+       em = Qm(55765),
+ ... (135 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L4)

```diff
-   56007: (mm, Hm, Um) => {
+   55843: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L6)

```diff
-       b: () => Dm
+       d: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L8-L74) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L8)

```diff
-     var dm = Um(44116);
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragment",
+       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55831: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragmentDeclaration",
+       Om = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L11` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L77-L90) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L11)

```diff
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55785: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "logDepthDeclaration",
+       Om = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
```

#### 5. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L17` → after: `L96-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L96-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L96-L135) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L17)

```diff
-   66983: (mm, Hm, Um) => {
+   55772: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "mainUVVaryingDeclaration",
+       Om = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55732: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L19-L27` → after: `L137-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L137-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/392.js#L137-L329) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/392.js#L19-L27)

```diff
-       rgbdEncodePixelShaderWGSL: () => Pm
-     });
-     var dm = Um(44116),
-       xm = Um(56007);
-     const Am = "rgbdEncodePixelShader",
-       Dm = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     dm.e.ShadersStoreWGSL[Am] || (dm.e.ShadersStoreWGSL[Am] = Dm);
-     const Bm = [xm.b];
-     for (const Lm of Bm) dm.e.IncludesShadersStoreWGSL[Lm.name] || (dm.e.IncludesShadersStoreWGSL[Lm.name] = Lm.shader);
+       defaultPixelShaderWGSL: () => lx
+     });
+     var am = Qm(43758),
+       Xm = Qm(55723),
+       Om = Qm(55732),
+       nm = Qm(55740);
+     const gm = "objectIdFunctions",
+       Ym = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     am.d.IncludesShadersStoreWGSL[gm] || (am.d.IncludesShadersStoreWGSL[gm] = Ym);
+     const cm = {
+         name: gm,
+         shader: Ym
+       },
+       Km = "prePassDeclaration",
+       ym = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     am.d.IncludesShadersStoreWGSL[Km] || (am.d.IncludesShadersStoreWGSL[Km] = ym);
+ ... (177 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/393.js#L4)

```diff
-   56071: (mm, Hm, Um) => {
+   55748: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/393.js#L6)

```diff
-       d: () => Dm
+       e: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/393.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/393.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimation",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/393.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/393.js#L17-L19)

```diff
-   56018: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
+   66718: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdDecodePixelShaderWGSL: () => Ym
```

#### 5. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/393.js#L21-L27) · [Before (L21-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/393.js#L21-L167)

```diff
-     var dm = Um(44116);
-     const xm = "bakedVertexAnimationDeclaration",
-       Am = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56012: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "bonesDeclaration",
-       Am = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55748);
+     const Om = "rgbdDecodePixelShader",
+       nm = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     am.d.ShadersStoreWGSL[Om] || (am.d.ShadersStoreWGSL[Om] = nm);
+     const gm = [Xm.e];
+     for (const cm of gm) am.d.IncludesShadersStoreWGSL[cm.name] || (am.d.IncludesShadersStoreWGSL[cm.name] = cm.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   56110: (mm, Hm, Um) => {
+   55748: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/394.js#L6)

```diff
-       c: () => Dm
+       e: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "clipPlaneFragment",
-       Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "helperFunctions",
+       Om = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
```

#### 4. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/394.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/394.js#L17-L19)

```diff
-   56100: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
+   66748: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rgbdEncodePixelShaderWGSL: () => Ym
```

#### 5. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/394.js#L21-L27) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/394.js#L21-L69)

```diff
-     var dm = Um(44116);
-     const xm = "clipPlaneFragmentDeclaration",
-       Am = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
-     }
-   },
-   56112: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm
-     });
-     var dm = Um(44116);
-     const xm = "fogFragment",
-       Am = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var am = Qm(43758),
+       Xm = Qm(55748);
+     const Om = "rgbdEncodePixelShader",
+       nm = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     am.d.ShadersStoreWGSL[Om] || (am.d.ShadersStoreWGSL[Om] = nm);
+     const gm = [Xm.e];
+     for (const cm of gm) am.d.IncludesShadersStoreWGSL[cm.name] || (am.d.IncludesShadersStoreWGSL[cm.name] = cm.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/395.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/395.js#L4-L6)

```diff
-   56114: (mm, Hm, Um) => {
-     function dm(mm) {
-       return Math.floor(mm / 8)
+   55809: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bakedVertexAnimation",
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/395.js#L16-L27) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/395.js#L8-L10)

```diff
- 
-     function xm(mm) {
-       return 1 << mm % 8
+   },
+   55765: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bakedVertexAnimationDeclaration",
+       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
```

#### 3. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/395.js#L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/395.js#L13)

```diff
-       OptimizeIndices: () => Dm
+       e: () => nm
```

#### 4. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/395.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/395.js#L15-L30)

```diff
-     class Am {
-       constructor(mm) {
-         this.size = mm, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(mm) {
-         if (mm >= this.size) throw new RangeError("Bit index out of range");
-         const Hm = dm(mm),
-           Um = xm(mm);
-         return 0 !== (this._byteArray[Hm] & Um)
-       }
-       set(mm, Hm) {
-         if (mm >= this.size) throw new RangeError("Bit index out of range");
-         const Um = dm(mm),
-           Am = xm(mm);
-         Hm ? this._byteArray[Um] |= Am : this._byteArray[Um] &= ~Am
-       }
+     var am = Qm(43758);
+     const Xm = "bonesDeclaration",
+       Om = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
```

#### 5. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L32-L63` → after: `L42-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L42-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/395.js#L42-L170) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/395.js#L32-L63)

```diff
- 
-     function Dm(mm) {
-       const Hm = [],
-         Um = mm.length / 3;
-       for (let Am = 0; Am < Um; Am++) Hm.push([mm[3 * Am], mm[3 * Am + 1], mm[3 * Am + 2]]);
-       const dm = new Map;
-       for (let Am = 0; Am < Hm.length; Am++) {
-         const mm = Hm[Am];
-         for (const Hm of mm) {
-           let mm = dm.get(Hm);
-           mm || dm.set(Hm, mm = []), mm.push(Am)
-         }
-       }
-       const xm = new Am(Um),
-         Dm = [],
-         Bm = mm => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   55801: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "bonesVertex",
+       Om = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55812: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (113 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/396.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/396.js#L4-L6)

```diff
-   66768: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       WorldCodeAiOutOfUsage: () => cm
+   55843: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L74` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/396.js#L8-L74)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1946),
-       Pm = Um(2923),
-       Lm = Um(1585),
-       Fm = Um(1373),
-       hm = Um(1844),
-       bm = Um(55678),
-       am = Um(55676),
-       km = Um(1988),
-       Rm = Um(1385),
-       lm = Um(5352);
-     const Im = new class {
-       constructor() {
- ... (51 more removed lines; see GitHub link above)
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragment",
+       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L76-L330` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/396.js#L13-L14) · [Before (L76-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/396.js#L76-L330)

```diff
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
-     };
- 
-     function Qm(mm) {
-       let {
-         title: Hm,
-         typedGems: Um,
-         usagePointsPerGem: xm,
-         topUp: Pm,
-         extraButtons: Lm,
-         onToppedUp: Fm,
-         onNotEnoughGems: hm
-       } = mm;
-       const {
- ... (239 more removed lines; see GitHub link above)
+       name: Xm,
+       shader: Om
```

#### 4. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L333` → after: `L17-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L17-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/396.js#L17-L74) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/396.js#L333)

```diff
-   66774: () => {}
+   55831: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "clipPlaneFragmentDeclaration",
+       Om = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
+   },
+   55850: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/397.js#L4-L7) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/397.js#L4-L16)

```diff
-   66778: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       WorldCodeAiNotEnoughGems: () => bm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1471),
-       Dm = Um(5352),
-       Bm = Um(1946),
-       Pm = Um(1820),
-       Lm = Um(4911),
-       Fm = (Um(66774), Um(1361));
-     const hm = "\0";
+   55855: (mm, xm, Qm) => {
+     function am(mm) {
+       return Math.floor(mm / 8)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L19-L64` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/397.js#L10) · [Before (L19-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/397.js#L19-L64)

```diff
-       let {
-         gems: Hm,
-         onCancel: Um,
-         onGetGems: dm
-       } = mm;
-       const {
-         t: bm
-       } = (0, Am.I)(), am = (0, Dm.usePremiumCurrencyBalance)(), km = bm("superBotXdTopUp:notEnoughCost", {
-         cost: `${hm}cost${hm}`,
-         balance: `${hm}balance${hm}`
-       });
-       return (0, Fm.jsx)(Pm.m, {
-         className: "WorldCodeAiNotEnoughGems",
-         title: "homePage:premiumCurrencyNotEnough",
-         subtitle: (0, Fm.jsx)(Fm.Fragment, {
-           children: km.split(hm).map(((mm, Um) => Um % 2 === 0 ? mm : (0, Fm.jsx)(Lm.d, {
- ... (30 more removed lines; see GitHub link above)
+       return 1 << mm % 8
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L66-L67` → after: `L12-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L12-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/397.js#L12-L65) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/397.js#L66-L67)

```diff
-   },
-   66774: () => {}
+     Qm.d(xm, {
+       OptimizeIndices: () => nm
+     });
+     class Om {
+       constructor(mm) {
+         this.size = mm, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(mm) {
+         if (mm >= this.size) throw new RangeError("Bit index out of range");
+         const xm = am(mm),
+           Qm = Xm(mm);
+         return 0 !== (this._byteArray[xm] & Qm)
+       }
+       set(mm, xm) {
+         if (mm >= this.size) throw new RangeError("Bit index out of range");
+         const Qm = am(mm),
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/398.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/398.js#L4)

```diff
-   66967: (mm, Hm, Um) => {
+   66526: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/398.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/398.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => Dm
+       WorldCodeAiOutOfUsage: () => Sm
```

#### 3. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/398.js#L8-L74) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/398.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "postprocessVertexShader",
-       Am = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(1934),
+       Ym = Qm(2895),
+       cm = Qm(1577),
+       Km = Qm(1391),
+       ym = Qm(1835),
+       em = Qm(55395),
+       Fm = Qm(55391),
+       bm = Qm(1994),
+       Vm = Qm(1397),
+       Dm = Qm(5522);
+     const um = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L76-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/398.js#L76-L186) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/398.js#L13-L14)

```diff
-       name: xm,
-       shader: Am
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function km(mm) {
+       let {
+         title: xm,
+         typedGems: Qm,
+         usagePointsPerGem: Xm,
+         topUp: Ym,
+         extraButtons: cm,
+         onToppedUp: Km,
+         onNotEnoughGems: ym
+       } = mm;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L188-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/398.js#L188-L333) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/398.js#L16)

```diff
-   }
+     var om = Qm(55448);
+     Qm(66534);
+ 
+     function Sm(mm) {
+       var xm, Qm;
+       let {
+         kind: Xm,
+         typedGems: Fm,
+         onGetHyperRank: bm,
+         onNotEnoughGems: Vm,
+         onUseBotXd: Dm,
+         onAskChatGpt: tm,
+         onAsk: Jm
+       } = mm;
+       const {
+         t: Zm
+ ... (130 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/399.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/399.js#L4)

```diff
-   66970: (mm, Hm, Um) => {
+   66539: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/399.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/399.js#L6)

```diff
-       postprocessVertexShader: () => Dm
+       WorldCodeAiNotEnoughGems: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/399.js#L8-L64) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/399.js#L8-L14)

```diff
-     var dm = Um(44116);
-     const xm = "postprocessVertexShader",
-       Am = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
-     const Dm = {
-       name: xm,
-       shader: Am
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1469),
+       nm = Qm(5522),
+       gm = Qm(1934),
+       Ym = Qm(1807),
+       cm = Qm(4998),
+       Km = (Qm(66534), Qm(1375));
+     const ym = "\0";
+ 
+     function em(mm) {
+       let {
+         gems: xm,
+         onCancel: Qm,
+         onGetGems: am
+       } = mm;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L16` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/399.js#L66-L67) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/399.js#L16)

```diff
-   }
+   },
+   66534: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/400.js#L4)

```diff
-   66990: (mm, Hm, Um) => {
+   66732: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/400.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/400.js#L6)

```diff
-       lod3DPixelShader: () => Dm
+       postprocessVertexShaderWGSL: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/400.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/400.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lod3DPixelShader",
-       Am = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "postprocessVertexShader",
+       Om = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/401.js#L4)

```diff
-   66996: (mm, Hm, Um) => {
+   66734: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/401.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/401.js#L6)

```diff
-       lodCubePixelShader: () => Dm
+       postprocessVertexShader: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/401.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/401.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lodCubePixelShader",
-       Am = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "postprocessVertexShader",
+       Om = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/402.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/402.js#L4)

```diff
-   67005: (mm, Hm, Um) => {
+   66755: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/402.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/402.js#L6)

```diff
-       lodPixelShader: () => Dm
+       lod3DPixelShader: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/402.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/402.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lodPixelShader",
-       Am = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lod3DPixelShader",
+       Om = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/403.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/403.js#L4)

```diff
-   67007: (mm, Hm, Um) => {
+   66760: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/403.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/403.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => Dm
+       lodCubePixelShader: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/403.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/403.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lod3DPixelShader",
-       Am = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lodCubePixelShader",
+       Om = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/404.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/404.js#L4)

```diff
-   67015: (mm, Hm, Um) => {
+   66769: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/404.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/404.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => Dm
+       lodPixelShader: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/404.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/404.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lodCubePixelShader",
-       Am = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lodPixelShader",
+       Om = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/405.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/405.js#L4)

```diff
-   67023: (mm, Hm, Um) => {
+   66774: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/405.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/405.js#L6)

```diff
-       lodPixelShaderWGSL: () => Dm
+       lod3DPixelShaderWGSL: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/405.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/405.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "lodPixelShader",
-       Am = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lod3DPixelShader",
+       Om = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/406.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/406.js#L4)

```diff
-   67027: (mm, Hm, Um) => {
+   66782: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/406.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/406.js#L6)

```diff
-       passPixelShaderWGSL: () => Dm
+       lodCubePixelShaderWGSL: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/406.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/406.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "passPixelShader",
-       Am = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lodCubePixelShader",
+       Om = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/407.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/407.js#L4)

```diff
-   67033: (mm, Hm, Um) => {
+   66790: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/407.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/407.js#L6)

```diff
-       passPixelShader: () => Dm
+       lodPixelShaderWGSL: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/407.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/407.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "passPixelShader",
-       Am = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "lodPixelShader",
+       Om = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/408.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/408.js#L4)

```diff
-   67042: (mm, Hm, Um) => {
+   66798: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/408.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/408.js#L6)

```diff
-       passCubePixelShaderWGSL: () => Dm
+       passPixelShaderWGSL: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/408.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/408.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "passCubePixelShader",
-       Am = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "passPixelShader",
+       Om = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/409.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/409.js#L4)

```diff
-   67049: (mm, Hm, Um) => {
+   66803: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/409.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/409.js#L6)

```diff
-       passCubePixelShader: () => Dm
+       passPixelShader: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/409.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/409.js#L8-L11)

```diff
-     var dm = Um(44116);
-     const xm = "passCubePixelShader",
-       Am = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
+     var am = Qm(43758);
+     const Xm = "passPixelShader",
+       Om = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/410.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   67065: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   66805: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       passCubePixelShaderWGSL: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "passCubePixelShader",
+       Om = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/411.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   67073: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   66811: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       passCubePixelShader: () => nm
+     });
+     var am = Qm(43758);
+     const Xm = "passCubePixelShader",
+       Om = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
+     const nm = {
+       name: Xm,
+       shader: Om
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/412.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   67080: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   66825: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   67088: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   66828: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   67096: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   66836: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   67098: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   66838: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   67106: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   66840: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   67112: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   66848: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   67120: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   66851: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   67122: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   66854: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   67130: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   66862: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   67136: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   66870: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   67143: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   66878: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/423.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01)

#### 1. `bundles/bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   67150: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66885: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/424.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44)

#### 1. `bundles/bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   67154: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   66890: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/425.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c)

#### 1. `bundles/bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   67156: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   66894: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/426.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b)

#### 1. `bundles/bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   67159: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   66903: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/427.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb)

#### 1. `bundles/bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   67166: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   66909: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/428.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e)

#### 1. `bundles/bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   67174: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   66915: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/429.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab)

#### 1. `bundles/bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   67181: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66917: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/430.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1)

#### 1. `bundles/bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   67187: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66926: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/431.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2)

#### 1. `bundles/bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   67191: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   66928: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/432.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28)

#### 1. `bundles/bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   67197: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   66934: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/433.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5)

#### 1. `bundles/bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   67199: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   66936: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/434.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09)

#### 1. `bundles/bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   67205: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   66942: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/435.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad)

#### 1. `bundles/bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   67211: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   66950: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/436.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a)

#### 1. `bundles/bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   67216: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   66954: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/437.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f)

#### 1. `bundles/bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   67222: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   66958: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/438.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67)

#### 1. `bundles/bloxd.io/chunks/js/438.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f1cecb561253ad03bd37b966efb244c8bfd5eae29907489aac7580918ffc8f67) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/438.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/438.js#L4-L5)

```diff
-   67225: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   66960: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/439.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd)

#### 1. `bundles/bloxd.io/chunks/js/439.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0029d62a652f34c9ac3b8ebae8f439bd0485ea1cffafa765cf91842367a139fd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/439.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/439.js#L4-L5)

```diff
-   67232: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   66967: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/440.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15)

#### 1. `bundles/bloxd.io/chunks/js/440.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2bf053dbad8dd2d457004f220a112f2ede5c9048c68988fab3c6483cfadfea15) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/440.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/440.js#L4-L5)

```diff
-   67239: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   66973: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/441.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e)

#### 1. `bundles/bloxd.io/chunks/js/441.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1fe773bef066cc7c4f7b7eeacdfce467a4b296ef79e5effef503a0c02473414e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/441.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/441.js#L4-L5)

```diff
-   67248: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   66981: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/442.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557)

#### 1. `bundles/bloxd.io/chunks/js/442.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3da6449088340ca464cc88a4e6f405f350c119863a7115d188757c67ea6bf557) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/442.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/442.js#L4-L5)

```diff
-   67254: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66985: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/443.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4)

#### 1. `bundles/bloxd.io/chunks/js/443.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e1739a37de37d4a42b68f23eb66210d1d39869efcae3ecb57183b737df702bf4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/443.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/443.js#L4-L5)

```diff
-   67256: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66989: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/444.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc)

#### 1. `bundles/bloxd.io/chunks/js/444.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7e0b0d482cad93d6a47cd2cd5d8d72261f0fc4469740046a88c9a03c08b822cc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/444.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/444.js#L4-L5)

```diff
-   67264: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   66995: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/445.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257)

#### 1. `bundles/bloxd.io/chunks/js/445.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1d91de159e05364c0ef95d9406852a816183a75b6d843f615c6a3f9cda193257) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/445.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/445.js#L4-L5)

```diff
-   67267: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   67004: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/446.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2)

#### 1. `bundles/bloxd.io/chunks/js/446.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c9dbbb7c54df298395e7edb56a5d77caa846dd2ab927aa7126ff074e1ce61ea2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/446.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/446.js#L4-L5)

```diff
-   67275: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   67010: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/447.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/447.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a)

#### 1. `bundles/bloxd.io/chunks/js/447.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f69378b9d653d127b41ccead5660684d83494eb14dee127fe50bd36ff4d477a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/447.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/447.js#L4-L5)

```diff
-   67283: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   67013: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/448.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/448.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811)

#### 1. `bundles/bloxd.io/chunks/js/448.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c4e4dc1bb20b18691873779e6bb1abe70870186b6a26af70a0727363195ed811) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/448.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/448.js#L4-L5)

```diff
-   67290: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   67019: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/449.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/449.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3)

#### 1. `bundles/bloxd.io/chunks/js/449.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-662155b985ce62545ec2fb3e92130106304b8881418efdd79a22b933f4ee0de3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/449.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/449.js#L4-L5)

```diff
-   67295: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   67027: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/450.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/450.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64)

#### 1. `bundles/bloxd.io/chunks/js/450.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f150ee93acd8f15d7b73e9f081f1c322394ed5222497de5ac801c2cc889c5d64) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/450.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/450.js#L4-L5)

```diff
-   67298: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   67029: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/451.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/451.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636)

#### 1. `bundles/bloxd.io/chunks/js/451.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8b5c5ee862339df70d934e5ad63f170b6005f798983bc10ac6557b88236fb636) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/451.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/451.js#L4-L5)

```diff
-   67304: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   67036: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/452.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/452.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b)

#### 1. `bundles/bloxd.io/chunks/js/452.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-aea185569e2e4eff4c70493e8ade2dd3c50b5af098c61c5923cd0c94d783823b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/452.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/452.js#L4-L5)

```diff
-   67306: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   67043: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/453.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/453.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d)

#### 1. `bundles/bloxd.io/chunks/js/453.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dddf02efb3b09ef704599ecbffdf5359d8ec083749b423207d4f36ed10ea036d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/453.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/453.js#L4-L5)

```diff
-   67312: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   67051: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/454.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/454.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a)

#### 1. `bundles/bloxd.io/chunks/js/454.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-058e84759f142a936336b5624fc73d2d13114cc825fdd782039094836a8dd32a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/454.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/454.js#L4-L5)

```diff
-   67318: mm => {
-     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   67053: mm => {
+     mm.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
```
