# Changed — Bundle Modifications Report (Part 033 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `33 / 92` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L87-L172` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/369.js#L468) · [Before (L87-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/369.js#L87-L172)

```diff
-     const lE = {
-       GetTGAHeader: OE,
-       UploadContent: pE,
-       _getImageData8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         const qE = XE,
-           CE = mE,
-           IE = EE.width,
-           cE = EE.height;
-         let LE, ME, eE, AE = 0;
-         const PE = new Uint8Array(IE * cE * 4);
-         for (eE = uE; eE !== pE; eE += OE)
-           for (ME = lE; ME !== DE; ME += UE, AE++) LE = qE[AE], PE[4 * (ME + IE * eE) + 3] = 255, PE[4 * (ME + IE * eE) + 2] = CE[3 * LE + 0], PE[4 * (ME + IE * eE) + 1] = CE[3 * LE + 1], PE[4 * (ME + IE * eE) + 0] = CE[3 * LE + 2];
-         return PE
-       },
-       _getImageData16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         const qE = XE,
- ... (70 more removed lines; see GitHub link above)
+     ek.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L4)

```diff
-   54479: (EE, mE, XE) => {
+   55008: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L6-L7)

```diff
-       ReadExrDataAsync: () => Im,
-       _ExrTextureLoader: () => Cm
+       _ENVTextureLoader: () => km
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L9-L99` → after: `L8-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L142) · [Before (L9-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L9-L99)

```diff
-     var uE = XE(42898),
-       OE = XE(43048),
-       pE = XE(43145);
-     const lE = 4,
-       UE = 4,
-       DE = 1,
-       qE = 2,
-       CE = 8,
-       IE = 65536,
-       cE = IE >> 3,
-       LE = 14,
-       ME = 65537,
-       eE = 1 << LE,
-       AE = eE - 1,
-       PE = 59,
-       oE = 63,
- ... (75 more removed lines; see GitHub link above)
+     var Qk = Gk(43460),
+       hk = Gk(43497),
+       ck = Gk(43515),
+       xk = Gk(43493),
+       Hk = Gk(43342),
+       Jk = Gk(43529),
+       dk = (Gk(43621), Gk(43536)),
+       Zk = Gk(43642),
+       jk = Gk(43349),
+       Mk = Gk(43369),
+       nk = Gk(43545),
+       ek = Gk(43569),
+       Xk = Gk(43524),
+       Uk = Gk(43418),
+       gk = Gk(55014);
+     let lk = (() => {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L101-L105` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L144-L160) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L101-L105)

```diff
-                 pixelType: uE,
-                 pLinear: pE,
-                 xSampling: lE,
-                 ySampling: UE
-               })
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: Gk,
+                 engine: Mk || Hk?.xGk().rU(),
+                 uniforms: Qk,
+                 samplers: ck,
+                 uniformBuffers: Ik,
+                 defines: ek,
+                 vertexUrl: Uk,
+                 indexParameters: lk,
+                 blockCompilation: !0,
+                 shaderLanguage: Rk,
+                 extraInitializations: void 0
+               }), this.name = mk, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Hk ? (this.HGk = Hk, this._scene = Hk.xGk(), Hk.attachPostProcess(this), this._engine = this._scene.rU(), this._scene.addPostProcess(this), this.uniqueId = th … [truncated]
+               this._webGPUReady = 1 === this._shaderLanguage;
+               const mk = [];
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L107-L119` → after: `L162-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L162-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L162-L260) · [Before (L107-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L107-L119)

```diff
-             return mE.value += 1, OE
-           }(EE, mE, uE);
-         case "chromaticities":
-           return function(EE, mE) {
-             return {
-               redX: iE(EE, mE),
-               redY: iE(EE, mE),
-               greenX: iE(EE, mE),
-               greenY: iE(EE, mE),
-               blueX: iE(EE, mE),
-               blueY: iE(EE, mE),
-               whiteX: iE(EE, mE),
-               whiteY: iE(EE, mE)
+           }
+           _gatherImports() {
+             let kk = arguments.length > 1 ? arguments[1] : void 0;
+             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? kk.push(Promise.all([Gk.e(393).then((() => Gk(66286)))])) : kk.push(Promise.all([Gk.e(394).then((() => Gk(66292)))]))
+           }
+           getClassName() {
+             return "PostProcess"
+           }
+           rU() {
+             return this._engine
+           }
+           getEffect() {
+             return this._effectWrapper.drawWrapper.effect
+           }
+           shareOutputWith(kk) {
+             return this._disposeTextures(), this._shareOutputWithPostProcess = kk, this
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L121-L132` → after: `L262-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L262-L283) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L121-L132)

```diff
-           }(EE, mE);
-         case "compression":
-           return function(EE, mE) {
-             return jE(EE, mE)
-           }(EE, mE);
-         case "box2i":
-           return function(EE, mE) {
-             return {
-               xMin: HE(EE, mE),
-               yMin: HE(EE, mE),
-               xMax: HE(EE, mE),
-               yMax: HE(EE, mE)
+             return kk
+           }
+           activate(kk) {
+             let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               Gk = arguments.length > 2 ? arguments[2] : void 0;
+             const hk = null === kk || void 0 !== kk.cameraRigMode ? kk || this.HGk : null,
+               ck = hk?.xGk() ?? kk,
+               xk = ck.rU(),
+               Hk = xk.getCaps().maxTextureSize,
+               Jk = (mk ? mk.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               dk = (mk ? mk.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let Zk = this._options.width || Jk,
+               jk = this._options.height || dk;
+             const Mk = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let nk = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L134-L165` → after: `L285-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L285-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L285-L553) · [Before (L134-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L134-L165)

```diff
-           }(EE, mE);
-         case "lineOrder":
-           return function(EE, mE) {
-             const XE = jE(EE, mE);
-             return yE[XE]
-           }(EE, mE);
-         case "float":
-           return iE(EE, mE);
-         case "v2f":
-           return function(EE, mE) {
-             return [iE(EE, mE), iE(EE, mE)]
-           }(EE, mE);
-         case "v3f":
-           return function(EE, mE) {
-             return [iE(EE, mE), iE(EE, mE), iE(EE, mE)]
-           }(EE, mE);
- ... (16 more removed lines; see GitHub link above)
+             return nk || (nk = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.dGk(Jk / Zk, dk / jk), this._engine.bindFramebuffer(nk, 0, Jk, dk, this.forceFullscreenViewport)) : (this._scaleRatio.dGk(1, 1), this._engine.bindFramebuffer(nk, 0, void 0, void 0,  … [truncated]
+           }
+           get isSupported() {
+             return this._effectWrapper.drawWrapper.effect.isSupported
+           }
+           get aspectRatio() {
+             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
+           }
+           isReady() {
+             return this._effectWrapper.isReady()
+           }
+           apply() {
+             if (!this._effectWrapper.isReady()) return null;
+             let kk;
+             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.rU().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
+           }
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L167-L171` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L555-L565) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L167-L171)

```diff
-     function fE(EE) {
-       for (let mE = 1; mE < EE.length; mE++) {
-         const XE = EE[mE - 1] + EE[mE] - 128;
-         EE[mE] = XE
-       }
+     function qk() {
+       pk || (pk = !0, Uk.c.prototype.setTextureFromPostProcess = function(kk, mk, Gk) {
+         let Qk = null;
+         mk && (mk._forcedOutputTexture ? Qk = mk._forcedOutputTexture : mk._textures.data[mk._currentRenderTextureInd] && (Qk = mk._textures.data[mk._currentRenderTextureInd])), this._bindTexture(kk, Qk?.texture ?? null, Gk)
+       }, Uk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk, Gk) {
+         this._bindTexture(kk, mk?._outputTexture?.texture ?? null, Gk)
+       }, Mk.c.prototype.setTextureFromPostProcess = function(kk, mk) {
+         this._engine.setTextureFromPostProcess(this._samplers[kk], mk, kk)
+       }, Mk.c.prototype.setTextureFromPostProcessOutput = function(kk, mk) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[kk], mk, kk)
+       }, (0, Xk.g)("BABYLON.PostProcess", lk))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L173-L207` → after: `L567-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L567-L577) · [Before (L173-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L173-L207)

```diff
- 
-     function KE(EE, mE) {
-       let XE = 0,
-         uE = Math.floor((EE.length + 1) / 2),
-         OE = 0;
-       const pE = EE.length - 1;
-       for (; !(OE > pE) && (mE[OE++] = EE[XE++], !(OE > pE));) mE[OE++] = EE[uE++]
-     }! function(EE) {
-       EE[EE.NO_COMPRESSION = 0] = "NO_COMPRESSION", EE[EE.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", EE[EE.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", EE[EE.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", EE[EE.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", EE[EE.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(TE || (TE = {})),
-     function(EE) {
-       EE[EE.INCREASING_Y = 0] = "INCREASING_Y", EE[EE.DECREASING_Y = 1] = "DECREASING_Y"
-     }(yE || (yE = {}));
-     const gE = 20000630;
- 
-     function WE(EE, mE) {
- ... (19 more removed lines; see GitHub link above)
+     var Ck = Gk(43376),
+       Rk = Gk(55e3),
+       Pk = Gk(43666),
+       Lk = Gk(43651),
+       ik = Gk(43678),
+       Ik = Gk(43511),
+       Tk = Gk(43411),
+       vk = Gk(43706);
+     class Sk {
+       get renderList() {
+         return this._renderList
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L209-L213` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L579-L580) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L209-L213)

```diff
-       if (0 != (-5 & OE)) throw new Error("Unsupported file format");
-       return {
-         version: XE,
-         spec: pE,
-         ...lE
+       set renderList(kk) {
+         this._renderList !== kk && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), kk && (this._unObserveRenderList = (0, Ik.h)(kk, this._renderListHasChanged)), this._renderList = kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L215-L224` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L582-L583) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L215-L224)

```diff
-     }
-     const xE = 32768,
-       NE = 65535;
- 
-     function FE(EE, mE, XE, uE, OE) {
-       for (; XE < EE;) mE = mE << 8 | QE(uE, OE), XE += 8;
-       return {
-         l: mE >> (XE -= EE) & (1 << EE) - 1,
-         c: mE,
-         lc: XE
+       get disableImageProcessing() {
+         return this._disableImageProcessing
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L226-L231` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L585-L586) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L226-L231)

```diff
-     }
- 
-     function wE(EE, mE, XE, uE) {
-       return {
-         c: EE = EE << 8 | QE(XE, uE),
-         lc: mE += 8
+       set disableImageProcessing(kk) {
+         kk !== this._disableImageProcessing && (this._disableImageProcessing = kk, this._scene.markAllMaterialsAsDirty(64))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L233-L251` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L588-L589) · [Before (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L233-L251)

```diff
-     }
- 
-     function GE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-       if (EE == mE) {
-         if (uE < 8) {
-           const EE = wE(XE, uE, OE, pE);
-           XE = EE.c, uE = EE.lc
-         }
-         let EE = XE >> (uE -= 8);
-         if (EE = new Uint8Array([EE])[0], UE.value + EE > DE) return null;
-         const mE = lE[UE.value - 1];
-         for (; EE-- > 0;) lE[UE.value++] = mE
-       } else {
-         if (!(UE.value < DE)) return null;
-         lE[UE.value++] = EE
-       }
- ... (3 more removed lines; see GitHub link above)
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L253-L283` → after: `L591-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L591-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L591-L605) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L253-L283)

```diff
-     }
-     const vE = new Array(59);
- 
-     function nE(EE, mE, XE, uE, OE, pE) {
-       const lE = mE;
-       let UE = 0,
-         DE = 0;
-       for (; uE <= OE; uE++) {
-         if (lE.value - mE.value > XE) return;
-         let qE = FE(6, UE, DE, EE, lE);
-         const CE = qE.l;
-         if (UE = qE.c, DE = qE.lc, pE[uE] = CE, CE == oE) {
-           if (lE.value - mE.value > XE) throw new Error("Error in HufUnpackEncTable");
-           qE = FE(8, UE, DE, EE, lE);
-           let CE = qE.l + JE;
-           if (UE = qE.c, DE = qE.lc, uE + CE > OE + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       set disableDepthPrePass(kk) {
+         this._disableDepthPrePass = kk, this._renderingManager.disableDepthPrePass = kk
+       }
+       get name() {
+         return this._name
+       }
+       set name(kk) {
+         if (this._name !== kk) {
+           if (this._name = kk, this._sceneUBOs)
+             for (let kk = 0; kk < this._sceneUBOs.length; ++kk) this._sceneUBOs[kk].name = `Scene ubo #${kk} for ${this.name}`;
+           if (this._scene)
+             for (let kk = 0; kk < this._renderPassIds.length; ++kk) {
+               const mk = this._renderPassIds[kk];
+               this._engine._renderPassNames[mk] = `${this._name}#${kk}`
+             }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L285-L287` → after: `L607-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L607-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L607-L706) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L285-L287)

```diff
-         for (let XE = 0; XE < ME; ++XE) {
-           const mE = EE[XE];
-           mE > 0 && (EE[XE] = mE | vE[mE]++ << 6)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(kk, mk) {
+         let Gk;
+         Gk = Array.isArray(kk) ? kk : [kk];
+         for (let Qk = 0; Qk < Gk.length; ++Qk)
+           for (let kk = 0; kk < this.options.numPasses; ++kk) {
+             let hk = Gk[Qk];
+ ... (84 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L289-L332` → after: `L708-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L708-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L708-L763) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L289-L332)

```diff
-       }(pE)
-     }
- 
-     function VE(EE) {
-       return 63 & EE
-     }
- 
-     function YE(EE) {
-       return EE >> 6
-     }
- 
-     function kE(EE, mE, XE, uE, OE, pE) {
-       const lE = XE.value,
-         UE = hE(mE, XE),
-         DE = hE(mE, XE);
-       XE.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const kk = this._scene.meshes;
+           for (let mk = 0; mk < kk.length; mk++) {
+             const Gk = kk[mk];
+             this.renderListPredicate(Gk) && this.renderList.push(Gk)
+           }
+         }
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(kk, mk) {
+         const Gk = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const kk = this._scene;
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L336-L360` → after: `L784-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L784-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L784-L838) · [Before (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L336-L360)

```diff
-       }(CE, UE, DE, IE),
-       function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
-         let qE = 0,
-           CE = 0;
-         const IE = lE,
-           cE = Math.trunc(uE.value + (OE + 7) / 8);
-         for (; uE.value < cE;) {
-           let OE = wE(qE, CE, XE, uE);
-           for (qE = OE.c, CE = OE.lc; CE >= LE;) {
-             const lE = mE[qE >> CE - LE & AE];
-             if (lE.len) {
-               CE -= lE.len;
-               const EE = GE(lE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
-               EE && (qE = EE.c, CE = EE.lc)
-             } else {
-               if (!lE.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = mk, Gk
+       }
+       _prepareRenderingManager() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Gk = this._scene;
+         let Qk, hk, ck = null;
+         const xk = this.renderList ? this.renderList : Gk.frameGraph ? Gk.meshes : Gk.getActiveMeshes().data,
+           Hk = this.renderList || Gk.frameGraph ? xk.length : Gk.getActiveMeshes().length;
+         if (this.getCustomRenderList && (ck = this.getCustomRenderList(kk, xk, Hk)), ck) Qk = ck.length, hk = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !mk && !this._engine.isWebGPU) return xk;
+           this._defaultRenderListPrepared = !0, ck = xk, Qk = Hk, hk = !this.renderList || this.forceLayerMaskCheck
+         }
+         const Jk = Gk.activeCamera,
+           dk = this.cameraForLOD ?? Jk,
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L367-L374` → after: `L845-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L845-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L845-L848) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L367-L374)

```diff
-         const ME = 8 - OE & 7;
-         for (qE >>= ME, CE -= ME; CE > 0;) {
-           const EE = mE[qE << LE - CE & AE];
-           if (!EE.len) throw new Error("HufDecode issues");
-           {
-             CE -= EE.len;
-             const mE = GE(EE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
-             mE && (qE = mE.c, CE = mE.lc)
+         if (this.enableBoundingBoxRendering && Zk && mk)
+           for (let jk = 0; jk < Zk.renderList.length; jk++) {
+             const kk = Zk.renderList.data[jk];
+             this._activeBoundingBoxes.push(kk)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L377-L379` → after: `L887-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L887-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L887-L896) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L377-L379)

```diff
-       }(CE, IE, EE, XE, qE, DE, pE, OE, {
-         value: 0
-       })
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const Gk of this._sceneUBOs) Gk.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === Sk.REFRESHRATE_RENDER_ONCE && (this.refreshRate = Sk.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L381-L383` → after: `L898-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L898-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L898-L1358) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L381-L383)

```diff
- 
-     function rE(EE) {
-       return 65535 & EE
+     Sk.REFRESHRATE_RENDER_ONCE = 0, Sk.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Sk.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var uk = Gk(43401);
+     class Dk extends Rk.d {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(kk) {
+         this._objectRenderer.renderListPredicate = kk
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(kk) {
+         this._objectRenderer.renderList = kk
+       }
+       get particleSystemList() {
+ ... (445 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L387-L388` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1423-L1430) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L387-L388)

```diff
-       const mE = rE(EE);
-       return mE > 32767 ? mE - 65536 : mE
+       const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+       let Gk = 0;
+       for (let xk = 0; xk < bk.length; xk++)
+         if (mk.getUint8(Gk++) !== bk[xk]) return Ck.c.Error("Not a babylon environment map"), null;
+       let Qk, hk = "";
+       for (; Qk = mk.getUint8(Gk++);) hk += String.fromCharCode(Qk);
+       let ck = JSON.parse(hk);
+       return ck = Bk(ck), ck.binaryDataPosition = Gk, ck.specular && (ck.specular.lodGenerationScale = ck.specular.lodGenerationScale || .8), ck
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L391-L397` → after: `L1433-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1433-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1433-L1438) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L391-L397)

```diff
-     function dE(EE, mE) {
-       const XE = ZE(EE),
-         uE = ZE(mE),
-         OE = XE + (1 & uE) + (uE >> 1);
-       return {
-         a: OE,
-         b: OE - uE
+     function Bk(kk) {
+       if (kk.version > 2) throw new Error(`Unsupported babylon environment map version "${kk.version}". Latest supported version is "2".`);
+       return 2 === kk.version ? kk : kk = {
+         ...kk,
+         version: 2,
+         imageType: Kk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L402-L407` → after: `L1443-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1443-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1443-L1452) · [Before (L402-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L402-L407)

```diff
-       const XE = rE(EE),
-         uE = rE(mE),
-         OE = XE - (uE >> 1) & NE;
-       return {
-         a: uE + OE - xE & NE,
-         b: OE
+       const Gk = (mk = Bk(mk)).specular;
+       let Qk = Math.log2(mk.width);
+       if (Qk = Math.round(Qk) + 1, Gk.mipmaps.length !== 6 * Qk) throw new Error(`Unsupported specular mipmaps number "${Gk.mipmaps.length}"`);
+       const hk = new Array(Qk);
+       for (let ck = 0; ck < Qk; ck++) {
+         hk[ck] = new Array(6);
+         for (let Qk = 0; Qk < 6; Qk++) {
+           const xk = Gk.mipmaps[6 * ck + Qk];
+           hk[ck][Qk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + xk.position, xk.length)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L411-L452` → after: `L1457-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1457-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1457-L1465) · [Before (L411-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L411-L452)

```diff
-     function tE(EE, mE, XE, uE, OE, pE, lE) {
-       const UE = lE < 16384,
-         DE = XE > OE ? OE : XE;
-       let qE, CE, IE = 1;
-       for (; IE <= DE;) IE <<= 1;
-       for (IE >>= 1, qE = IE, IE >>= 1; IE >= 1;) {
-         CE = 0;
-         const lE = CE + pE * (OE - qE),
-           DE = pE * IE,
-           cE = pE * qE,
-           LE = uE * IE,
-           ME = uE * qE;
-         let eE, AE, PE, oE;
-         for (; CE <= lE; CE += cE) {
-           let OE = CE;
-           const pE = CE + uE * (XE - qE);
- ... (26 more removed lines; see GitHub link above)
+     function Wk(kk, mk) {
+       mk = Bk(mk);
+       const Gk = new Array(6),
+         Qk = mk.irradiance?.irradianceTexture;
+       if (Qk) {
+         if (6 !== Qk.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Qk.faces.length}"`);
+         for (let hk = 0; hk < 6; hk++) {
+           const ck = Qk.faces[hk];
+           Gk[hk] = new Uint8Array(kk.buffer, kk.byteOffset + mk.binaryDataPosition + ck.position, ck.length)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L459-L460` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1471-L1484) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L459-L460)

```diff
-     function Em(EE) {
-       return new DataView(EE.array.buffer, EE.offset.value, EE.size)
+     function Vk(kk, mk, Gk) {
+       const Qk = (Gk = Bk(Gk)).specular;
+       if (!Qk) return Promise.resolve([]);
+       kk._lodGenerationScale = Qk.lodGenerationScale;
+       const ck = [],
+         xk = Nk(mk, Gk);
+       ck.push(Ak(kk, xk, Gk.imageType));
+       const Hk = Gk.irradiance?.irradianceTexture;
+       if (Hk) {
+         const Qk = Wk(mk, Gk);
+         let xk = null;
+         Gk.irradiance?.irradianceTexture?.dominantDirection && (xk = hk.m.FromArray(Gk.irradiance.irradianceTexture.dominantDirection)), ck.push(yk(kk, Qk, Hk.size, Gk.imageType, xk))
+       }
+       return Promise.all(ck)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L462-L481` → after: `L1486-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1486-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1486-L1502) · [Before (L462-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L462-L481)

```diff
- 
-     function mm(EE) {
-       const mE = EE.viewer.buffer.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = new Uint8Array(function(EE) {
-           let mE = EE.byteLength;
-           const XE = [];
-           let uE = 0;
-           const OE = new DataView(EE);
-           for (; mE > 0;) {
-             const EE = OE.getInt8(uE++);
-             if (EE < 0) {
-               const pE = -EE;
-               mE -= pE + 1;
-               for (let EE = 0; EE < pE; EE++) XE.push(OE.getUint8(uE++))
-             } else {
-               const pE = EE;
- ... (4 more removed lines; see GitHub link above)
+     async function zk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
+       return await new Promise(((jk, Mk) => {
+         if (Gk) {
+           const Gk = mk.createTexture(null, !0, !0, null, 1, null, (kk => {
+             Mk(kk)
+           }), kk);
+           Qk?.onEffectCreatedObservable.addOnce((Hk => {
+             Hk.executeWhenCompiled((() => {
+               Qk.externalTextureSamplerBinding = !0, Qk.onApply = Qk => {
+                 Qk._bindTexture("textureSampler", Gk), Qk.setFloat2("scale", 1, mk._features.needsInvertingBitmap && kk instanceof ImageBitmap ? -1 : 1)
+               }, mk.scenes.length && (mk.scenes[0].postProcessManager.directRender([Qk], dk, !0, ck, xk), mk.restoreDefaultFramebuffer(), Gk.dispose(), URL.revokeObjectURL(hk), jk())
+             }))
+           }))
+         } else {
+           if (mk._uploadImageToTexture(Zk, kk, ck, xk), Hk) {
+             const Gk = Jk[xk];
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L483-L486` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1504-L1506) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L483-L486)

```diff
-           return XE
-         }(mE)),
-         uE = new Uint8Array(XE.length);
-       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
+           jk()
+         }
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L488-L493` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1508-L1511) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L488-L493)

```diff
- 
-     function Xm(EE) {
-       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = fflate.unzlibSync(mE),
-         uE = new Uint8Array(XE.length);
-       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
+     async function Ak(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kk;
+       const Qk = kk.rU();
+       kk.format = 5, kk.type = 0, kk.generateMipMaps = !0, kk._cachedAnisotropicFilteringLevel = null, Qk.updateTextureSamplingMode(3, kk), await Fk(kk, mk, !0, Gk), kk.isReady = !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L495-L507` → after: `L1513-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1513-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1513-L1557) · [Before (L495-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L495-L507)

```diff
- 
-     function um(EE) {
-       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
-         XE = fflate.unzlibSync(mE),
-         uE = EE.lines * EE.channels * EE.width,
-         OE = 1 == EE.type ? new Uint16Array(uE) : new Uint32Array(uE);
-       let pE = 0,
-         lE = 0;
-       const UE = new Array(4);
-       for (let DE = 0; DE < EE.lines; DE++)
-         for (let mE = 0; mE < EE.channels; mE++) {
-           let mE = 0;
-           switch (EE.type) {
+     async function yk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk,
+         hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const ck = kk.rU(),
+         xk = new Hk.d(ck, 5),
+         dk = new Jk.e(ck, xk);
+       kk._irradianceTexture = dk, dk._dominantDirection = hk, xk.isCube = !0, xk.format = 5, xk.type = 0, xk.generateMipMaps = !0, xk._cachedAnisotropicFilteringLevel = null, xk.generateMipMaps = !0, xk.width = Gk, xk.height = Gk, ck.updateTextureSamplingMode(3, xk), await Fk(xk, … [truncated]
+     }
+     async function Fk(kk, mk, hk) {
+       let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk;
+       if (!(0, Qk.i)(kk.width)) throw new Error("Texture size must be a power of two");
+       const dk = (0, ck.h)(kk.width) + 1,
+         Zk = kk.rU();
+       let jk = !1,
+         Mk = !1,
+         nk = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L509-L512` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1559) · [Before (L509-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L509-L512)

```diff
-               UE[0] = pE, UE[1] = UE[0] + EE.width, pE = UE[1] + EE.width;
-               for (let uE = 0; uE < EE.width; ++uE) {
-                 mE += XE[UE[0]++] << 8 | XE[UE[1]++], OE[lE] = mE, lE++
-               }
+               kk._lodTextureMid = nk;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L515-L517` → after: `L1562-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1562-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1562-L1588) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L515-L517)

```diff
-               UE[0] = pE, UE[1] = UE[0] + EE.width, UE[2] = UE[1] + EE.width, pE = UE[2] + EE.width;
-               for (let uE = 0; uE < EE.width; ++uE) {
-                 mE += XE[UE[0]++] << 24 | XE[UE[1]++] << 16 | XE[UE[2]++] << 8, OE[lE] = mE, lE++
+               kk._lodTextureHigh = nk
+           }
+         }
+       }
+       const pk = [];
+       for (let Gk = 0; Gk < mk.length; Gk++)
+         for (let Qk = 0; Qk < 6; Qk++) {
+           const hk = mk[Gk][Qk],
+             ck = (0, Ok.j)(hk),
+             Hk = new Blob([ck], {
+               type: xk
+             }),
+             Jk = URL.createObjectURL(Hk);
+           let dk;
+           if (Zk._features.forceBitmapOverHTMLImageElement) dk = Zk.createImageBitmap(Hk, {
+             premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L521` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1608-L1615) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L521)

```diff
-       return new DataView(OE.buffer)
+         for (let ck = mk.length; ck < dk; ck++)
+           for (let mk = 0; mk < 6; mk++) Zk._uploadArrayBufferViewToTexture(ek?.texture || kk, Gk, mk, ck)
+       }
+       if (ek) {
+         const mk = kk._irradianceTexture;
+         kk._irradianceTexture = null, Zk._releaseTexture(kk), ek._swapAndDie(kk), kk._irradianceTexture = mk
+       }
+       nk && nk.dispose(), Mk && (kk._lodTextureHigh && kk._lodTextureHigh._texture && (kk._lodTextureHigh._texture.isReady = !0), kk._lodTextureMid && kk._lodTextureMid._texture && (kk._lodTextureMid._texture.isReady = !0), kk._lodTextureLow && kk._lodTextureLow._texture && (kk._ … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L524-L564` → after: `L1618-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1618-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1618-L1622) · [Before (L524-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L524-L564)

```diff
-     function Om(EE) {
-       const mE = EE.viewer,
-         XE = {
-           value: EE.offset.value
-         },
-         uE = new Uint16Array(EE.width * EE.scanlineBlockSize * (EE.channels * EE.type)),
-         OE = new Uint8Array(cE);
-       let pE = 0;
-       const lE = new Array(EE.channels);
-       for (let qE = 0; qE < EE.channels; qE++) lE[qE] = {}, lE[qE].start = pE, lE[qE].end = lE[qE].start, lE[qE].nx = EE.width, lE[qE].ny = EE.lines, lE[qE].size = EE.type, pE += lE[qE].nx * lE[qE].ny * lE[qE].size;
-       const UE = zE(mE, XE),
-         DE = zE(mE, XE);
-       if (DE >= cE) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (UE <= DE)
-         for (let qE = 0; qE < DE - UE + 1; qE++) OE[qE + UE] = jE(mE, XE);
-       const CE = new Uint16Array(IE),
- ... (25 more removed lines; see GitHub link above)
+     function fk(kk, mk) {
+       const Gk = (mk = Bk(mk)).irradiance;
+       if (!Gk) return;
+       const Qk = new xk.d;
+       hk.m.FromArrayToRef(Gk.x, 0, Qk.x), hk.m.FromArrayToRef(Gk.y, 0, Qk.y), hk.m.FromArrayToRef(Gk.z, 0, Qk.z), hk.m.FromArrayToRef(Gk.xx, 0, Qk.xx), hk.m.FromArrayToRef(Gk.yy, 0, Qk.yy), hk.m.FromArrayToRef(Gk.zz, 0, Qk.zz), hk.m.FromArrayToRef(Gk.yz, 0, Qk.yz), hk.m.FromArray … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L566-L683` → after: `L1624-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1624-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1624-L1664) · [Before (L566-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L566-L683)

```diff
-     var pm, lm = XE(43166);
-     ! function(EE) {
-       EE[EE.Float = 0] = "Float", EE[EE.HalfFloat = 1] = "HalfFloat"
-     }(pm || (pm = {}));
-     class Um {}
-     async function Dm(EE, mE, XE, uE) {
-       const OE = {
-         size: 0,
-         viewer: mE,
-         array: new Uint8Array(mE.buffer),
-         offset: XE,
-         width: EE.dataWindow.xMax - EE.dataWindow.xMin + 1,
-         height: EE.dataWindow.yMax - EE.dataWindow.yMin + 1,
-         channels: EE.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (102 more removed lines; see GitHub link above)
+     var rk = Gk(54987);
+     let sk = !1;
+     class km {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(kk, mk, Gk, Qk, hk) {
+         if (Array.isArray(kk)) return;
+         const ck = tk(kk);
+         if (ck) {
+           mk.width = ck.width, mk.height = ck.width;
+           try {
+             sk || (sk = !0, Jk.e.prototype._sphericalPolynomialTargetSize = 0, Jk.e.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Jk.e.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L689-L715` → after: `L1667-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1667-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1667-L1693) · [Before (L689-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L689-L715)

```diff
- 
-     function qm(EE, mE, XE, uE) {
-       const OE = {
-         value: 0
-       };
-       for (let pE = 0; pE < EE.height / EE.scanlineBlockSize; pE++) {
-         const lE = HE(XE, uE) - mE.dataWindow.yMin;
-         EE.size = hE(XE, uE), EE.lines = lE + EE.scanlineBlockSize > EE.height ? EE.height - lE : EE.scanlineBlockSize;
-         const UE = EE.size < EE.lines * EE.bytesPerLine && EE.uncompress ? EE.uncompress(EE) : Em(EE);
-         uE.value += EE.size;
-         for (let XE = 0; XE < EE.scanlineBlockSize; XE++) {
-           const uE = pE * EE.scanlineBlockSize,
-             lE = XE + EE.scanOrder(uE);
-           if (lE >= EE.height) continue;
-           const DE = XE * EE.bytesPerLine,
-             qE = (EE.height - 1 - lE) * EE.outLineWidth;
- ... (11 more removed lines; see GitHub link above)
+   },
+   55014: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => dk,
+       e: () => Zk
+     });
+     var Qk = Gk(43660),
+       hk = Gk(43731),
+       ck = Gk(43349),
+       xk = Gk(43369),
+       Hk = Gk(43768);
+     const Jk = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class dk {
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L720` → after: `L1855-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1855-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1855-L1865) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L720)

```diff
-     Um.DefaultOutputType = pm.HalfFloat, Um.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     Zk.ForceGLSL = !1, Zk._CustomShaderCodeProcessing = {}
+   },
+   54987: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => dk
+     });
+     var Qk = Gk(43497),
+       hk = Gk(43515),
+       ck = Gk(43493),
+       xk = Gk(43506),
+       Hk = Gk(43579);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L722-L723` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1867-L1868) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L722-L723)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(kk, mk, Gk, Qk) {
+         this.name = kk, this.worldAxisForNormal = mk, this.worldAxisForFileX = Gk, this.worldAxisForFileY = Qk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L725-L726` → after: `L1870-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1870-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1870-L1873) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L725-L726)

```diff
-       loadCubeData(EE, mE, XE, uE, OE) {
-         throw ".exr not supported in Cube."
+     }
+     class dk {
+       static _NearestPow2Floor(kk) {
+         return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L728-L740` → after: `L1875-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1875-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1875-L1912) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L728-L740)

```diff
-       loadData(EE, mE, XE) {
-         const OE = new DataView(EE.buffer),
-           pE = {
-             value: 0
-           },
-           lE = WE(OE, pE);
-         Dm(lE, OE, pE, Um.DefaultOutputType).then((EE => {
-           qm(EE, lE, OE, pE);
-           const uE = lE.dataWindow.xMax - lE.dataWindow.xMin + 1,
-             UE = lE.dataWindow.yMax - lE.dataWindow.yMin + 1;
-           XE(uE, UE, mE.generateMipMaps, !1, (() => {
-             const XE = mE.LJ();
-             mE.format = lE.format, mE.type = EE.textureType, mE.invertY = !1, mE._gammaSpace = !lE.linearSpace, EE.byteArray && XE._uploadDataToTextureDirectly(mE, EE.byteArray, 0, 0, void 0, !0)
+       static ConvertCubeMapTextureToSphericalPolynomial(kk) {
+         if (!kk.isCube) return null;
+         kk.xGk()?.rU().flushFramebuffer();
+         const mk = kk.getSize().width,
+           Gk = kk._sphericalPolynomialTargetSize,
+           Qk = Gk > 0 ? this._NearestPow2Floor(Gk) : 0,
+           hk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
+           ck = Qk > 0 && Qk < mk && hk,
+           xk = ck ? Math.max(0, Math.round(Math.log2(mk / Qk))) : 0,
+           Hk = ck ? Math.max(1, Math.floor(mk / Math.pow(2, xk))) : mk,
+           Jk = kk.readPixels(0, xk, void 0, !1),
+           dk = kk.readPixels(1, xk, void 0, !1);
+         let Zk, jk;
+         kk.isRenderTarget ? (Zk = kk.readPixels(3, xk, void 0, !1), jk = kk.readPixels(2, xk, void 0, !1)) : (Zk = kk.readPixels(2, xk, void 0, !1), jk = kk.readPixels(3, xk, void 0, !1));
+         const Mk = kk.readPixels(4, xk, void 0, !1),
+           nk = kk.readPixels(5, xk, void 0, !1),
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L746-L765` → after: `L1916-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1916-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1916-L1995) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L746-L765)

```diff
-     }
-     async function Im(EE) {
-       const mE = new DataView(EE),
-         XE = {
-           value: 0
-         },
-         OE = WE(mE, XE);
-       try {
-         const EE = await Dm(OE, mE, XE, pm.Float);
-         return qm(EE, OE, mE, XE), EE.byteArray ? {
-           width: OE.dataWindow.xMax - OE.dataWindow.xMin + 1,
-           height: OE.dataWindow.yMax - OE.dataWindow.yMin + 1,
-           data: new Float32Array(EE.byteArray)
-         } : (uE.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+       static _AreaElement(kk, mk) {
+         return Math.atan2(kk * mk, Math.sqrt(kk * kk + mk * mk + 1))
+       }
+       static _DownsampleFace(kk, mk, Gk, Qk) {
+         const hk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
+           ck = Gk * Gk * Qk,
+           xk = new Float32Array(ck),
+           Hk = mk / Gk,
+           Jk = 1 / (Hk * Hk);
+         for (let Zk = 0; Zk < Gk; Zk++) {
+           const kk = Math.floor(Zk * Hk),
+             ck = Math.floor((Zk + 1) * Hk);
+           for (let dk = 0; dk < Gk; dk++) {
+             const jk = Math.floor(dk * Hk),
+               Mk = Math.floor((dk + 1) * Hk),
+               nk = (Zk * Gk + dk) * Qk;
+ ... (64 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L767-L770` → after: `L1997-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L1997-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/370.js#L1997-L2115) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/370.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+     dk._FileFaces = [new Jk("right", new Qk.m(1, 0, 0), new Qk.m(0, 0, -1), new Qk.m(0, -1, 0)), new Jk("left", new Qk.m(-1, 0, 0), new Qk.m(0, 0, 1), new Qk.m(0, -1, 0)), new Jk("up", new Qk.m(0, 1, 0), new Qk.m(1, 0, 0), new Qk.m(0, 0, 1)), new Jk("down", new Qk.m(0, -1, 0), ne … [truncated]
+   },
+   55016: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       Dispose: () => lk,
+       DumpData: () => gk,
+       DumpDataAsync: () => Uk,
+       DumpFramebuffer: () => Xk,
+       DumpTools: () => pk,
+       EncodeImageAsync: () => ek,
+       RegisterDumpTools: () => Ck
+     });
+     var Qk = Gk(43536),
+       hk = Gk(55014),
+       ck = Gk(43628),
+ ... (103 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   54559: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
+   54992: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       _IESTextureLoader: () => Hk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimation",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     var Qk = Gk(43515);
+ 
+     function hk(kk) {
+       return kk.split(" ").filter((kk => "" !== kk)).map((kk => parseFloat(kk)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/371.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/371.js#L16-L27)

```diff
-   },
-   54520: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimationDeclaration",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+ 
+     function ck(kk, mk, Gk) {
+       for (; Gk.length !== mk;) {
+         const mk = hk(kk.lines[kk.index++]);
+         Gk.push(...mk)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/371.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/371.js#L29-L40)

```diff
-   },
-   54517: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bonesDeclaration",
-       pE = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+ 
+     function xk(kk, mk, Gk) {
+       let hk = 0,
+         ck = 0,
+         xk = 0,
+         Hk = 0,
+         Jk = 0,
+         dk = 0;
+       for (let Qk = 0; Qk < kk.numberOfHorizontalAngles - 1; Qk++)
+         if (Gk < kk.horizontalAngles[Qk + 1] || Qk === kk.numberOfHorizontalAngles - 2) {
+           ck = Qk, xk = kk.horizontalAngles[Qk], Hk = kk.horizontalAngles[Qk + 1];
+           break
+         } for (let Qk = 0; Qk < kk.numberOfVerticalAngles - 1; Qk++)
+         if (mk < kk.verticalAngles[Qk + 1] || Qk === kk.numberOfVerticalAngles - 2) {
+           hk = Qk, Jk = kk.verticalAngles[Qk], dk = kk.verticalAngles[Qk + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L42-L388` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/371.js#L46-L100) · [Before (L42-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/371.js#L42-L388)

```diff
-   },
-   54550: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bonesVertex",
-       pE = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54563: (EE, mE, XE) => {
-     XE.d(mE, {
- ... (331 more removed lines; see GitHub link above)
+     class Hk {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(kk, mk, Gk) {
+         const Qk = function(kk) {
+           const mk = {
+               lines: new TextDecoder("utf-8").decode(kk).split("\n"),
+               index: 0
+             },
+             Gk = {
+               version: mk.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L4) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L135)

```diff
-   54601: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "clipPlaneFragment",
-       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54588: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE
- ... (116 more removed lines; see GitHub link above)
+   54998: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L137` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L6) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L137)

```diff
-       defaultPixelShader: () => Vm
+       _BasisTextureLoader: () => lk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L139-L276` → after: `L8-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L138) · [Before (L139-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L139-L276)

```diff
-     var uE = XE(42905);
-     const OE = "decalFragmentDeclaration",
-       pE = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-         name: OE,
-         shader: pE
-       },
-       UE = "defaultFragmentDeclaration",
-       DE = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     uE.d.IncludesShadersStore[UE] || (uE.d.IncludesShadersStore[UE] = DE);
-     const qE = {
-       name: UE,
-       shader: DE
-     };
-     var CE = XE(54489),
- ... (122 more removed lines; see GitHub link above)
+     var Qk, hk = Gk(43628),
+       ck = Gk(43376),
+       xk = Gk(55e3),
+       Hk = Gk(43342);
+ 
+     function Jk() {
+       const kk = 0,
+         mk = 1,
+         Gk = 2,
+         Qk = 3,
+         hk = 6,
+         ck = 8,
+         xk = 9,
+         Hk = 10,
+         Jk = 14;
+       let dk = null;
+ ... (115 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L278-L294` → after: `L140-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L140-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L140-L234) · [Before (L278-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L278-L294)

```diff
-     var Mm = XE(54588),
-       em = XE(54539),
-       Am = XE(54592),
-       Pm = XE(54601);
-     const om = "bumpFragment",
-       Jm = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     uE.d.IncludesShadersStore[om] || (uE.d.IncludesShadersStore[om] = Jm);
-     const Tm = {
-         name: om,
-         shader: Jm
-       },
-       ym = "decalFragment",
-       bm = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
-     uE.d.IncludesShadersStore[ym] || (uE.d.IncludesShadersStore[ym] = bm);
-     const Hm = {
-         name: ym,
- ... (1 more removed lines; see GitHub link above)
+     let Zk = null,
+       jk = null,
+       Mk = 0;
+     const nk = async () => (Zk || (Zk = new Promise(((kk, mk) => {
+       jk ? kk(jk) : hk.f.LoadFileAsync(hk.f.GetBabylonScriptURL(dk.WasmModuleURL)).then((Gk => {
+         if ("function" !== typeof URL) return mk("Basis transcoder requires an environment with a URL constructor");
+         const Qk = URL.createObjectURL(new Blob([`(${Jk})()`], {
+           type: "application/javascript"
+         }));
+         jk = new Worker(Qk), async function(kk, mk, Gk) {
+           return await new Promise(((Qk, ck) => {
+             const xk = mk => {
+               "init" === mk.data.action ? (kk.removeEventListener("message", xk), Qk(kk)) : "error" === mk.data.action && ck(mk.data.error || "error initializing worker")
+             };
+             kk.addEventListener("message", xk), kk.postMessage({
+               action: "init",
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L296-L322` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L236-L237) · [Before (L296-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L296-L322)

```diff
-       hm = "defaultFragmentAlpha",
-       jm = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
-     uE.d.IncludesShadersStore[hm] || (uE.d.IncludesShadersStore[hm] = jm);
-     const zm = {
-         name: hm,
-         shader: jm
-       },
-       Qm = "depthPrePass",
-       Sm = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     uE.d.IncludesShadersStore[Qm] || (uE.d.IncludesShadersStore[Qm] = Sm);
-     const im = {
-         name: Qm,
-         shader: Sm
-       },
-       sm = "lightFragment",
-       Rm = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
- ... (11 more removed lines; see GitHub link above)
+       TranscodeAsync: ek,
+       LoadTextureFromTranscodeResult: Uk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L324-L339` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/372.js#L239-L284) · [Before (L324-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/372.js#L324-L339)

```diff
-     var Wm = XE(54605);
-     const xm = "oitFragment",
-       Nm = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     uE.d.IncludesShadersStore[xm] || (uE.d.IncludesShadersStore[xm] = Nm);
-     const Fm = {
-         name: xm,
-         shader: Nm
-       },
-       wm = "defaultPixelShader",
-       Gm = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     uE.d.ShadersStore[wm] || (uE.d.ShadersStore[wm] = Gm);
-     const nm = [lE, qE, CE.d, IE.e, cE.e, eE, oE, yE, bE.c, HE.b, zE, iE, BE, gE, NE, GE, VE, rE, aE, mm, Om, Um, Cm, Lm, Mm.e, em.b, Am.c, Pm.d, Tm, Hm, zm, im, Bm, gm, Wm.d, Fm];
-     for (const Ym of nm) uE.d.IncludesShadersStore[Ym.name] || (uE.d.IncludesShadersStore[Ym.name] = Ym.shader);
-     const Vm = {
-       name: wm,
-       shader: Gm
+     class lk {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(kk, mk, Gk, Qk, ck) {
+         if (Array.isArray(kk)) return;
+         const xk = mk.rU().getCaps(),
+           Hk = {
+             supportedCompressionFormats: {
+               etc1: !!xk.etc1,
+               s3tc: !!xk.s3tc,
+               pvrtc: !!xk.pvrtc,
+               etc2: !!xk.etc2,
+               astc: !!xk.astc,
+               bc7: !!xk.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/373.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/373.js#L4)

```diff
-   54510: (EE, mE, XE) => {
+   55e3: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/373.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/373.js#L6)

```diff
-       b: () => lE
+       d: () => pk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L14` → after: `L8-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L44) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "helperFunctions",
-       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     var Qk = Gk(43536),
+       hk = Gk(43545),
+       ck = Gk(43349),
+       xk = Gk(43497),
+       Hk = Gk(43529),
+       Jk = Gk(43524),
+       dk = Gk(43401),
+       Zk = Gk(43411),
+       jk = Gk(43637),
+       Mk = Gk(43697),
+       nk = Gk(43603);
+ 
+     function ek(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Qk = mk.width,
+         hk = mk.height;
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L16-L30` → after: `L46-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L46-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/373.js#L46-L53) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/373.js#L16-L30)

```diff
-   },
-   65358: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       rgbdDecodePixelShader: () => DE
-     });
-     var uE = XE(42905),
-       OE = XE(54510);
-     const pE = "rgbdDecodePixelShader",
-       lE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     uE.d.ShadersStore[pE] || (uE.d.ShadersStore[pE] = lE);
-     const UE = [OE.b];
-     for (const qE of UE) uE.d.IncludesShadersStore[qE.name] || (uE.d.IncludesShadersStore[qE.name] = qE.shader);
-     const DE = {
-       name: pE,
-       shader: lE
+ 
+     function Xk(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Qk = kk.getInternalTexture();
+       if (!Qk) return null;
+       const hk = kk._readPixelsSync(mk, Gk);
+       return hk ? ek(hk, kk.getSize(), Qk.invertY) : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   54510: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE
+   55019: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       _HDRTextureLoader: () => Zk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "helperFunctions",
-       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     var Qk = Gk(43497);
+     class hk {
+       static ConvertPanoramaToCubemap(kk, mk, Gk, Qk) {
+         let hk, ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           xk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!kk) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (kk.length != mk * Gk * 3) {
+           if (kk.length != mk * Gk * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           hk = 4
+         } else hk = 3;
+         return {
+           front: this.CreateCubemapTexture(Qk, this.FACE_FRONT, kk, mk, Gk, ck, xk, hk),
+           back: this.CreateCubemapTexture(Qk, this.FACE_BACK, kk, mk, Gk, ck, xk, hk),
+           left: this.CreateCubemapTexture(Qk, this.FACE_LEFT, kk, mk, Gk, ck, xk, hk),
+           right: this.CreateCubemapTexture(Qk, this.FACE_RIGHT, kk, mk, Gk, ck, xk, hk),
+           up: this.CreateCubemapTexture(Qk, this.FACE_UP, kk, mk, Gk, ck, xk, hk),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L16-L30` → after: `L76-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L76-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/374.js#L76-L171) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/374.js#L16-L30)

```diff
-   },
-   65381: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       rgbdEncodePixelShader: () => DE
-     });
-     var uE = XE(42905),
-       OE = XE(54510);
-     const pE = "rgbdEncodePixelShader",
-       lE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     uE.d.ShadersStore[pE] || (uE.d.ShadersStore[pE] = lE);
-     const UE = [OE.b];
-     for (const qE of UE) uE.d.IncludesShadersStore[qE.name] || (uE.d.IncludesShadersStore[qE.name] = qE.shader);
-     const DE = {
-       name: pE,
-       shader: lE
+ 
+     function ck(kk, mk, Gk, Qk, hk, ck) {
+       hk > 0 ? (hk = function(kk, mk) {
+         return mk > 1023 ? kk * Math.pow(2, 1023) * Math.pow(2, mk - 1023) : mk < -1074 ? kk * Math.pow(2, -1074) * Math.pow(2, mk + 1074) : kk * Math.pow(2, mk)
+       }(1, hk - 136), kk[ck + 0] = mk * hk, kk[ck + 1] = Gk * hk, kk[ck + 2] = Qk * hk) : (kk[ck + 0] = 0, kk[ck + 1] = 0, kk[ck + 2] = 0)
+     }
+ 
+     function xk(kk, mk) {
+       let Gk, Qk = "";
+       for (let hk = mk; hk < kk.length - mk && (Gk = String.fromCharCode(kk[hk]), "\n" != Gk); hk++) Qk += Gk;
+       return Qk
+     }
+ 
+     function Hk(kk) {
+       let mk = xk(kk, 0);
+       if ("#" != mk[0] || "?" != mk[1]) throw "Bad HDR Format.";
+ ... (80 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   54559: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
+   55025: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       _KTXTextureLoader: () => Xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L170` → after: `L8-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L451) · [Before (L8-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L170)

```diff
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimation",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54520: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimationDeclaration",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (147 more removed lines; see GitHub link above)
+     var Qk = Gk(43376);
+     class hk {
+       constructor(kk, mk) {
+         if (this.data = kk, this.isInvalid = !1, !hk.IsValid(kk)) return this.isInvalid = !0, void Qk.c.Error("texture missing KTX identifier");
+         const Gk = Uint32Array.BYTES_PER_ELEMENT,
+           ck = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Gk),
+           xk = 67305985 === ck.getUint32(0, !0);
+         return this.glType = ck.getUint32(1 * Gk, xk), this.glTypeSize = ck.getUint32(2 * Gk, xk), this.glFormat = ck.getUint32(3 * Gk, xk), this.glInternalFormat = ck.getUint32(4 * Gk, xk), this.glBaseInternalFormat = ck.getUint32(5 * Gk, xk), this.pixelWidth = ck.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(kk, mk) {
+         switch (this.loadType) {
+           case hk.COMPRESSED_2D:
+             this._upload2DCompressedLevels(kk, mk);
+           case hk.TEX_2D:
+           case hk.COMPRESSED_3D:
+           case hk.TEX_3D:
+ ... (428 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   54601: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE
+   55034: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       _TGATextureLoader: () => Hk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "clipPlaneFragment",
-       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     var Qk = Gk(43376);
+ 
+     function hk(kk) {
+       let mk = 0;
+       return {
+         id_length: kk[mk++],
+         colormap_type: kk[mk++],
+         image_type: kk[mk++],
+         colormap_index: kk[mk++] | kk[mk++] << 8,
+         colormap_length: kk[mk++] | kk[mk++] << 8,
+         colormap_size: kk[mk++],
+         origin: [kk[mk++] | kk[mk++] << 8, kk[mk++] | kk[mk++] << 8],
+         width: kk[mk++] | kk[mk++] << 8,
+         height: kk[mk++] | kk[mk++] << 8,
+         pixel_size: kk[mk++],
+         flags: kk[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L13-L72` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/376.js#L88-L171) · [Before (L13-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/376.js#L13-L72)

```diff
-       name: OE,
-       shader: pE
-     }
-   },
-   54588: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "clipPlaneFragmentDeclaration",
-       pE = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
- ... (44 more removed lines; see GitHub link above)
+       GetTGAHeader: hk,
+       UploadContent: ck,
+       _getImageData8bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
+         const dk = Gk,
+           Zk = mk,
+           jk = kk.width,
+           Mk = kk.height;
+         let nk, ek, Xk, Uk = 0;
+         const gk = new Uint8Array(jk * Mk * 4);
+         for (Xk = Qk; Xk !== ck; Xk += hk)
+           for (ek = xk; ek !== Jk; ek += Hk, Uk++) nk = dk[Uk], gk[4 * (ek + jk * Xk) + 3] = 255, gk[4 * (ek + jk * Xk) + 2] = Zk[3 * nk + 0], gk[4 * (ek + jk * Xk) + 1] = Zk[3 * nk + 1], gk[4 * (ek + jk * Xk) + 0] = Zk[3 * nk + 2];
+         return gk
+       },
+       _getImageData16bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
+         const dk = Gk,
+           Zk = kk.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L226` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L226)

```diff
-   54679: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimation",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54637: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE
- ... (207 more removed lines; see GitHub link above)
+   55041: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L228` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/377.js#L6-L7) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/377.js#L228)

```diff
-       defaultVertexShaderWGSL: () => zm
+       ReadExrDataAsync: () => Mm,
+       _ExrTextureLoader: () => jm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L230-L381` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/377.js#L9-L771) · [Before (L230-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/377.js#L230-L381)

```diff
-     var uE = XE(42905),
-       OE = XE(54618),
-       pE = XE(54623),
-       lE = XE(54628);
-     const UE = "uvAttributeDeclaration",
-       DE = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[UE] || (uE.d.IncludesShadersStoreWGSL[UE] = DE);
-     const qE = {
-       name: UE,
-       shader: DE
-     };
-     var CE = XE(54631),
-       IE = XE(54634),
-       cE = XE(54637),
-       LE = XE(54640);
-     const ME = "prePassVertexDeclaration",
- ... (136 more removed lines; see GitHub link above)
+     var Qk = Gk(43376),
+       hk = Gk(43515),
+       ck = Gk(43612);
+     const xk = 4,
+       Hk = 4,
+       Jk = 1,
+       dk = 2,
+       Zk = 8,
+       jk = 65536,
+       Mk = jk >> 3,
+       nk = 14,
+       ek = 65537,
+       Xk = 1 << nk,
+       Uk = Xk - 1,
+       gk = 59,
+       lk = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L4)

```diff
-   54724: (EE, mE, XE) => {
+   55121: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "clipPlaneFragment",
-       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimation",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L17)

```diff
-   54714: (EE, mE, XE) => {
+   55075: (kk, mk, Gk) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L19)

```diff
-       b: () => lE
+       d: () => xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L21-L24)

```diff
-     var uE = XE(42905);
-     const OE = "clipPlaneFragmentDeclaration",
-       pE = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimationDeclaration",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L30)

```diff
-   54628: (EE, mE, XE) => {
+   55072: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L34-L38` → after: `L34-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L34-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L34-L63) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L34-L38)

```diff
-     var uE = XE(42905);
-     XE(54618), XE(54623);
-     const OE = "defaultUboDeclaration",
-       pE = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bonesDeclaration",
+       ck = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55119: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "bonesVertex",
+       ck = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L44` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L69) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L44)

```diff
-   54727: (EE, mE, XE) => {
+   55095: (kk, mk, Gk) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L48-L51` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L73-L76) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L48-L51)

```diff
-     var uE = XE(42905);
-     const OE = "fogFragment",
-       pE = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "clipPlaneVertexDeclaration",
+       ck = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L57` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L82-L96) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L57)

```diff
-   54722: (EE, mE, XE) => {
+   55060: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     Gk(55051), Gk(55057);
+     const hk = "defaultUboDeclaration",
+       ck = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55132: (kk, mk, Gk) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L61-L64` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L100-L103) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L61-L64)

```diff
-     var uE = XE(42905);
-     const OE = "fogFragmentDeclaration",
-       pE = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "fogVertex",
+       ck = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L70` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L109) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L70)

```diff
-   54631: (EE, mE, XE) => {
+   55101: (kk, mk, Gk) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L72` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L111) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L72)

```diff
-       e: () => lE
+       d: () => xk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L74` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L113-L126) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L74)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
+     const hk = "fogVertexDeclaration",
+       ck = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55069: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L76-L77` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L128-L129) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L76-L77)

```diff
-       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L83` → after: `L135-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L135-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L135-L148) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L83)

```diff
-   54659: (EE, mE, XE) => {
+   55079: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "instancesDeclaration",
+       ck = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55114: (kk, mk, Gk) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L87` → after: `L152-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L152-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L152-L165) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L87)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
+     const hk = "instancesVertex",
+       ck = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55109: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L89-L90` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L167-L168) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L89-L90)

```diff
-       pE = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L96` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L174) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L96)

```diff
-   54643: (EE, mE, XE) => {
+   55086: (kk, mk, Gk) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L100` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L178) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L100)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L102-L103` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L180-L181) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L102-L103)

```diff
-       pE = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L109` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L187) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L109)

```diff
-   54623: (EE, mE, XE) => {
+   55057: (kk, mk, Gk) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L111` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L189) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L111)

```diff
-       c: () => lE
+       d: () => xk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L113` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L191) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L113)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L115-L116` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L193-L194) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L115-L116)

```diff
-       pE = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L122` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L200) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L122)

```diff
-   54618: (EE, mE, XE) => {
+   55051: (kk, mk, Gk) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L126` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L204) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L126)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L128-L129` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L206-L207) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L128-L129)

```diff
-       pE = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L135-L137` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L213-L215) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L135-L137)

```diff
-   54705: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       defaultPixelShaderWGSL: () => wm
+   55139: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L139-L145` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L217-L220) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L139-L145)

```diff
-     var uE = XE(42905),
-       OE = XE(54618),
-       pE = XE(54623),
-       lE = XE(54628);
-     const UE = "objectIdFunctions",
-       DE = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     uE.d.IncludesShadersStoreWGSL[UE] || (uE.d.IncludesShadersStoreWGSL[UE] = DE);
+     var Qk = Gk(43380);
+     const hk = "vertexColorMixing",
+       ck = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L147-L152` → after: `L222-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L222-L233) · [Before (L147-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L147-L152)

```diff
-         name: UE,
-         shader: DE
-       },
-       CE = "prePassDeclaration",
-       IE = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     uE.d.IncludesShadersStoreWGSL[CE] || (uE.d.IncludesShadersStoreWGSL[CE] = IE);
+       name: hk,
+       shader: ck
+     }
+   },
+   55043: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       defaultVertexShader: () => um
+     });
+     var Qk = Gk(43380);
+     const hk = "decalVertexDeclaration",
+       ck = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L157-L159` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L238-L240) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L157-L159)

```diff
-       LE = "oitDeclaration",
-       ME = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[LE] || (uE.d.IncludesShadersStoreWGSL[LE] = ME);
+       Hk = "defaultVertexDeclaration",
+       Jk = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Qk.e.IncludesShadersStore[Hk] || (Qk.e.IncludesShadersStore[Hk] = Jk);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L164-L189` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L245-L250) · [Before (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L164-L189)

```diff
-     var AE = XE(54643),
-       PE = XE(54631);
-     const oE = "lightUboDeclaration",
-       JE = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
-     uE.d.IncludesShadersStoreWGSL[oE] || (uE.d.IncludesShadersStoreWGSL[oE] = JE);
-     const TE = {
-         name: oE,
-         shader: JE
-       },
-       yE = "ltcHelperFunctions",
-       bE = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
-     uE.d.IncludesShadersStoreWGSL[yE] || (uE.d.IncludesShadersStoreWGSL[yE] = bE);
-     const HE = {
-         name: yE,
-         shader: bE
-       },
- ... (10 more removed lines; see GitHub link above)
+     var Zk = Gk(55051),
+       jk = Gk(55057),
+       Mk = Gk(55060);
+     const nk = "uvAttributeDeclaration",
+       ek = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
+     Qk.e.IncludesShadersStore[nk] || (Qk.e.IncludesShadersStore[nk] = ek);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L191-L203` → after: `L252-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L252-L261) · [Before (L191-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L191-L203)

```diff
-         name: QE,
-         shader: SE
-       },
-       sE = "lightsFragmentFunctions",
-       RE = "struct lightingInfo\n{diffuse: vec3f,\n#ifdef SPECULARTERM\nspecular: vec3f,\n#endif\n#ifdef NDOTL\nndl: f32,\n#endif\n};fn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->ligh … [truncated]
-     uE.d.IncludesShadersStoreWGSL[sE] || (uE.d.IncludesShadersStoreWGSL[sE] = RE);
-     const BE = {
-         name: sE,
-         shader: RE
-       },
-       fE = "shadowsFragmentFunctions",
-       KE = "#ifdef SHADOWS\n#ifndef SHADOWFLOAT\nfn unpack(color: vec4f)->f32\n{const bit_shift: vec4f= vec4f(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}\n#endif\nfn computeFallOff(value: f32,clipSpace: vec2f,frustumEdgeFalloff: f32)->f3 … [truncated]
-     uE.d.IncludesShadersStoreWGSL[fE] || (uE.d.IncludesShadersStoreWGSL[fE] = KE);
+       name: nk,
+       shader: ek
+     };
+     var Uk = Gk(55069),
+       gk = Gk(55072),
+       lk = Gk(55075),
+       pk = Gk(55079);
+     const qk = "prePassVertexDeclaration",
+       Ck = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
+     Qk.e.IncludesShadersStore[qk] || (Qk.e.IncludesShadersStore[qk] = Ck);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L205-L210` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L263-L269) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L205-L210)

```diff
-         name: fE,
-         shader: KE
-       },
-       WE = "samplerFragmentDeclaration",
-       xE = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     uE.d.IncludesShadersStoreWGSL[WE] || (uE.d.IncludesShadersStoreWGSL[WE] = xE);
+       name: qk,
+       shader: Ck
+     };
+     var Pk = Gk(55086);
+     const Lk = "samplerVertexDeclaration",
+       ik = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
+     Qk.e.IncludesShadersStore[Lk] || (Qk.e.IncludesShadersStore[Lk] = ik);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L215-L217` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L274-L276) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L215-L217)

```diff
-       FE = "fresnelFunction",
-       wE = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[FE] || (uE.d.IncludesShadersStoreWGSL[FE] = wE);
+       Tk = "bumpVertexDeclaration",
+       vk = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Qk.e.IncludesShadersStore[Tk] || (Qk.e.IncludesShadersStore[Tk] = vk);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L219-L224` → after: `L278-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L278-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L278-L285) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L219-L224)

```diff
-         name: FE,
-         shader: wE
-       },
-       vE = "reflectionFunction",
-       nE = "fn computeFixedEquirectangularCoords(worldPos: vec4f,worldNormal: vec3f,direction: vec3f)->vec3f\n{var lon: f32=atan2(direction.z,direction.x);var lat: f32=acos(direction.y);var sphereCoords: vec2f= vec2f(lon,lat)*RECIPROCAL_PI2*2.0;var s: f32=sphereCoords.x*0.5+0.5;v … [truncated]
-     uE.d.IncludesShadersStoreWGSL[vE] || (uE.d.IncludesShadersStoreWGSL[vE] = nE);
+       name: Tk,
+       shader: vk
+     };
+     var uk = Gk(55095),
+       Dk = Gk(55101);
+     const ak = "lightVxFragmentDeclaration",
+       wk = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     Qk.e.IncludesShadersStore[ak] || (Qk.e.IncludesShadersStore[ak] = wk);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L229-L231` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L290-L292) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L229-L231)

```diff
-       YE = "imageProcessingDeclaration",
-       kE = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     uE.d.IncludesShadersStoreWGSL[YE] || (uE.d.IncludesShadersStoreWGSL[YE] = kE);
+       Yk = "lightVxUboDeclaration",
+       Ok = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     Qk.e.IncludesShadersStore[Yk] || (Qk.e.IncludesShadersStore[Yk] = Ok);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L236-L238` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L297-L299) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L236-L238)

```diff
-       ZE = "imageProcessingFunctions",
-       dE = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     uE.d.IncludesShadersStoreWGSL[ZE] || (uE.d.IncludesShadersStoreWGSL[ZE] = dE);
+       bk = "morphTargetsVertexGlobalDeclaration",
+       tk = "#ifdef MORPHTARGETS\nuniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];\n#ifdef MORPHTARGETS_TEXTURE \nuniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector … [truncated]
+     Qk.e.IncludesShadersStore[bk] || (Qk.e.IncludesShadersStore[bk] = tk);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L243-L245` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L304-L306) · [Before (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L243-L245)

```diff
-       tE = "textureRepetitionFunctions",
-       Em = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     uE.d.IncludesShadersStoreWGSL[tE] || (uE.d.IncludesShadersStoreWGSL[tE] = Em);
+       Nk = "morphTargetsVertexDeclaration",
+       Wk = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     Qk.e.IncludesShadersStore[Nk] || (Qk.e.IncludesShadersStore[Nk] = Wk);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L247-L252` → after: `L308-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L308-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L308-L314) · [Before (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L247-L252)

```diff
-         name: tE,
-         shader: Em
-       },
-       Xm = "bumpFragmentMainFunctions",
-       um = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     uE.d.IncludesShadersStoreWGSL[Xm] || (uE.d.IncludesShadersStoreWGSL[Xm] = um);
+       name: Nk,
+       shader: Wk
+     };
+     var zk = Gk(55109);
+     const Ak = "morphTargetsVertexGlobal",
+       yk = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+     Qk.e.IncludesShadersStore[Ak] || (Qk.e.IncludesShadersStore[Ak] = yk);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L257-L259` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L319-L321) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L257-L259)

```diff
-       pm = "bumpFragmentFunctions",
-       lm = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
-     uE.d.IncludesShadersStoreWGSL[pm] || (uE.d.IncludesShadersStoreWGSL[pm] = lm);
+       fk = "morphTargetsVertex",
+       rk = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     Qk.e.IncludesShadersStore[fk] || (Qk.e.IncludesShadersStore[fk] = rk);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L264-L277` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L326-L331) · [Before (L264-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L264-L277)

```diff
-     var Dm = XE(54714),
-       qm = XE(54659),
-       Cm = XE(54722),
-       Im = XE(54724);
-     const cm = "bumpFragment",
-       Lm = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
-     uE.d.IncludesShadersStoreWGSL[cm] || (uE.d.IncludesShadersStoreWGSL[cm] = Lm);
-     const Mm = {
-         name: cm,
-         shader: Lm
-       },
-       em = "decalFragment",
-       Am = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
-     uE.d.IncludesShadersStoreWGSL[em] || (uE.d.IncludesShadersStoreWGSL[em] = Am);
+     var km = Gk(55114),
+       mm = Gk(55119),
+       Gm = Gk(55121);
+     const Qm = "prePassVertex",
+       hm = "#ifdef PREPASS_DEPTH\nvViewPos=(view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);\n#endif\n#ifdef PREPASS_LOCAL_POSITION\nvPosition=positionUpdated.xyz;\n#endif\n#if (defined … [truncated]
+     Qk.e.IncludesShadersStore[Qm] || (Qk.e.IncludesShadersStore[Qm] = hm);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L282-L284` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L336-L338) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L282-L284)

```diff
-       om = "defaultFragmentAlpha",
-       Jm = "#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpa … [truncated]
-     uE.d.IncludesShadersStoreWGSL[om] || (uE.d.IncludesShadersStoreWGSL[om] = Jm);
+       xm = "uvVariableDeclaration",
+       Hm = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
+     Qk.e.IncludesShadersStore[xm] || (Qk.e.IncludesShadersStore[xm] = Hm);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L289-L291` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L343-L345) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L289-L291)

```diff
-       ym = "depthPrePass",
-       bm = "#ifdef DEPTHPREPASS\n#if !defined(PREPASS) && !defined(ORDER_INDEPENDENT_TRANSPARENCY)\nfragmentOutputs.color= vec4f(0.,0.,0.,1.0);\n#endif\n#ifndef DEPTHPREPASS_SKIP_EARLY_RETURN\nreturn fragmentOutputs;\n#endif\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[ym] || (uE.d.IncludesShadersStoreWGSL[ym] = bm);
+       dm = "samplerVertexImplementation",
+       Zm = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (v_INFONAME_==0.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}\n#ifdef UV2\nelse if (v_INFONAME_==1.)\n{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}\n#endif\n#ifd … [truncated]
+     Qk.e.IncludesShadersStore[dm] || (Qk.e.IncludesShadersStore[dm] = Zm);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L296-L298` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L350-L352) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L296-L298)

```diff
-       hm = "lightFragment",
-       jm = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
-     uE.d.IncludesShadersStoreWGSL[hm] || (uE.d.IncludesShadersStoreWGSL[hm] = jm);
+       Mm = "bumpVertex",
+       nm = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     Qk.e.IncludesShadersStore[Mm] || (Qk.e.IncludesShadersStore[Mm] = nm);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L300-L305` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L354-L361) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L300-L305)

```diff
-         name: hm,
-         shader: jm
-       },
-       Qm = "logDepthFragment",
-       Sm = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[Qm] || (uE.d.IncludesShadersStoreWGSL[Qm] = Sm);
+       name: Mm,
+       shader: nm
+     };
+     var Xm = Gk(55127),
+       Um = Gk(55132);
+     const gm = "shadowsVertex",
+       lm = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     Qk.e.IncludesShadersStore[gm] || (Qk.e.IncludesShadersStore[gm] = lm);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L310-L313` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L366-L369) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L310-L313)

```diff
-     var sm = XE(54727);
-     const Rm = "meshBlendTagFragmentOutput",
-       Bm = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[Rm] || (uE.d.IncludesShadersStoreWGSL[Rm] = Bm);
+     var qm = Gk(55139);
+     const Cm = "pointCloudVertex",
+       om = "#if defined(POINTSIZE) && !defined(WEBGPU)\ngl_PointSize=pointSize;\n#endif\n";
+     Qk.e.IncludesShadersStore[Cm] || (Qk.e.IncludesShadersStore[Cm] = om);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L318-L320` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L374-L376) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L318-L320)

```diff
-       Km = "oitFragment",
-       gm = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nvar fragDepth: f32=fragmentInputs.position.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nvar halfFloat: u32=pack2x16float( vec2f(fragDepth));var full: vec2f=unpack2x16float(halfFloat);fragDepth=full.x;\n#endif\nvar fragCoord … [truncated]
-     uE.d.IncludesShadersStoreWGSL[Km] || (uE.d.IncludesShadersStoreWGSL[Km] = gm);
+       Pm = "logDepthVertex",
+       Lm = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Qk.e.IncludesShadersStore[Pm] || (Qk.e.IncludesShadersStore[Pm] = Lm);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L325-L329` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/378.js#L381-L385) · [Before (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/378.js#L325-L329)

```diff
-       xm = "defaultPixelShader",
-       Nm = "#include<defaultUboDeclaration>\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && … [truncated]
-     uE.d.ShadersStoreWGSL[xm] || (uE.d.ShadersStoreWGSL[xm] = Nm);
-     const Fm = [OE.d, pE.c, lE.d, qE, cE, eE, AE.b, PE.e, TE, HE, zE, iE, BE, gE, NE, GE, VE, rE, aE, mm, Om, Um, Dm.b, qm.d, Cm.c, Im.c, Mm, Pm, Tm, Hm, zm, im, sm.e, fm, Wm];
-     for (const Gm of Fm) uE.d.IncludesShadersStoreWGSL[Gm.name] || (uE.d.IncludesShadersStoreWGSL[Gm.name] = Gm.shader);
+       Im = "defaultVertexShader",
+       Tm = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     Qk.e.ShadersStore[Im] || (Qk.e.ShadersStore[Im] = Tm);
+     const Sm = [xk, dk, Zk.d, jk.d, Mk.b, Xk, Uk.c, gk.d, lk.d, pk.e, Rk, Pk.b, Ik, Sk, uk.e, Dk.d, Ek, Kk, Bk, Vk, zk.c, Fk, sk, km.d, mm.c, Gm.c, cm, Jm, jm, em, Xm.e, Um.c, pm, qm.b, Rm, im];
+     for (const Dm of Sm) Qk.e.IncludesShadersStore[Dm.name] || (Qk.e.IncludesShadersStore[Dm.name] = Dm.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L4)

```diff
-   54631: (EE, mE, XE) => {
+   55164: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L6)

```diff
-       e: () => lE
+       d: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L74) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L8)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragment",
+       ck = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55146: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragmentDeclaration",
+       ck = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L10-L11` → after: `L76-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L76-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L76-L103) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L10-L11)

```diff
-       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55109: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "logDepthDeclaration",
+       ck = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L109-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L109-L135) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L17)

```diff
-   65351: (EE, mE, XE) => {
+   55057: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "meshUboDeclaration",
+       ck = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55051: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L19-L27` → after: `L137-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L137-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/379.js#L137-L336) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/379.js#L19-L27)

```diff
-       rgbdDecodePixelShaderWGSL: () => DE
-     });
-     var uE = XE(42905),
-       OE = XE(54631);
-     const pE = "rgbdDecodePixelShader",
-       lE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     uE.d.ShadersStoreWGSL[pE] || (uE.d.ShadersStoreWGSL[pE] = lE);
-     const UE = [OE.e];
-     for (const qE of UE) uE.d.IncludesShadersStoreWGSL[qE.name] || (uE.d.IncludesShadersStoreWGSL[qE.name] = qE.shader);
+       defaultPixelShader: () => zm
+     });
+     var Qk = Gk(43380);
+     const hk = "decalFragmentDeclaration",
+       ck = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+         name: hk,
+         shader: ck
+       },
+       Hk = "defaultFragmentDeclaration",
+       Jk = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Qk.e.IncludesShadersStore[Hk] || (Qk.e.IncludesShadersStore[Hk] = Jk);
+     const dk = {
+       name: Hk,
+       shader: Jk
+ ... (184 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L4)

```diff
-   54631: (EE, mE, XE) => {
+   55069: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L6)

```diff
-       e: () => lE
+       c: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L8)

```diff
-     var uE = XE(42905);
+     var Qk = Gk(43380);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L10-L11)

```diff
-       pE = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+       ck = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L17)

```diff
-   65388: (EE, mE, XE) => {
+   66284: (kk, mk, Gk) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => DE
+       rgbdDecodePixelShader: () => Jk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L21-L27` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/380.js#L21-L27) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/380.js#L21-L27)

```diff
-     var uE = XE(42905),
-       OE = XE(54631);
-     const pE = "rgbdEncodePixelShader",
-       lE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     uE.d.ShadersStoreWGSL[pE] || (uE.d.ShadersStoreWGSL[pE] = lE);
-     const UE = [OE.e];
-     for (const qE of UE) uE.d.IncludesShadersStoreWGSL[qE.name] || (uE.d.IncludesShadersStoreWGSL[qE.name] = qE.shader);
+     var Qk = Gk(43380),
+       hk = Gk(55069);
+     const ck = "rgbdDecodePixelShader",
+       xk = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     Qk.e.ShadersStore[ck] || (Qk.e.ShadersStore[ck] = xk);
+     const Hk = [hk.c];
+     for (const dk of Hk) Qk.e.IncludesShadersStore[dk.name] || (Qk.e.IncludesShadersStore[dk.name] = dk.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   54679: (EE, mE, XE) => {
+   55069: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimation",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "helperFunctions",
+       ck = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/381.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/381.js#L17-L19)

```diff
-   54637: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE
+   66294: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       rgbdEncodePixelShader: () => Jk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/381.js#L21-L27) · [Before (L21-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/381.js#L21-L167)

```diff
-     var uE = XE(42905);
-     const OE = "bakedVertexAnimationDeclaration",
-       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
-     }
-   },
-   54634: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE
-     });
-     var uE = XE(42905);
-     const OE = "bonesDeclaration",
-       pE = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var Qk = Gk(43380),
+       hk = Gk(55069);
+     const ck = "rgbdEncodePixelShader",
+       xk = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     Qk.e.ShadersStore[ck] || (Qk.e.ShadersStore[ck] = xk);
+     const Hk = [hk.c];
+     for (const dk of Hk) Qk.e.IncludesShadersStore[dk.name] || (Qk.e.IncludesShadersStore[dk.name] = dk.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L4)

```diff
-   54724: (EE, mE, XE) => {
+   55121: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "clipPlaneFragment",
-       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimation",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L17)

```diff
-   54714: (EE, mE, XE) => {
+   55075: (kk, mk, Gk) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L19)

```diff
-       b: () => lE
+       d: () => xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L24)

```diff
-     var uE = XE(42905);
-     const OE = "clipPlaneFragmentDeclaration",
-       pE = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimationDeclaration",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L30)

```diff
-   54727: (EE, mE, XE) => {
+   55072: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L32)

```diff
-       e: () => lE
+       d: () => xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L34-L37)

```diff
-     var uE = XE(42905);
-     const OE = "fogFragment",
-       pE = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bonesDeclaration",
+       ck = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L43)

```diff
-   54722: (EE, mE, XE) => {
+   55119: (kk, mk, Gk) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L47-L50)

```diff
-     var uE = XE(42905);
-     const OE = "fogFragmentDeclaration",
-       pE = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "bonesVertex",
+       ck = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L56)

```diff
-   54746: (EE, mE, XE) => {
+   55127: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneVertex",
+       ck = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55095: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+ ... (76 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L58)

```diff
-       colorPixelShaderWGSL: () => IE
+       colorVertexShader: () => lk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L60-L69` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/382.js#L151-L167) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/382.js#L60-L69)

```diff
-     var uE = XE(42905),
-       OE = XE(54714),
-       pE = XE(54722),
-       lE = XE(54724),
-       UE = XE(54727);
-     const DE = "colorPixelShader",
-       qE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     uE.d.ShadersStoreWGSL[DE] || (uE.d.ShadersStoreWGSL[DE] = qE);
-     const CE = [OE.b, pE.c, lE.c, UE.e];
-     for (const cE of CE) uE.d.IncludesShadersStoreWGSL[cE.name] || (uE.d.IncludesShadersStoreWGSL[cE.name] = cE.shader);
+     var Qk = Gk(43380),
+       hk = Gk(55072),
+       ck = Gk(55075),
+       xk = Gk(55095),
+       Hk = Gk(55101),
+       Jk = Gk(55079),
+       dk = Gk(55114),
+       Zk = Gk(55119),
+       jk = Gk(55121),
+       Mk = Gk(55127),
+       nk = Gk(55132),
+       ek = Gk(55139);
+     const Xk = "colorVertexShader",
+       Uk = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     Qk.e.ShadersStore[Xk] || (Qk.e.ShadersStore[Xk] = Uk);
+     const gk = [hk.d, ck.d, xk.e, Hk.d, Jk.e, dk.d, Zk.c, jk.c, Mk.e, nk.c, ek.b];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/383.js#L4-L6)

```diff
-   54733: (EE, mE, XE) => {
-     function uE(EE) {
-       return Math.floor(EE / 8)
+   55164: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragment",
+       ck = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/383.js#L16-L27) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L10)

```diff
- 
-     function OE(EE) {
-       return 1 << EE % 8
+   },
+   55146: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragmentDeclaration",
+       ck = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/383.js#L32) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/383.js#L13)

```diff
-       OptimizeIndices: () => lE
+       d: () => xk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/383.js#L34-L40) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/383.js#L15-L30)

```diff
-     class pE {
-       constructor(EE) {
-         this.size = EE, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(EE) {
-         if (EE >= this.size) throw new RangeError("Bit index out of range");
-         const mE = uE(EE),
-           XE = OE(EE);
-         return 0 !== (this._byteArray[mE] & XE)
-       }
-       set(EE, mE) {
-         if (EE >= this.size) throw new RangeError("Bit index out of range");
-         const XE = uE(EE),
-           pE = OE(EE);
-         mE ? this._byteArray[XE] |= pE : this._byteArray[XE] &= ~pE
-       }
+     var Qk = Gk(43380);
+     const hk = "fogFragment",
+       ck = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L32-L63` → after: `L42-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L42-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/383.js#L42-L72) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/383.js#L32-L63)

```diff
- 
-     function lE(EE) {
-       const mE = [],
-         XE = EE.length / 3;
-       for (let pE = 0; pE < XE; pE++) mE.push([EE[3 * pE], EE[3 * pE + 1], EE[3 * pE + 2]]);
-       const uE = new Map;
-       for (let pE = 0; pE < mE.length; pE++) {
-         const EE = mE[pE];
-         for (const mE of EE) {
-           let EE = uE.get(mE);
-           EE || uE.set(mE, EE = []), EE.push(pE)
-         }
-       }
-       const OE = new pE(XE),
-         lE = [],
-         UE = EE => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   55155: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "fogFragmentDeclaration",
+       ck = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Qk.e.IncludesShadersStore[hk] || (Qk.e.IncludesShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55319: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L4-L226) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L4)

```diff
-   65183: (EE, mE, XE) => {
+   55263: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimation",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55212: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+ ... (207 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L228) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => jE
+       defaultVertexShaderWGSL: () => Im
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L69` → after: `L230-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L230-L239) · [Before (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L69)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1530),
-       UE = XE(1991),
-       DE = XE(2804),
-       qE = XE(1640),
-       CE = XE(1433),
-       IE = XE(1897),
-       cE = XE(54309),
-       LE = XE(54302),
-       ME = XE(2032),
-       eE = XE(1448),
-       AE = XE(4636);
-     const PE = new class {
-       constructor() {
- ... (46 more removed lines; see GitHub link above)
+     var Qk = Gk(43380),
+       hk = Gk(55183),
+       ck = Gk(55189),
+       xk = Gk(55197);
+     const Hk = "uvAttributeDeclaration",
+       Jk = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     Qk.e.IncludesShadersStoreWGSL[Hk] || (Qk.e.IncludesShadersStoreWGSL[Hk] = Jk);
+     const dk = {
+       name: Hk,
+       shader: Jk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L71-L78` → after: `L241-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L241-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L241-L250) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L71-L78)

```diff
-     var oE = XE(54337),
-       JE = XE(2306),
-       TE = XE(4216),
-       yE = XE(1412);
-     const bE = {
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
+     var Zk = Gk(55200),
+       jk = Gk(55205),
+       Mk = Gk(55212),
+       nk = Gk(55216);
+     const ek = "prePassVertexDeclaration",
+       Xk = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELO … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[ek] || (Qk.e.IncludesShadersStoreWGSL[ek] = Xk);
+     const Uk = {
+       name: ek,
+       shader: Xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L80-L330` → after: `L252-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L252-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L252-L381) · [Before (L80-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L80-L330)

```diff
- 
-     function HE(EE) {
-       let {
-         title: mE,
-         typedGems: XE,
-         usagePointsPerGem: OE,
-         topUp: DE,
-         extraButtons: qE,
-         onToppedUp: CE,
-         onNotEnoughGems: IE
-       } = EE;
-       const {
-         t: cE
-       } = (0, lE.F)(), ME = (0, AE.usePremiumCurrencyBalance)(), eE = (0, uE.useRef)(null), [PE, oE] = (0, uE.useState)(null === XE ? null : String(XE)), HE = null !== PE && void 0 !== PE ? PE : String(function(EE) {
-         return Math.max(LE.l, Math.min(100, null !== EE && void 0 !== EE ? EE : 100))
-       }(ME));
- ... (235 more removed lines; see GitHub link above)
+     var gk = Gk(55220);
+     const lk = "samplerVertexDeclaration",
+       pk = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying v_VARYINGNAME_UV: vec2f;\n#endif\n";
+     Qk.e.IncludesShadersStoreWGSL[lk] || (Qk.e.IncludesShadersStoreWGSL[lk] = pk);
+     const qk = {
+         name: lk,
+         shader: pk
+       },
+       Ck = "bumpVertexDeclaration",
+       Rk = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+     Qk.e.IncludesShadersStoreWGSL[Ck] || (Qk.e.IncludesShadersStoreWGSL[Ck] = Rk);
+     const Pk = {
+       name: Ck,
+       shader: Rk
+     };
+     var Lk = Gk(55223),
+ ... (114 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L332-L333` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/384.js#L383) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/384.js#L332-L333)

```diff
-   },
-   65189: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L72) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   65194: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       WorldCodeAiNotEnoughGems: () => cE
+   55290: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragment",
+       ck = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55283: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L64` → after: `L74-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/385.js#L74-L80) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L64)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1530),
-       lE = XE(4636),
-       UE = XE(1991),
-       DE = XE(1859),
-       qE = XE(4216),
-       CE = (XE(65189), XE(1412));
-     const IE = "\0";
- 
-     function cE(EE) {
-       let {
-         gems: mE,
-         onCancel: XE,
-         onGetGems: uE
-       } = EE;
- ... (41 more removed lines; see GitHub link above)
+     var Qk = Gk(43380);
+     const hk = "helperFunctions",
+       ck = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L67` → after: `L83-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L83-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/385.js#L83-L334) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/385.js#L67)

```diff
-   65189: () => {}
+   55238: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "logDepthDeclaration",
+       ck = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55220: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+ ... (236 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/386.js#L4)

```diff
-   65366: (EE, mE, XE) => {
+   55200: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "helperFunctions",
+       ck = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   66281: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/386.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/386.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => lE
+       rgbdDecodePixelShaderWGSL: () => Jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L8-L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/386.js#L21-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/386.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "postprocessVertexShader",
-       pE = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380),
+       hk = Gk(55200);
+     const ck = "rgbdDecodePixelShader",
+       xk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     Qk.e.ShadersStoreWGSL[ck] || (Qk.e.ShadersStoreWGSL[ck] = xk);
+     const Hk = [hk.b];
+     for (const dk of Hk) Qk.e.IncludesShadersStoreWGSL[dk.name] || (Qk.e.IncludesShadersStoreWGSL[dk.name] = dk.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/387.js#L4)

```diff
-   65373: (EE, mE, XE) => {
+   55200: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "helperFunctions",
+       ck = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   66301: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/387.js#L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/387.js#L6)

```diff
-       postprocessVertexShader: () => lE
+       rgbdEncodePixelShaderWGSL: () => Jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L27) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/387.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "postprocessVertexShader",
-       pE = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     var Qk = Gk(43380),
+       hk = Gk(55200);
+     const ck = "rgbdEncodePixelShader",
+       xk = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     Qk.e.ShadersStoreWGSL[ck] || (Qk.e.ShadersStoreWGSL[ck] = xk);
+     const Hk = [hk.b];
+     for (const dk of Hk) Qk.e.IncludesShadersStoreWGSL[dk.name] || (Qk.e.IncludesShadersStoreWGSL[dk.name] = dk.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/388.js#L4-L147) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   65395: (EE, mE, XE) => {
+   55263: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "bakedVertexAnimation",
+       ck = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55212: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
+ ... (128 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/388.js#L149) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/388.js#L6)

```diff
-       lod3DPixelShader: () => lE
+       colorVertexShaderWGSL: () => lk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L11` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/388.js#L151-L167) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/388.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "lod3DPixelShader",
-       pE = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     var Qk = Gk(43380),
+       hk = Gk(55205),
+       ck = Gk(55212),
+       xk = Gk(55223),
+       Hk = Gk(55232),
+       Jk = Gk(55216),
+       dk = Gk(55247),
+       Zk = Gk(55255),
+       jk = Gk(55263),
+       Mk = Gk(55266),
+       nk = Gk(55270),
+       ek = Gk(55272);
+     const Xk = "colorVertexShader",
+       Uk = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
+     Qk.e.ShadersStoreWGSL[Xk] || (Qk.e.ShadersStoreWGSL[Xk] = Uk);
+     const gk = [hk.e, ck.c, xk.c, Hk.d, Jk.e, dk.e, Zk.b, jk.e, Mk.e, nk.c, ek.c];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/389.js#L4-L56) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/389.js#L4)

```diff
-   65403: (EE, mE, XE) => {
+   55290: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "clipPlaneFragment",
+       ck = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Qk.e.IncludesShadersStoreWGSL[hk] || (Qk.e.IncludesShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
+   },
+   55283: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/389.js#L58) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/389.js#L6)

```diff
-       lodCubePixelShader: () => lE
+       colorPixelShaderWGSL: () => jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/389.js#L60-L69) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "lodCubePixelShader",
-       pE = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     var Qk = Gk(43380),
+       hk = Gk(55283),
+       ck = Gk(55287),
+       xk = Gk(55290),
+       Hk = Gk(55292);
+     const Jk = "colorPixelShader",
+       dk = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     Qk.e.ShadersStoreWGSL[Jk] || (Qk.e.ShadersStoreWGSL[Jk] = dk);
+     const Zk = [hk.d, ck.b, xk.b, Hk.d];
+     for (const Mk of Zk) Qk.e.IncludesShadersStoreWGSL[Mk.name] || (Qk.e.IncludesShadersStoreWGSL[Mk.name] = Mk.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/390.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/390.js#L4-L6)

```diff
-   65408: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       lodPixelShader: () => lE
+   55297: (kk, mk, Gk) => {
+     function Qk(kk) {
+       return Math.floor(kk / 8)
+     }
+ 
+     function hk(kk) {
+       return 1 << kk % 8
+     }
+     Gk.d(mk, {
+       OptimizeIndices: () => xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/390.js#L15-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "lodPixelShader",
-       pE = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     class ck {
+       constructor(kk) {
+         this.size = kk, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(kk) {
+         if (kk >= this.size) throw new RangeError("Bit index out of range");
+         const mk = Qk(kk),
+           Gk = hk(kk);
+         return 0 !== (this._byteArray[mk] & Gk)
+       }
+       set(kk, mk) {
+         if (kk >= this.size) throw new RangeError("Bit index out of range");
+         const Gk = Qk(kk),
+           ck = hk(kk);
+         mk ? this._byteArray[Gk] |= ck : this._byteArray[Gk] &= ~ck
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   65410: (EE, mE, XE) => {
+   66085: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/391.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/391.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => lE
+       WorldCodeAiOutOfUsage: () => ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L74) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/391.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "lod3DPixelShader",
-       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(1913),
+       Jk = Gk(2786),
+       dk = Gk(1533),
+       Zk = Gk(1347),
+       jk = Gk(1807),
+       Mk = Gk(54863),
+       nk = Gk(54854),
+       ek = Gk(1958),
+       Xk = Gk(1362),
+       Uk = Gk(4650);
+     const gk = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L76-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/391.js#L76-L186) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/391.js#L13-L14)

```diff
-       name: OE,
-       shader: pE
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function Pk(kk) {
+       let {
+         title: mk,
+         typedGems: Gk,
+         usagePointsPerGem: hk,
+         topUp: Jk,
+         extraButtons: dk,
+         onToppedUp: Zk,
+         onNotEnoughGems: jk
+       } = kk;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L188-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/391.js#L188-L333) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/391.js#L16)

```diff
-   }
+     var Lk = Gk(54920);
+     Gk(66091);
+ 
+     function ik(kk) {
+       var mk, Gk;
+       let {
+         kind: hk,
+         typedGems: nk,
+         onGetHyperRank: ek,
+         onNotEnoughGems: Xk,
+         onUseBotXd: Uk,
+         onAskChatGpt: pk,
+         onAsk: qk
+       } = kk;
+       const {
+         t: Rk
+ ... (130 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   65418: (EE, mE, XE) => {
+   66097: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/392.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => lE
+       WorldCodeAiNotEnoughGems: () => Mk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L64) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/392.js#L8-L14)

```diff
-     var uE = XE(42905);
-     const OE = "lodCubePixelShader",
-       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
-     const lE = {
-       name: OE,
-       shader: pE
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(1424),
+       xk = Gk(4650),
+       Hk = Gk(1913),
+       Jk = Gk(1762),
+       dk = Gk(4204),
+       Zk = (Gk(66091), Gk(1322));
+     const jk = "\0";
+ 
+     function Mk(kk) {
+       let {
+         gems: mk,
+         onCancel: Gk,
+         onGetGems: Qk
+       } = kk;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L16` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/392.js#L66-L67) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/392.js#L16)

```diff
-   }
+   },
+   66091: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/393.js#L4)

```diff
-   65426: (EE, mE, XE) => {
+   66286: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/393.js#L6)

```diff
-       lodPixelShaderWGSL: () => lE
+       postprocessVertexShaderWGSL: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/393.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "lodPixelShader",
-       pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "postprocessVertexShader",
+       ck = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/394.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/394.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50)

#### 1. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/394.js#L4)

```diff
-   65431: (EE, mE, XE) => {
+   66292: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/394.js#L6)

```diff
-       passPixelShaderWGSL: () => lE
+       postprocessVertexShader: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d764c5f3e89002ac6bef9f43c878e13103fd0de2ef333aa4a743dd7186c2da50) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "passPixelShader",
-       pE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "postprocessVertexShader",
+       ck = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/395.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/395.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/395.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/395.js#L4)

```diff
-   65435: (EE, mE, XE) => {
+   66306: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/395.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/395.js#L6)

```diff
-       passPixelShader: () => lE
+       lod3DPixelShader: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4bb2ce64af27b4a964186c86862dfdb971cbe6e4ace980644d5164f701a4fff3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/395.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/395.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "passPixelShader",
-       pE = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "lod3DPixelShader",
+       ck = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/396.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/396.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/396.js#L4)

```diff
-   65439: (EE, mE, XE) => {
+   66308: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/396.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/396.js#L6)

```diff
-       passCubePixelShaderWGSL: () => lE
+       lodCubePixelShader: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-58aed04205322fcdec9248f59ae6a0e9be5cdd3104555a98f96c2485c8c5a7cc) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "passCubePixelShader",
-       pE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "lodCubePixelShader",
+       ck = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/397.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/397.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/397.js#L4)

```diff
-   65442: (EE, mE, XE) => {
+   66310: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/397.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/397.js#L6)

```diff
-       passCubePixelShader: () => lE
+       lodPixelShader: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4a2189f6224cc99f9da4e98d675dfe4bc83865b1e2464d4a497d65f45b31add9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/397.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/397.js#L8-L11)

```diff
-     var uE = XE(42905);
-     const OE = "passCubePixelShader",
-       pE = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
+     var Qk = Gk(43380);
+     const hk = "lodPixelShader",
+       ck = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/398.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/398.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384)

#### 1. `bundles/preprod.bloxd.io/chunks/js/398.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-43358a5aa616ead3c8fbce767411413c26e01f0147e90af22858fe9620d74384) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/398.js#L4-L5)

```diff
-   65460: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   66316: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       lod3DPixelShaderWGSL: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "lod3DPixelShader",
+       ck = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/399.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/399.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4da7f698d792f5db8fff21c7a9c0f8769fc61ae88240e598c5b03de6fbd00bfd) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/399.js#L4-L5)

```diff
-   65469: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   66321: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       lodCubePixelShaderWGSL: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "lodCubePixelShader",
+       ck = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/400.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/400.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/js/400.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cff6ee0479f08fe164d51ddce6a89658c125a4ef39d17ceb80ae30333132ed92) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/400.js#L4-L5)

```diff
-   65472: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   66326: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       lodPixelShaderWGSL: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "lodPixelShader",
+       ck = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/401.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/401.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/401.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-345f8ec425f00901c3da4e5222817e93795bd75b798671c7a09730de12c53bc7) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/401.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/401.js#L4-L5)

```diff
-   65480: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   66333: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       passPixelShaderWGSL: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "passPixelShader",
+       ck = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/402.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/402.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/402.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4845284df164c64589919a07739271b122277f55040aed5c819e511bc491d02d) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/402.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/402.js#L4-L5)

```diff
-   65482: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   66340: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       passPixelShader: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "passPixelShader",
+       ck = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/403.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/403.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959)

#### 1. `bundles/preprod.bloxd.io/chunks/js/403.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-eab9f7faa01015793d74c09031fa5fd6675a3734a043334a586c76564daca959) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/403.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/403.js#L4-L5)

```diff
-   65489: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   66342: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       passCubePixelShaderWGSL: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "passCubePixelShader",
+       ck = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/404.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/404.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915)

#### 1. `bundles/preprod.bloxd.io/chunks/js/404.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8fc95cd4b6e7db38b8188e09c2843e159183bfa9080b51bef9b6b3ae9e499915) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/404.js#L4-L15) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/404.js#L4-L5)

```diff
-   65498: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   66347: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       passCubePixelShader: () => xk
+     });
+     var Qk = Gk(43380);
+     const hk = "passCubePixelShader",
+       ck = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
+     const xk = {
+       name: hk,
+       shader: ck
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/405.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/405.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/405.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930efcb1f6cd60a976ac09912d47dedec93e8041b49a047d6cc02ef0c711daf5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/405.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/405.js#L4-L5)

```diff
-   65505: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   66367: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/406.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222)

#### 1. `bundles/preprod.bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e0660aa72215a3b5dbf7caca48c6c33131f47b8f88a51cc14842146f1b19222) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/406.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/406.js#L4-L5)

```diff
-   65510: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   66370: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/407.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-46ee0cb343147ef9b30f4f63e9e68cd6cbbae4af92409e1e2276691c731c9a3a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/407.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/407.js#L4-L5)

```diff
-   65514: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   66379: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/408.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3b8dd76b81019dd3c3991ff97110c1f32e745e462ce7399f52ed09028740db03) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/408.js#L4-L5)

```diff
-   65523: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   66387: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/409.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d1d987a0299cf3a0f83f0bcdde34a1b413d24168cec41ac6b50ec7c9d269341) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/409.js#L4-L5)

```diff
-   65532: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   66393: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/410.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-368f30fdfbe070d01c13889478e7489d23c5d54682d9152122aa6a563fc31f03) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/410.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   65537: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   66400: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/411.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-77000322dfe4634a087b2ac4db5abd0823fd459483ef944fc544737a80c012d5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/411.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   65546: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66402: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/412.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209)

#### 1. `bundles/preprod.bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d4fa6aaf5eb44742ffa153eff927c6a8bab3554853d98f679a88eb5a9523209) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/412.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   65552: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   66410: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/413.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-32ce3a4ea03ffab8c12b8113c30e4ab242a45d6833c97e2d4d6dfa95b90384b0) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   65561: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   66416: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/414.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-90c7e19a4312d93aa9f49f2d50fe715109e7568822eb9627ee933c540def013f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   65564: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   66421: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/415.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649)

#### 1. `bundles/preprod.bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b930187f8cde4081a310c3ae0e4c6388958f01993697d985d0090c43257a649) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   65569: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   66429: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/416.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e4b4594bc9838149c755bf79ba8d18851dfe99cb0278454ea1542b58e9d8c3b8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   65572: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   66433: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/417.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed)

#### 1. `bundles/preprod.bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223edR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ddad524eb28b1b4d20b815d1bac4a9e62dff4f2d679b24c444176e4b2b2223ed) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   65576: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66442: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/418.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-04a6de9e3669ee7b35ad3c32d4f39e4b9058b6fa192671c8ed5499ae98620d9d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   65580: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66444: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/419.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-af6240a9a19bc20bacea08309271a73350b5058c2e9470a0bdff9aebd68092ec) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   65583: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   66451: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/420.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d36167e4ed34e3551e13b87911ffe5dcb5dd6e7454b4a8ddc613130691e93ff9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   65592: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   66456: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/421.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-06865309a762b14793e79c421ea34dbd2e18dde3a05635e5d6320a3b8845a0cf) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   65600: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   66461: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/422.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6bc48de7e25b05199898a8cc82275748d24777f4cfc1195d791afe7a07f5faad) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   65603: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   66465: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/423.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1d3c5b1c2508fde180e0ec7f5d21e68ae0d7bbefc05973f58b914d08c24cd3d9) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   65607: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   66471: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/424.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-158525fcd1ac18bae79e995ed51db7bdab7ca5ae2637f6b3eea15cd1f98514a6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   65616: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   66480: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/425.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820)

#### 1. `bundles/preprod.bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c8b6df7dadf7fb2b45baf2ad61318c2899183cdba40db8f0376aaf54dcf7820) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   65620: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   66486: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/426.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830)

#### 1. `bundles/preprod.bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1cd2c2fb03c3df5f5a9b27b3fc1cc94c2aad26f20b7f83d7735cb2c05bff6830) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   65626: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   66489: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/427.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6021c3d73876fd753aef01db0a8ede7531fb779796ccc8e00c25f12d8c15af8f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   65633: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   66491: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/428.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9f20d116d55429715db197b37280278660a5e9987f65fa58347ab62fc87fc19b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   65636: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   66493: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/429.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b3aad3ef3c30c0cad59e322edf37768d641f8a28db21acf47cea56f25624c61d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   65640: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   66502: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/430.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d78b6420f554c8af969e3bcb8142dcf8f8e84c8306a0865c5caaf50387b098f8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   65642: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66510: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/431.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e56ddf3f099d51a49912dade02a81727676e6fab2992686280c12c30dc84ab8a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   65650: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66519: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/432.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314)

#### 1. `bundles/preprod.bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-930270f12b4f4f07d9dc676e407fa771b3c802f5685d4a19e50e3ddd52e65314) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   65659: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
+   66523: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/433.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e7da21132104b0a30f9afff77dbb798c3ebe2cb239550a856f8022a5dba25af2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   65664: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
+   66525: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/434.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155)

#### 1. `bundles/preprod.bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be80071dc5732b55a1acf3949fbc48bff02959b23b947910a9b46d1de5f98155) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   65667: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
+   66528: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/435.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a149068250b867b074a6f9988a9ae5916a2f18950d5c0869eb2af2b413451af7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   65671: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
+   66537: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/436.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cb08daba16caee180d9fb0541cd5ff6b428ff7906e3330794b6eece8ec4df9ff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   65673: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
+   66546: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/437.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3024035cd91495a5bbddbe8690ba9e4ccccc027965a19192ef9b429ba00122ca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   65682: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
+   66555: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY/zTqvi/+AAbAx8PKwOfdQQDADbJBJwakkKMAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/438.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/438.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de)

#### 1. `bundles/preprod.bloxd.io/chunks/js/438.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fa50d71d4bef1fad9059295fcf21019185dbb46e2da55efa19b4bc0d42c316de) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/438.js#L4-L5)

```diff
-   65684: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
+   66561: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY6wN1PnPwMDA0Lz+CmO+q/p/BgYGBiYGLAAAwGgF3kpJcUoAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/439.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/439.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/439.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-088e90c8e7cdebcc02c0c8671cff3d02fc6639d27734c616052ac8c6770901d1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/439.js#L4-L5)

```diff
-   65690: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
+   66566: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAACCAYAAABWr4LkAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGvSURBVCiR7dHPS1MBAMDx73ObNffe5nNvG1uONMdwrsiKkJg0M4R+qIc6rQ5BEFQYCdEPWl70YJNcRXmYJK1SEZHGliKIiF6FgdgQi0hhTClR3yoK0rWuHbsGff6Fj/Dke … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/440.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/440.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/440.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3ef038447d6e80bc8cb64ec51a2013552dee3a029c695ab1e01471974f58c8db) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/440.js#L4-L5)

```diff
-   65693: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
+   66574: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAChSURBVDiNY2RgYGCYla7xnwEK0mbeYETnd0UawPkMDAwMZcsvMOa7qqOITdx9k5GJgYqAhYGBgYGbE8USDP63n3+JMoz6LiMEGtZdZkQXm7j7JoYYUYZhiwBs6qjvzS9fv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/441.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/441.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/441.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-858f301088246e5504ce947374f5d67fdf4a210832726449de1015d4c899177a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/441.js#L4-L5)

```diff
-   65696: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
+   66583: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGISURBVGiB7ZgxSgNREIb/WUZtgqcQ0gh23iAH8AAeQdLYWtmJzeIRPICV1d7ALiDCQk4R0mjAZ5OVh6bY3f/fOMh+EF4eJLMz75+ZHZ49XF8mEFzdP9p8NqVslFUtseHLx … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/442.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/442.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/442.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c23fe669c9bb6603a4135515230c08dcbd36411371965764b8b8f21be1b395c8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/442.js#L4-L5)

```diff
-   65699: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   66592: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKEAAACcCAYAAAAXtcvFAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAr4SURBVHic7Z1NaBxHFsffSKPRSLbQYGGjEKS9yCxe2EOCIbAisN6czB7MkiwsOfpkCKwWLyw55JiDCayIA2ZzynEJ+0HIYfEp60BwIBDwwQctSJeVCQjbWSZMLM306GMPU … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/443.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/443.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/443.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-933c2cd60d08b8dee1763635c157e7e6cdd94b6562f5aa7987cfef260722f9e1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/443.js#L4-L5)

```diff
-   65704: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
+   66596: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF8AAAGACAYAAADLU767AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABD7SURBVHic7Z1BiFzHEUBrnBaJRA5aKexFyATpYF2CDgoiNj44hOxNl70IiVyC8CEYg8GwwaBDEJiBBYPBCJ1ELlZgCOSimxfhnBITrFMSmD1ICOlmJI2Iwm7CbqQcdmvo6 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/444.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/444.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/444.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd58d2c1899230f6c032627c6ee3692f8019e717f934aaeb9484132e0e0adeee) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/444.js#L4-L5)

```diff
-   65706: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
+   66598: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABVCAYAAAC/xEFcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAARFSURBVHic7Z3PT9RAFMdfYV1+JIsQEjTiDyKERFGJIdEYYvwHxCM3PZmoiQeNf4DGGzHePBjjiZtc9eLBgxpiOBBClBhXIEhcoyawwIrAqqmH7iztbNtpt9Ppa/s+l5122 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/445.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/445.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809)

#### 1. `bundles/preprod.bloxd.io/chunks/js/445.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-747f314e153000fddae1563a4ecde266654c221b448c176b0cca7902ee42a809) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/445.js#L4-L5)

```diff
-   65713: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
+   66605: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAABQCAYAAAD4K0AmAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALYSURBVHic7du9btswFAXg64IGnHZIhgJpmq0emvRnaTe/R5+hz5S5Y9Y8gzu1HfoTZXA2xynQoSmQxIANqIPB2lYliyJpiUc83xLHIS0GJ1ciKaUjll6+ep3a9BuenoiIi … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/446.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/446.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/446.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-86b30ca91357f6b87411bc12b95c3906936d648ac93c1b184b44c8459ab2834d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/446.js#L4-L5)

```diff
-   65722: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
+   66611: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAzSURBVAiZY7BVFfpvb2//X1OU53+gieR/BgYGBiYmKV0Goa+3GE5NlWB48/Eng6Yoz38ADtwN2A2YEbIAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/447.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/447.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233)

#### 1. `bundles/preprod.bloxd.io/chunks/js/447.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-de0b56a043634d2caf307704d31e12edebc7e9725a40ac58b9d84b3f821ad233) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/447.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/447.js#L4-L5)

```diff
-   65726: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   66614: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEMSURBVHic7doxDgFBFMbxHZaEKDXOoHUFB3BSB1DrtCoH0Eg0QkKEakWxrPFmfbPm/ys3szMvnxfWy7rMaDoe3iz3H89X0/nLzd5Z7m+ZTv8DeaiNBr2O1/rD6RLqaBM6I … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/448.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/448.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444)

#### 1. `bundles/preprod.bloxd.io/chunks/js/448.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a447df9d3299777b81b4ee201a1425bef51249cf59a072ef14b76ef2b15b9444) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/448.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/448.js#L4-L5)

```diff
-   65733: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
+   66618: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfovws/OUJ36jAEAFFIDZYkSkDYAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0.1171,0.50665,-0.3483,0.1171,0.50665,-0.34 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/449.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/449.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/449.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3c6c690c1b6ecaddbd21d567ff40f39b6ef956d8fd298bf870e20171f1fcbeb3) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/449.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/449.js#L4-L5)

```diff
-   65735: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
+   66623: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZY7RVFfr/5sMvBg15XgYAIxsEnz/wS4IAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/450.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/450.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/450.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1946199119ff17230a3cc22adfed68eefa6ddc9d19db5cd5b2eb805a448776bd) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/450.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/450.js#L4-L5)

```diff
-   65737: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   66627: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAvSURBVAiZY3h5YPf/C3Pn/v/w+PF/Bihg/PD48X8BWVmGW6tWMfCLCTI8v/uIAQDQfhMsC1+8ywAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.61541 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/451.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/451.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/451.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-800da354e66b620eaea1bb2fb0514921bba0260b0631e88dc45b4db077b23f2f) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/451.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/451.js#L4-L5)

```diff
-   65739: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
+   66633: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQljcSGxAXsHcDeAcQ5HMsJ7B3AMSRsJNLYsqpYlBpv6pua/2/ZTGdePi/US11mdNrsbpb7z4ej6fzpeuks9/dMp/+BPNRG/UHhtf56KUMdb … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/452.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/452.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/452.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-791a56d32a007b619f8b4a82fc6a84bcb51066375b5876627310168be4cd5d1a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/452.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/452.js#L4-L5)

```diff
-   65744: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
+   66639: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY7w8f/5/MUUZBgAUqwNl1ncXcwAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.70912,1,0,0.70912,1,0,0.70912,1,0,0.79277,0.9 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/453.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/453.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431)

#### 1. `bundles/preprod.bloxd.io/chunks/js/453.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fd412919b1e74c14a243cf161186baba5cebf6fff4595e90ed871e0bc2be1431) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/453.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/453.js#L4-L5)

```diff
-   65752: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
+   66646: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAaSURBVAiZY7i1atX/5xcv/mdgYPj/8sDu/wBgKgsY6yMuIAAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.9375,0.50631,0.361,0.9375,0.50631 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/454.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/454.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539)

#### 1. `bundles/preprod.bloxd.io/chunks/js/454.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4e47280d0e861c30f728569f888fe95c860f1102adcaca924dbd3392560a4539) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/454.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/454.js#L4-L5)

```diff
-   65756: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
+   66648: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/455.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/455.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653)

#### 1. `bundles/preprod.bloxd.io/chunks/js/455.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bda811cfdd20bde9f5dbf12b0bb6cd9d3c5d5f8687ff057ea25db2e3aaaa653) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/455.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/455.js#L4-L5)

```diff
-   65758: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
+   66657: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA8SURBVCiRY2CgK2BE5hjVmvz/9/UfAxM3E8O55jOMGIpgCmAAXSEKMCgy+o8uxkSMm4hSRD0wZIOAKEUAGl0ftSoKsxQAAAAASUVORK5CYII=","alphaCutoff":0.050 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/456.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/456.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/456.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4233ceed83a727b965c177b6128bc66741bf77903f8dfd3444559982dbb751e8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/456.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/456.js#L4-L5)

```diff
-   65765: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
+   66664: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAQCAYAAADESFVDAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAB2SURBVCiRtZAxDsAgDANNVj6DEC9jZ+rel1Won2FNOoEghYqlt0RKbNkKAMCnID4FQcdr56KXr2m0mwuDLCEf13Brgt6t4weqqIeW6l9EwO6fKvo/0ziyBBe9kB1bmOokS … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/457.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/457.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/457.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-228f4b01e138d4f7ea728d2f461d4c55b2fe2a7e891e595402e4afc1c87cee31) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/457.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/457.js#L4-L5)

```diff
-   65771: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAqCAYAAABGB/BgAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAD4SURBVFiF7ZYxDoJAEEXfqpUFBQfgBsbCg1h4GwsLC09CZ4zxGBYWhhtwAAsTqTRY4CBunMJARjH8hsxfwuezf5ZxKNjcdjnAIT8CMHFjALaXGIDzKQUgCCMA4mDttGf1t … [truncated]
+   66672: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/458.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/458.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/458.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-14cb940db7024647fe446fb79d179385985d84fe644a277da6cac28737e69ff1) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/458.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/458.js#L4-L5)

```diff
-   65780: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zi9SgQxFIVv1lFRwUJQ8V3sV/E93MLGKRQWLAdshBXBYn0IrRadVux8EJEFC0HF37HJwN7sbDIzCSSE83XJ3JvMzZmQzBFkycbZRUFEVHz/EhHRuJ8KXfz66 … [truncated]
+   66677: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAQCAYAAADwMZRfAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAC1SURBVDiNzZOxCoMwEIZ/D8GCg4uLbyHBJ3N36t4nC5K36NLFIVCXuw5tQmLFJqVDvyUQuO/yHxcgATUNoqZBPt0d0o9Kjs4i2fTqzpZBNWE+66xaLwi7Z0XZ4iQh9LXtL … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/459.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/459.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/459.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-542a997033b454845a705f2296e97ce2d6d67c68b016edf625c9adbeb567fbb8) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/459.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/459.js#L4-L5)

```diff
-   65788: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYAx1NSAPri6wA/y8MA1sEa4oTj3EEAAAAAS … [truncated]
+   66686: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVCiRxZIxDsIwDEV/LaQgZeAqUdSTde/EzslQVY7SIUMXm4EmSmjcAAtviRT5+3/LBhT82Isfe2n97XCDl6O3O1RvLhwYZAnT9d6sT6LcpRlTi51DX3X4q1Dl5z1G3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/460.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/460.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/460.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d2937849408ab820a5218354d2dee51bc166d94db03ec5d7e3d2581f23b8998d) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/460.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/460.js#L4-L5)

```diff
-   65792: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY4wvV/i/TSCfgUWImyFEto4BACzPBDzVKZ6iAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   66692: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABrCAYAAAD+ZTVwAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAT+SURBVHic7Zw/iBVHHMd/m6ze5faKiF0gBznUJojYSERISJAcoga1D6lsU4igTVKYJo2NqeRKwTJIjMiFEDhFBJsgQqqgIIeFIF5xu3on3rPYN8/d2T8zszszv9+8/X3g8 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/461.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/461.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/461.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a267247a6968701eea0563e644562e72c58056d13646a42689c549d4bbe64aa5) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/461.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/461.js#L4-L5)

```diff
-   65794: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5ScOes/AwMDw/P0NEbR9v7/DAwMDEwMWAAAyvYGLkl26sMAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66698: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEjSURBVFiFY9w0Iek/AwnAr2Ae49lLt3DqMdZTYyTHTCZSNCCDm3cekKsVK2CBMb58/YFXIQ83BwpfXUUBp1q/gnmMZDuEFKChitsRDAwMDLCoM9ZTY9w/N+M/AwMDw+fPv … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/462.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/462.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/462.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-31053ba05893707e9c2c09800802251a20308100c3e54702447f46c0a3cecd82) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/462.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/462.js#L4-L5)

```diff
-   65799: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAACCAYAAADyxTo3AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEuSURBVCiR7dBNK8MBAIDx579mzMbe/pumLdOWvB3cJ0Y5eD24jYNSCq24oNQuLkzZiMvKMqG0ZG2tVtrBWa0WUiQOa4QwL6UYc3VRPoDnGzw/YXktmDcaDNRW1xDdT/KXN … [truncated]
+   66700: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD4AAAA+CAYAAABzwahEAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAG3SURBVGiB7dixTsJAGAfw+0jjZCQNEVYjL4Abq2Fy8A1kcyMObjpoJF3YXOgTsDmy8Ai4yeDiUBYnNQZ9gnOitsfZa88vgr3/b6N3/eBPr98VSGhc3L/K5OvLUT81Xg1D0 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/463.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/463.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364)

#### 1. `bundles/preprod.bloxd.io/chunks/js/463.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-26d835611219405724e477c9fc39d67af0db6afe723d39af9be7a5a05fc2a364) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/463.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/463.js#L4-L5)

```diff
-   65801: EE => {
-     EE.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoqnD+zwAFdR17GdH50suWw/kMDAwMT6MiGUXb+1HEXlcWMjIxUBGwMDAwMCj/eIIiiM7/9/U7UYZR32WEwPPUJEZ0sdeVhRhiRBmGLQKwqaO+N798/ … [truncated]
+   66706: kk => {
+     kk.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAOCAYAAAD9lDaoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVCiRYwgKiv7PAAXIbBoBqlnHGB2T+Z+BgYHh+7dPKBKcXHwMDAwMDEuXTGdkIsYkFpgJ69YtZcTlVqJMop4iFpgv0MMIJk60SUQBAGjCGCvRlcOvAAAAAElFTkSuQ … [truncated]
```
