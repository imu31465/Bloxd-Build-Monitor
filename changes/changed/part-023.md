# Changed — Bundle Modifications Report (Part 023 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `23 / 83` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L485-L486` → after: `L1657-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1657-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1657-L1733) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L485-L486)

```diff
-         set enabled(VV) {
-           this._enabled = VV
+         return !0
+       }
+       _initGLContext() {
+         this._caps = {
+           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
+           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
+           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
+           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
+           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
+           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
+           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
+           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
+           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
+           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
+           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
+           shaderFloatPrecision: 0,
+ ... (61 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L488-L728` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1735-L1738) · [Before (L488-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L488-L728)

```diff
-         getClassName() {
-           return "MaterialStencilState"
-         }
-         copyTo(VV) {
-           kV.b.Clone((() => VV), this)
-         }
-         serialize() {
-           return kV.b.Serialize(this)
-         }
-         parse(VV, XV, PV) {
-           kV.b.Parse((() => this), VV, XV, PV)
-         }
-       }, (() => {
-         const kV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], (0, tV.j)(VV, null, XV, {
-           kind: "getter",
- ... (225 more removed lines; see GitHub link above)
+         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
+         else {
+           const UU = this._gl.getExtension("WEBGL_depth_texture");
+           null != UU && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = UU.UNSIGNED_INT_24_8_WEBGL)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L730-L731` → after: `L1740-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1740-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1740-L1744) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L730-L731)

```diff
-         get blockDirtyMechanism() {
-           return this._blockDirtyMechanism
+         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
+         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
+         else {
+           const UU = this._gl.getExtension("OES_vertex_array_object");
+           null != UU && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = UU.createVertexArrayOES.bind(UU), this._gl.bindVertexArray = UU.bindVertexArrayOES.bind(UU), this._gl.deleteVertexArray = UU.deleteVertexArrayOES.bind(UU))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L733-L734` → after: `L1746-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1746-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1746-L1759) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L733-L734)

```diff
-         set blockDirtyMechanism(VV) {
-           this._blockDirtyMechanism !== VV && (this._blockDirtyMechanism = VV, VV || this.markDirty())
+         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
+         else {
+           const UU = this._gl.getExtension("ANGLE_instanced_arrays");
+           null != UU ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = UU.drawArraysInstancedANGLE.bind(UU), this._gl.drawElementsInstanced = UU.drawElementsInstancedANGLE.bind(UU), this._gl.vertexAttribDivisor = UU.vertexAttribDivisorANGLE.bind(UU)) : this._caps … [truncated]
+         }
+         if (this._gl.getShaderPrecisionFormat) {
+           const UU = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
+             oU = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
+           if (UU && oU && (this._caps.highPrecisionShaderSupported = 0 !== UU.precision && 0 !== oU.precision, this._caps.shaderFloatPrecision = Math.min(UU.precision, oU.precision)), !this._shouldUseHighPrecisionShader) {
+             const UU = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
+               oU = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
+             UU && oU && (this._caps.shaderFloatPrecision = Math.min(UU.precision, oU.precision))
+           }
+           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L736-L741` → after: `L1761-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1761-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1761-L1782) · [Before (L736-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L736-L741)

```diff
-         atomicMaterialsUpdate(VV) {
-           this.blockDirtyMechanism = !0;
-           try {
-             VV(this)
-           } finally {
-             this.blockDirtyMechanism = !1
+         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
+         else {
+           const UU = this._gl.getExtension("EXT_blend_minmax");
+           null != UU && (this._caps.blendMinMax = !0, this._gl.MAX = UU.MAX_EXT, this._gl.MIN = UU.MIN_EXT)
+         }
+         if (!this._caps.supportSRGBBuffers) {
+           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+             SRGB: WebGL2RenderingContext.SRGB,
+             SRGB8: WebGL2RenderingContext.SRGB8,
+             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
+           };
+           else {
+             const UU = this._gl.getExtension("EXT_sRGB");
+             null != UU && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+               SRGB: UU.SRGB_EXT,
+               SRGB8: UU.SRGB_ALPHA_EXT,
+ ... (6 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L744-L745` → after: `L1785-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1785-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1785-L1838) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L744-L745)

```diff
-         get hasRenderTargetTextures() {
-           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
+         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
+         for (let yU = 0; yU < this._maxSimultaneousTextures; yU++) this._nextFreeTextureSlots.push(yU);
+         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+       }
+       _initFeatures() {
+         this._features = {
+           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
+           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
+           supportDepthStencilTexture: 1 !== this._webGLVersion,
+           supportShadowSamplers: 1 !== this._webGLVersion,
+           uniformBufferHardCheckMatrix: !1,
+           allowTexturePrefiltering: 1 !== this._webGLVersion,
+           trackUbosInFrame: !1,
+           checkUbosContentBeforeUpload: !1,
+           supportCSM: 1 !== this._webGLVersion,
+           basisNeedsPOT: 1 === this._webGLVersion,
+ ... (38 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L747-L748` → after: `L1840-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1840-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1840-L1866) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L747-L748)

```diff
-         set onDispose(VV) {
-           this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
+       }
+       extractDriverInfo() {
+         const UU = this.getGlInfo();
+         return UU && UU.renderer ? UU.renderer : ""
+       }
+       getRenderWidth() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
+       }
+       getRenderHeight() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
+       }
+       clear(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const DU = this.stencilStateComposer.useStencilGlobalOnly;
+         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = DU;
+ ... (11 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L750-L751` → after: `L1868-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1868-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1868-L1874) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L750-L751)

```diff
-         get onBindObservable() {
-           return this._onBindObservable || (this._onBindObservable = new IV.b), this._onBindObservable
+         yU && (this.tVU ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), VU |= this._gl.DEPTH_BUFFER_BIT), qU && (this._gl.clearStencil(RU), VU |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(VU)
+       }
+       _clearColorAttachment(UU, oU, yU, qU) {
+         if ((0, KU.i)(yU)) {
+           const yU = (0, KU.m)(qU),
+             RU = yU ? lU._TempClearColorUint32 : lU._TempClearColorInt32;
+           return RU[0] = oU.r, RU[1] = oU.g, RU[2] = oU.b, RU[3] = oU.a, void(yU ? this._gl.clearBufferuiv(this._gl.COLOR, UU, RU) : this._gl.clearBufferiv(this._gl.COLOR, UU, RU))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L753-L754` → after: `L1876-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1876-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1876-L1902) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L753-L754)

```diff
-         set onBind(VV) {
-           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(VV)
+         lU._TempClearColorFloat32[0] = oU.r, lU._TempClearColorFloat32[1] = oU.g, lU._TempClearColorFloat32[2] = oU.b, lU._TempClearColorFloat32[3] = oU.a, this._gl.clearBufferfv(this._gl.COLOR, UU, lU._TempClearColorFloat32)
+       }
+       _viewport(UU, oU, yU, qU) {
+         UU === this._viewportCached.x && oU === this._viewportCached.y && yU === this._viewportCached.z && qU === this._viewportCached.w || (this._viewportCached.x = UU, this._viewportCached.y = oU, this._viewportCached.z = yU, this._viewportCached.w = qU, this._gl.viewport(UU, o … [truncated]
+       }
+       QT() {
+         super.QT(), this._badOS && this.flushFramebuffer()
+       }
+       get performanceMonitor() {
+         throw new Error("Not Supported by ThinEngine")
+       }
+       bindFramebuffer(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0,
+           RU = arguments.length > 4 ? arguments[4] : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L756-L757` → after: `L1904-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1904-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1904-L1987) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L756-L757)

```diff
-         get onUnBindObservable() {
-           return this._onUnBindObservable || (this._onUnBindObservable = new IV.b), this._onUnBindObservable
+         MU._MSAAFramebuffer && this._bindUnboundFramebuffer(MU._MSAAFramebuffer), this._cachedViewport && !RU ? this.setViewport(this._cachedViewport, yU, qU) : (yU || (yU = UU.width, DU && (yU /= Math.pow(2, DU))), qU || (qU = UU.height, DU && (qU /= Math.pow(2, DU))), this._vie … [truncated]
+       }
+       setStateCullFaceType(UU, oU) {
+         const yU = this.cullBackFaces ?? UU ?? 1 ? this._gl.BACK : this._gl.FRONT;
+         (this._depthCullingState.cullFace !== yU || oU) && (this._depthCullingState.cullFace = yU)
+       }
+       setState(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           RU = arguments.length > 4 ? arguments[4] : void 0,
+           DU = arguments.length > 5 ? arguments[5] : void 0,
+           VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         (this._depthCullingState.cull !== UU || yU) && (this._depthCullingState.cull = UU), this.setStateCullFaceType(RU, yU), this.setZOffset(oU), this.setZOffsetUnits(VU);
+         const kU = qU ? this._gl.CW : this._gl.CCW;
+         (this._depthCullingState.frontFace !== kU || yU) && (this._depthCullingState.frontFace = kU), this._stencilStateComposer.stencilMaterial = DU
+ ... (68 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L759-L760` → after: `L1989-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1989-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L1989-L2029) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L759-L760)

```diff
-         get onEffectCreatedObservable() {
-           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new IV.b), this._onEffectCreatedObservable
+         return new Uint16Array(UU)
+       }
+       bindArrayBuffer(UU) {
+         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(UU, this._gl.ARRAY_BUFFER)
+       }
+       bindUniformBlock(UU, oU, yU) {
+         const qU = UU.program,
+           RU = this._gl.getUniformBlockIndex(qU, oU);
+         this._gl.uniformBlockBinding(qU, RU, yU)
+       }
+       bindIndexBuffer(UU) {
+         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(UU, this._gl.ELEMENT_ARRAY_BUFFER)
+       }
+       _bindBuffer(UU, oU) {
+         (this._vaoRecordInProgress || this._currentBoundBuffer[oU] !== UU) && (this._gl.bindBuffer(oU, UU ? UU.underlyingResource : null), this._currentBoundBuffer[oU] = UU)
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L762-L763` → after: `L2031-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2031-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2031-L2050) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L762-L763)

```diff
-         set alphaMode(VV) {
-           this._alphaMode[0] = VV
+       }
+       recordVertexArrayObject(UU, oU, yU, qU) {
+         const RU = this._gl.createVertexArray();
+         if (!RU) throw new Error("Unable to create VAO");
+         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(RU), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(UU, yU, qU), this.bindIndexBuffer(oU), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), RU
+       }
+       bindVertexArrayObject(UU, oU) {
+         this._cachedVertexArrayObject !== UU && (this._cachedVertexArrayObject = UU, this._gl.bindVertexArray(UU), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != oU && oU.is32Bits, this._mustWipeVertexAttributes = !0)
+       }
+       bindBuffersDirectly(UU, oU, yU, qU, RU) {
+         if (this._cachedVertexBuffers !== UU || this._cachedEffectForVertexBuffers !== RU) {
+           this._cachedVertexBuffers = UU, this._cachedEffectForVertexBuffers = RU;
+           const oU = RU.getAttributesCount();
+           this._unbindVertexArrayObject(), this.unbindAllAttributes();
+           let DU = 0;
+           for (let VU = 0; VU < oU; VU++)
+ ... (4 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L765-L766` → after: `L2052-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2052-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2052-L2066) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L765-L766)

```diff
-         get alphaMode() {
-           return this._alphaMode[0]
+         this._bindIndexBufferWithCache(oU)
+       }
+       _unbindVertexArrayObject() {
+         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       }
+       bindBuffers(UU, oU, yU, qU) {
+         this._cachedVertexBuffers === UU && this._cachedEffectForVertexBuffers === yU || (this._cachedVertexBuffers = UU, this._cachedEffectForVertexBuffers = yU, this._bindVertexBuffersAttributes(UU, yU, qU)), this._bindIndexBufferWithCache(oU)
+       }
+       unbindInstanceAttributes() {
+         let UU;
+         for (let oU = 0, yU = this._currentInstanceLocations.length; oU < yU; oU++) {
+           const yU = this._currentInstanceBuffers[oU];
+           UU != yU && yU.references && (UU = yU, this.bindArrayBuffer(yU));
+           const qU = this._currentInstanceLocations[oU];
+           this._gl.vertexAttribDivisor(qU, 0)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L768-L769` → after: `L2068-L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2068-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2068-L2097) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L768-L769)

```diff
-         get alphaModes() {
-           return this._alphaMode
+         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       }
+       releaseVertexArrayObject(UU) {
+         this._gl.deleteVertexArray(UU)
+       }
+       _releaseBuffer(UU) {
+         return UU.references--, 0 === UU.references && (this._deleteBuffer(UU), !0)
+       }
+       _deleteBuffer(UU) {
+         this._gl.deleteBuffer(UU.underlyingResource)
+       }
+       updateAndBindInstancesBuffer(UU, oU, yU) {
+         if (this.bindArrayBuffer(UU), oU && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, oU), void 0 !== yU[0].index) this.bindInstancesBuffer(UU, yU, !0);
+         else
+           for (let qU = 0; qU < 4; qU++) {
+             const oU = yU[qU];
+ ... (14 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L771-L773` → after: `L2099-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2099-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2099-L2152) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L771-L773)

```diff
-         setAlphaMode(XV) {
-           let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           this._alphaMode[PV] !== XV && (this._alphaMode[PV] = XV, this.NtV(VV.TextureDirtyFlag))
+       }
+       disableInstanceAttributeByName(UU) {
+         if (!this._currentEffect) return;
+         const oU = this._currentEffect.getAttributeLocationByName(UU);
+         this.disableInstanceAttribute(oU)
+       }
+       disableInstanceAttribute(UU) {
+         let oU, yU = !1;
+         for (; - 1 !== (oU = this._currentInstanceLocations.indexOf(UU));) this._currentInstanceLocations.splice(oU, 1), this._currentInstanceBuffers.splice(oU, 1), yU = !0;
+         yU && (this._gl.vertexAttribDivisor(UU, 0), this.disableAttributeByIndex(UU))
+       }
+       disableAttributeByIndex(UU) {
+         this._gl.disableVertexAttribArray(UU), this._vertexAttribArraysEnabled[UU] = !1, this._currentBufferPointers[UU].active = !1
+       }
+       draw(UU, oU, yU, qU) {
+         this.drawElementsType(UU ? 0 : 1, oU, yU, qU)
+ ... (38 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L775-L776` → after: `L2154-L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2154-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2154-L2203) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L775-L776)

```diff
-         set needDepthPrePass(VV) {
-           this._needDepthPrePass !== VV && (this._needDepthPrePass = VV, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
+       }
+       _releaseEffect(UU) {
+         this._compiledEffects[UU._key] && delete this._compiledEffects[UU._key];
+         const oU = UU.getPipelineContext();
+         oU && this._deletePipelineContext(oU)
+       }
+       _deletePipelineContext(UU) {
+         const oU = UU;
+         oU && oU.program && (oU.program.__SPECTOR_rebuildProgram = null, (0, wU.j)(oU), this._gl && (this._currentProgram === oU.program && this._setProgram(null), this._gl.deleteProgram(oU.program)))
+       }
+       _getGlobalDefines(UU) {
+         return (0, CU.g)(UU, this.isNDCHalfZRange, this.tVU, this.useExactSrgbConversions)
+       }
+       createEffect(UU, oU, yU, DU, VU, kU, MU, ZU, nU) {
+         let TU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           hU = arguments.length > 10 ? arguments[10] : void 0;
+ ... (34 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L778-L779` → after: `L2205-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2205-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2205-L2239) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L778-L779)

```diff
-         get needDepthPrePass() {
-           return this._needDepthPrePass
+         const oU = (0, RU.p)(this._gl, UU);
+         return oU.engine = this, oU
+       }
+       createMaterialContext() {}
+       createDrawContext() {}
+       _finalizePipelineContext(UU) {
+         return (0, RU.i)(UU, this._gl, this.validateShaderPrograms)
+       }
+       _preparePipelineContextAsync(UU, oU, yU, qU, DU, VU, kU, MU, ZU, nU, TU) {
+         const hU = (0, RU.A)(this._gl);
+         return hU._contextWasLost = this._contextWasLost, hU.validateShaderPrograms = this.validateShaderPrograms, hU._createShaderProgramInjection = this._createShaderProgram.bind(this), hU.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), hU.createShader … [truncated]
+       }
+       _createShaderProgram(UU, oU, yU, qU) {
+         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         return (0, RU.d)(UU, oU, yU, qU, DU)
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L781` → after: `L2241-L3682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2241-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L2241-L3682) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L781)

```diff
-         get isPrePassCapable() {
+         return yU
+       }
+       enableEffect(UU) {
+         (UU = null !== UU && (0, VU.b)(UU) ? UU.effect : UU) && UU !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(UU), this._currentEffect = UU, UU.onBind && UU.onBind(UU), UU._onBindObservable && UU._onBindObservable.notifyObse … [truncated]
+       }
+       setInt(UU, oU) {
+         return !!UU && (this._gl.uniform1i(UU, oU), !0)
+       }
+       setInt2(UU, oU, yU) {
+         return !!UU && (this._gl.uniform2i(UU, oU, yU), !0)
+       }
+       setInt3(UU, oU, yU, qU) {
+         return !!UU && (this._gl.uniform3i(UU, oU, yU, qU), !0)
+       }
+       setInt4(UU, oU, yU, qU, RU) {
+         return !!UU && (this._gl.uniform4i(UU, oU, yU, qU, RU), !0)
+ ... (1426 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L784-L785` → after: `L3685-L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L3685-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L3685-L5665) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L784-L785)

```diff
-         set fogEnabled(XV) {
-           this._fogEnabled !== XV && (this._fogEnabled = XV, this.NtV(VV.MiscDirtyFlag))
+       }
+       _isReadyInternal() {
+         return !!this._engine.FQ || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+       }
+       Ep() {
+         return this._engine
+       }
+       getPipelineContext() {
+         return this._pipelineContext
+       }
+       getAttributesNames() {
+         return this._attributesNames
+       }
+       getAttributeLocation(UU) {
+         return this._attributes[UU]
+       }
+ ... (1965 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L788` → after: `L5667-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5667-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5667-L5794) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L788)

```diff
-         get fogEnabled() {
-           return this._fogEnabled
+         return !1
+       }
+       has(UU) {
+         return void 0 !== this._uniformLocations[UU]
+       }
+       dispose() {
+         if (this._noUBO) return;
+         const UU = this._engine._uniformBuffers,
+           oU = UU.indexOf(this);
+         if (-1 !== oU && (UU[oU] = UU[UU.length - 1], UU.pop()), this._trackUBOsInFrame && this._buffers) {
+           this._resetOwnerSlots();
+           for (let UU = 0; UU < this._buffers.length; ++UU) {
+             const oU = this._buffers[UU][0];
+             this._engine._releaseBuffer(oU)
+           }
+           this._buffers = [], this._buffer = null, this._bufferIndex = -1
+ ... (112 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L790-L796` → after: `L5796-L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5796-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5796-L5871) · [Before (L790-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L790-L796)

```diff
-         get wireframe() {
-           switch (this._fillMode) {
-             case VV.WireFrameFillMode:
-             case VV.LineListDrawMode:
-             case VV.LineLoopDrawMode:
-             case VV.LineStripDrawMode:
-               return !0
+       }(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function VU(UU) {
+       return RU(0, UU)
+     }
+ 
+     function kU(UU) {
+       return RU(1, UU)
+     }
+ 
+     function MU(UU) {
+       return RU(2, UU)
+     }
+ 
+     function ZU(UU) {
+ ... (60 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L800-L801` → after: `L5874-L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5874-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5874-L5921) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L800-L801)

```diff
-         set wireframe(XV) {
-           this.fillMode = XV ? VV.WireFrameFillMode : VV.TriangleFillMode
+       }
+     }
+     KU.filter = function(UU) {
+       return (oU, yU) => wU(oU, yU, ((oU, yU) => function() {
+         for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+         return UU(...RU) ? oU(...RU) : yU.apply(this, RU)
+       }))
+     }
+   },
+   43411: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU
+     });
+     var qU = yU(43262),
+       RU = yU(43416),
+       DU = yU(40088),
+ ... (32 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L803-L807` → after: `L5923-L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5923-L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5923-L5932) · [Before (L803-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L807)

```diff
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case VV.PointFillMode:
-             case VV.PointListDrawMode:
-               return !0
+       }
+       return DU
+     };
+     class ZU {
+       static AppendSerializedAnimations(UU, oU) {
+         if (UU.animations) {
+           oU.animations = [];
+           for (let yU = 0; yU < UU.animations.length; yU++) {
+             const qU = UU.animations[yU];
+             oU.animations.push(qU.serialize())
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L889-L964` → after: `L5935-L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5935-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5935-L5965) · [Before (L889-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L889-L964)

```diff
-         get _hasTransparencyMode() {
-           return null != this._transparencyMode
-         }
-         get _transparencyModeIsBlend() {
-           return this._transparencyMode === VV.MATERIAL_ALPHABLEND || this._transparencyMode === VV.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _transparencyModeIsTest() {
-           return this._transparencyMode === VV.MATERIAL_ALPHATEST || this._transparencyMode === VV.MATERIAL_ALPHATESTANDBLEND
-         }
-         get _disableAlphaBlending() {
-           return this._transparencyMode === VV.MATERIAL_OPAQUE || this._transparencyMode === VV.MATERIAL_ALPHATEST
-         }
-         needAlphaBlending() {
-           return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
-         }
-         needAlphaBlendingForMesh(VV) {
- ... (60 more removed lines; see GitHub link above)
+       }
+       static Serialize(UU, oU) {
+         oU || (oU = {}), RU.e && (oU.tags = RU.e.GetTags(UU));
+         const yU = (0, kU.d)(UU);
+         for (const qU in yU) {
+           const RU = yU[qU],
+             DU = RU.sourceName || qU,
+             VU = RU.type,
+             kU = UU[qU];
+           if (void 0 !== kU && null !== kU && ("uniqueId" !== qU || ZU.AllowLoadingUniqueId)) switch (VU) {
+             case 0:
+               Array.isArray(kU) ? oU[DU] = kU.slice() : oU[DU] = kU;
+               break;
+             case 1:
+             case 3:
+             case 7:
+ ... (15 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L967-L972` → after: `L5968-L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L5968-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L5968-L6021) · [Before (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L967-L972)

```diff
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.QL().setDepthFunction(this._cachedDepthFunctionState)
-           }
-           if (this.disableDepthWrite) {
-             this._scene.QL().setDepthWrite(this._cachedDepthWriteState)
+         return oU
+       }
+       static ParseProperties(UU, oU, yU, qU) {
+         qU || (qU = "");
+         const RU = (0, kU.d)(oU);
+         for (const kU in RU) {
+           const MU = RU[kU],
+             nU = UU[MU.sourceName || kU],
+             TU = MU.type;
+           if (void 0 !== nU && null !== nU && ("uniqueId" !== kU || ZU.AllowLoadingUniqueId)) {
+             const UU = oU;
+             switch (TU) {
+               case 0:
+                 UU[kU] = nU;
+                 break;
+               case 1:
+ ... (38 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L974-L975` → after: `L6023-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6023-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6023-L6162) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L974-L975)

```diff
-           if (this.disableColorWrite) {
-             this._scene.QL().setColorWrite(this._cachedColorWriteState)
+         }
+       }
+       static Parse(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const DU = UU();
+         return RU.e && RU.e.AddTagsTo(DU, oU.tags), ZU.ParseProperties(oU, DU, yU, qU), DU
+       }
+       static Clone(UU, oU) {
+         return MU(UU, oU, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       }
+       static Instanciate(UU, oU) {
+         return MU(UU, oU, !0)
+       }
+     }
+     ZU.AllowLoadingUniqueId = !1, ZU._ImageProcessingConfigurationParser = UU => {
+       throw (0, qU.k)("ImageProcessingConfiguration")
+ ... (124 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L978-L979` → after: `L6165-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6165-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6165-L6223) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L978-L979)

```diff
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
+       }
+     }
+   },
+   43416: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => RU
+     });
+     class qU {
+       static Eval(UU, oU) {
+         return "true" === (UU = UU.match(/\([^()]*\)/g) ? UU.replace(/\([^()]*\)/g, (UU => (UU = UU.slice(1, UU.length - 1), qU._HandleParenthesisContent(UU, oU)))) : qU._HandleParenthesisContent(UU, oU)) || "false" !== UU && qU.Eval(UU, oU)
+       }
+       static _HandleParenthesisContent(UU, oU) {
+         let yU;
+         oU = oU || (UU => "true" === UU);
+         const RU = UU.split("||");
+         for (const DU in RU)
+ ... (43 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L981-L982` → after: `L6225-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6225-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6225-L6273) · [Before (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L981-L982)

```diff
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
+         return UU._tags
+       }
+       static AddTagsTo(UU, oU) {
+         if (!oU) return;
+         if ("string" !== typeof oU) return;
+         const yU = oU.split(" ");
+         for (const qU of yU) RU._AddTagTo(UU, qU)
+       }
+       static _AddTagTo(UU, oU) {
+         "" !== (oU = oU.trim()) && "true" !== oU && "false" !== oU && (oU.match(/[\s]/) || oU.match(/^([!]|([|]|[&]){2})/) || (RU.EnableFor(UU), UU._tags[oU] = !0))
+       }
+       static RemoveTagsFrom(UU, oU) {
+         if (!RU.HasTags(UU)) return;
+         const yU = oU.split(" ");
+         for (const qU in yU) RU._RemoveTagFrom(UU, yU[qU])
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L984-L985` → after: `L6275-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6275-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6275-L6313) · [Before (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L984-L985)

```diff
-         hasTexture(VV) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = VV, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
+         return oU
+       }
+       _rebuild() {
+         const UU = this._vertexBuffers[qU.n.PositionKind];
+         UU && (UU._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const yU = this._scene.activeCamera;
+         return !!yU && (oU = oU || this._getActivePostProcesses(yU._postProcesses), !(!oU || 0 === oU.length || !this._scene.postProcessesEnabled) && (oU[0].activate(yU, UU, null !== oU && void 0 !== oU), !0))
+       }
+       directRender(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (23 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L987-L988` → after: `L6315-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6315-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6315-L6400) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L987-L988)

```diff
-         clone(VV) {
-           return null
+         VU.setDepthBuffer(!0), VU.setDepthWrite(!0), VU.setAlphaMode(0)
+       }
+       dispose() {
+         const UU = this._vertexBuffers[qU.n.PositionKind];
+         UU && (UU.dispose(), this._vertexBuffers[qU.n.PositionKind] = null), this._indexBuffer && (this._scene.Ep()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+       }
+     }
+   },
+   43550: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU
+     });
+     var qU = yU(43497),
+       RU = yU(39975);
+     const DU = [],
+       VU = [];
+ ... (70 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L990-L995` → after: `L6402-L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6402-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6402-L6414) · [Before (L990-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L990-L995)

```diff
-         _clonePlugins(XV, PV) {
-           const tV = {};
-           if (this._serializePlugins(tV), VV._ParsePlugins(tV, XV, this._scene, PV), this.pluginManager)
-             for (const VV of this.pluginManager._plugins) {
-               const PV = XV.pluginManager.getPlugin(VV.name);
-               PV && VV.copyTo(PV)
+       }
+       static _DrawSorted(UU, oU, yU, qU) {
+         let RU;
+         const DU = UU[0].getMesh().iW();
+         for (let VU = 0; VU < oU; VU++) {
+           if (RU = UU[VU], DU._activeMeshesFrozenButKeepClipping && !RU.isInFrustum(DU._frustumPlanes)) continue;
+           let oU = !1;
+           if (yU) {
+             const UU = RU.om();
+             if (UU && UU.needDepthPrePass && !qU) {
+               oU = !0;
+               const yU = UU.iW().Ep();
+               yU.setColorWrite(!1), yU.setAlphaMode(0), RU.render(!1), yU.setColorWrite(!0)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L998-L1003` → after: `L6420-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6420-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6420-L6430) · [Before (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L998-L1003)

```diff
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const VV = [];
-             for (const XV in this.meshMap) {
-               const PV = this.meshMap[XV];
-               PV && VV.push(PV)
+       }
+       static _StableSort(UU, oU, yU) {
+         for (let qU = 0; qU < oU; qU += 16) {
+           const RU = Math.min(qU + 16, oU);
+           for (let oU = qU + 1; oU < RU; oU++) {
+             const RU = UU[oU];
+             let DU = qU,
+               VU = oU;
+             for (; DU < VU;) {
+               const oU = DU + VU >>> 1;
+               yU(RU, UU[oU]) < 0 ? VU = oU : DU = oU + 1
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1005` → after: `L6432-L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6432-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6432-L6433) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1005)

```diff
-             return VV
+             for (let yU = oU; yU > DU; yU--) UU[yU] = UU[yU - 1];
+             UU[DU] = RU
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1043-L1060` → after: `L6436-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6436-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6436-L6451) · [Before (L1043-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1043-L1060)

```diff
-         NtV(XV) {
-           this.xJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (VV._DirtyCallbackArray.length = 0, XV & VV.ImageProcessingDirtyFlag && VV._DirtyCallbackArray.push(VV._ImageProcessingDirtyCallBack), XV & VV.TextureDirtyFlag && VV._DirtyCallbackArray.push(VV._Textu … [truncated]
-         }
-         resetDrawCache() {
-           const VV = this.xJ().meshes;
-           for (const XV of VV)
-             if (XV.YF)
-               for (const VV of XV.YF) VV.NL() === this && VV.resetDrawCache()
-         }
-         _markAllSubMeshesAsDirty(VV) {
-           const XV = this.xJ();
-           if (XV.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const PV = XV.meshes;
-           for (const tV of PV)
-             if (tV.YF)
-               for (const PV of tV.YF) {
- ... (2 more removed lines; see GitHub link above)
+         if (!(oU <= 16)) {
+           MU(DU, oU);
+           try {
+             let qU = UU,
+               RU = DU;
+             for (let UU = 16; UU < oU; UU *= 2) {
+               for (let VU = 0; VU < oU; VU += 2 * UU) {
+                 const DU = Math.min(VU + UU, oU),
+                   kU = Math.min(VU + 2 * UU, oU);
+                 let MU = VU,
+                   ZU = DU,
+                   nU = VU;
+                 if (DU < kU && yU(qU[DU], qU[DU - 1]) < 0)
+                   for (; MU < DU && ZU < kU;) RU[nU++] = yU(qU[ZU], qU[MU]) < 0 ? qU[ZU++] : qU[MU++];
+                 for (; MU < DU;) RU[nU++] = qU[MU++];
+                 for (; ZU < kU;) RU[nU++] = qU[ZU++]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1063-L1072` → after: `L6462-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6462-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6462-L6503) · [Before (L1063-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1063-L1072)

```diff
-         _markScenePrePassDirty() {
-           if (this.xJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const VV = this.xJ().enablePrePassRenderer();
-           VV && VV.NtV()
-         }
-         _markAllSubMeshesAsAllDirty() {
-           this._markAllSubMeshesAsDirty(VV._AllDirtyCallBack)
-         }
-         _markAllSubMeshesAsImageProcessingDirty() {
-           this._markAllSubMeshesAsDirty(VV._ImageProcessingDirtyCallBack)
+       }
+       static defaultTransparentSortCompare(UU, oU) {
+         return UU._alphaIndex > oU._alphaIndex ? 1 : UU._alphaIndex < oU._alphaIndex ? -1 : ZU.backToFrontSortCompare(UU, oU)
+       }
+       static backToFrontSortCompare(UU, oU) {
+         return UU._distanceToCamera < oU._distanceToCamera ? 1 : UU._distanceToCamera > oU._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(UU, oU) {
+         return UU._distanceToCamera < oU._distanceToCamera ? -1 : UU._distanceToCamera > oU._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(UU, oU) {
+         const yU = UU.getMesh(),
+           qU = oU.getMesh();
+         return yU.material && qU.material ? yU.material.uniqueId - qU.material.uniqueId : yU.uniqueId - qU.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1074-L1075` → after: `L6505-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6505-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6505-L6513) · [Before (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1074-L1075)

```diff
-         _markAllSubMeshesAsTexturesDirty() {
-           this._markAllSubMeshesAsDirty(VV._TextureDirtyCallBack)
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const UU = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let oU = 0; oU < this._spriteManagers.length; oU++) {
+           const yU = this._spriteManagers.data[oU];
+           0 !== (UU && UU.layerMask & yU.layerMask) && yU.render()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1077-L1078` → after: `L6515-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6515-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6515-L6599) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1077-L1078)

```diff
-         _markAllSubMeshesAsFresnelDirty() {
-           this._markAllSubMeshesAsDirty(VV._FresnelDirtyCallBack)
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     ZU._ZeroVector = RU.q.Zero()
+   },
+   43543: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
+     });
+     var qU = yU(43550);
+     class RU {}
+     class DU {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(UU) {
+ ... (69 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1080-L1081` → after: `L6601-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6601-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6601-L6622) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1080-L1081)

```diff
-         _markAllSubMeshesAsFresnelAndMiscDirty() {
-           this._markAllSubMeshesAsDirty(VV._FresnelAndMiscDirtyCallBack)
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = DU.MIN_RENDERINGGROUPS; UU < DU.MAX_RENDERINGGROUPS; UU++) {
+             const oU = this._renderingGroups[UU];
+             oU && oU.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = DU.MIN_RENDERINGGROUPS; UU < DU.MAX_RENDERINGGROUPS; UU++) {
+             const oU = this._renderingGroups[UU];
+             oU && oU.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (6 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1083-L1084` → after: `L6624-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6624-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6624-L6643) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1083-L1084)

```diff
-         _markAllSubMeshesAsLightsDirty() {
-           this._markAllSubMeshesAsDirty(VV._LightsDirtyCallBack)
+       }
+       _prepareRenderingGroup(UU) {
+         void 0 === this._renderingGroups[UU] && (this._renderingGroups[UU] = new qU.b(UU, this._scene, this._customOpaqueSortCompareFn[UU], this._customAlphaTestSortCompareFn[UU], this._customTransparentSortCompareFn[UU]), this._renderingGroups[UU].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchSprites(UU))
+       }
+       dispatchParticles(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchParticles(UU))
+       }
+       dispatch(UU, oU, yU) {
+         void 0 === oU && (oU = UU.getMesh()), this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(oU.renderingGroupId).dispatch(UU, oU, yU))
+       }
+       setRenderingOrder(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1086-L1087` → after: `L6645-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6645-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6645-L6652) · [Before (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1086-L1087)

```diff
-         _markAllSubMeshesAsAttributesDirty() {
-           this._markAllSubMeshesAsDirty(VV._AttributeDirtyCallBack)
+       }
+       setRenderingAutoClearDepthStencil(UU, oU) {
+         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[UU] = {
+           autoClear: oU,
+           depth: yU,
+           stencil: qU
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1089-L1090` → after: `L6654-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6654-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6654-L6705) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1089-L1090)

```diff
-         _markAllSubMeshesAsMiscDirty() {
-           this._markAllSubMeshesAsDirty(VV._MiscDirtyCallBack)
+       }
+       getAutoClearDepthStencilSetup(UU) {
+         return this._autoClearDepthStencil[UU]
+       }
+     }
+     DU.MAX_RENDERINGGROUPS = 4, DU.MIN_RENDERINGGROUPS = 0, DU.AUTOCLEAR = !0
+   },
+   43293: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU
+     });
+     class qU {
+       constructor(UU) {
+         this._supportBlendParametersPerTarget = UU, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+ ... (36 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1092-L1093` → after: `L6707-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6707-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6707-L6713) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1092-L1093)

```diff
-         _markAllSubMeshesAsPrePassDirty() {
-           this._markAllSubMeshesAsDirty(VV._PrePassDirtyCallBack)
+         const qU = UU;
+         if (this._isAlphaBlendDirty) {
+           for (let RU = 0; RU < oU; RU++) {
+             const oU = RU < this._numTargetEnabled ? RU : 0;
+             this._alphaBlend[oU] && 0 === (yU & 1 << RU) ? qU.enableIndexed(UU.BLEND, RU) : qU.disableIndexed(UU.BLEND, RU)
+           }
+           this._isAlphaBlendDirty = !1
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1095-L1096` → after: `L6715-L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6715-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6715-L6720) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1095-L1096)

```diff
-         _markAllSubMeshesAsTexturesAndMiscDirty() {
-           this._markAllSubMeshesAsDirty(VV._TextureAndMiscDirtyCallBack)
+         if (this._isBlendFunctionParametersDirty) {
+           for (let UU = 0; UU < oU; UU++) {
+             const oU = UU < this._numTargetEnabled ? 4 * UU : 0;
+             qU.blendFuncSeparateIndexed(UU, this._blendFunctionParameters[oU + 0], this._blendFunctionParameters[oU + 1], this._blendFunctionParameters[oU + 2], this._blendFunctionParameters[oU + 3])
+           }
+           this._isBlendFunctionParametersDirty = !1
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1098-L1106` → after: `L6722-L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6722-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6722-L6725) · [Before (L1098-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1098-L1106)

```diff
-         _checkScenePerformancePriority() {
-           if (0 !== this._scene.performancePriority) {
-             this.checkReadyOnlyOnce = !0;
-             const VV = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
-               this.checkReadyOnlyOnce = !1
-             }));
-             this.HJ.add((() => {
-               this._scene.onScenePerformancePriorityChangedObservable.remove(VV)
-             }))
+         if (this._isBlendEquationParametersDirty) {
+           for (let UU = 0; UU < oU; UU++) {
+             const oU = UU < this._numTargetEnabled ? 2 * UU : 0;
+             qU.blendEquationSeparateIndexed(UU, this._blendEquationParameters[oU + 0], this._blendEquationParameters[oU + 1])
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1109-L1110` → after: `L6729-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6729-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6729-L6794) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1109-L1110)

```diff
-         setPrePassRenderer(VV) {
-           return !1
+       }
+       setAlphaMode(UU, oU) {
+         let yU = 32774;
+         switch (UU) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, oU);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, oU);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, oU);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1112-L1144` → after: `L6796-L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6796-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6796-L6860) · [Before (L1112-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1112-L1144)

```diff
-         dispose(VV, XV, PV) {
-           const tV = this.xJ();
-           if (tV.stopAnimation(this), tV.freeProcessedMaterials(), tV.removeMaterial(this), this._eventInfo.forceDisposeTextures = XV, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const VV = this._parentContainer.materials.indexOf(this);
-             VV > -1 && this._parentContainer.materials.splice(VV, 1), this._parentContainer = null
-           }
-           if (!0 !== PV)
-             if (this.meshMap)
-               for (const pV in this.meshMap) {
-                 const VV = this.meshMap[pV];
-                 this._disposeMeshResources(VV)
-               } else {
-                 const VV = tV.meshes;
-                 for (const XV of VV) this._disposeMeshResources(XV)
-               }
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.HJ.notifyObservers(this), this.HJ.clear(), this._onBindObservable && this._onBind … [truncated]
- ... (17 more removed lines; see GitHub link above)
+         this.setAlphaEquationParameters(yU, yU, oU)
+       }
+     }
+   },
+   43567: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     class qU {}
+     qU._IsPickingAvailable = !1
+   },
+   43476: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => Zy,
+       i: () => ky
+     });
+ ... (49 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1146-L1174` → after: `L6862-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6862-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6862-L6866) · [Before (L1146-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1146-L1174)

```diff
-         serialize() {
-           const VV = kV.b.Serialize(this);
-           return VV.stencil = this.stencil.serialize(), VV.uniqueId = this.uniqueId, this._serializePlugins(VV), VV
-         }
-         _serializePlugins(VV) {
-           if (VV.plugins = {}, this.pluginManager)
-             for (const XV of this.pluginManager._plugins) XV.doNotSerialize || (VV.plugins[XV.getClassName()] = XV.serialize())
-         }
-         static ParseAlphaMode(VV, XV) {
-           void 0 !== VV._alphaMode ? XV._alphaMode = Array.isArray(VV._alphaMode) ? [...VV._alphaMode] : [VV._alphaMode] : void 0 !== VV.alphaMode ? XV._alphaMode = Array.isArray(VV.alphaMode) ? [...VV.alphaMode] : [VV.alphaMode] : XV._alphaMode = [2]
-         }
-         static Parse(XV, PV, tV) {
-           if (XV.customType) {
-             if ("BABYLON.PBRMaterial" === XV.customType && XV.overloadedAlbedo && (XV.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return ZV.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
-           } else XV.customType = "BABYLON.StandardMaterial";
-           const pV = fV.i.Instantiate(XV.customType).Parse(XV, PV, tV);
- ... (13 more removed lines; see GitHub link above)
+       }
+       first(UU) {
+         for (const oU in this._data) {
+           const yU = UU(oU, this._data[oU]);
+           if (yU) return yU
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1176-L1422` → after: `L6868-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6868-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L6868-L7116) · [Before (L1176-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1176-L1422)

```diff
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], nV = [(0, pV.K)()], eV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)("alpha")], lV = [(0, pV.K)("backFaceCulling")], EV = [(0, pV.K)("textureRepetitionMode")], OV = [(0, pV.K)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "pointsCloud" in VV,
-             get: VV => VV.pointsCloud
-           },
-           metadata: fV
-         }, null, NV), (0, tV.j)(VV, null, hV, {
-           kind: "getter",
-           name: "fillMode",
-           static: !1,
- ... (231 more removed lines; see GitHub link above)
+         return null
+       }
+     }
+     var ZU = yU(43416),
+       nU = yU(39975),
+       TU = yU(43502),
+       hU = yU(43514),
+       PU = yU(43518);
+     class pU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         this.source = UU, this.pointerX = oU, this.pointerY = yU, this.meshUnderPointer = qU, this.sourceEvent = RU, this.additionalData = DU
+       }
+       static CreateNew(UU, oU, yU) {
+         const qU = UU.iW();
+         return new pU(UU, qU.pointerX, qU.pointerY, qU.meshUnderPointer || UU, oU, yU)
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1424-L1435` → after: `L7118-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7118-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7118-L7216) · [Before (L1424-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1424-L1435)

```diff
-           },
-           metadata: fV
-         }, lX, EX), (0, tV.j)(null, null, aV, {
-           kind: "field",
-           name: "disableColorWrite",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "disableColorWrite" in VV,
-             get: VV => VV.disableColorWrite,
-             set: (VV, XV) => {
-               VV.disableColorWrite = XV
+             this._onInputChanged(aU.Keyboard, 0, yU)
+           }
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const UU = this._inputs[aU.Keyboard][0];
+             for (let oU = 0; oU < UU.length; oU++)
+               if (0 !== UU[oU]) {
+                 UU[oU] = 0;
+                 const yU = xU.CreateDeviceEvent(aU.Keyboard, 0, oU, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(aU.Keyboard, 0, yU)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           }
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, FU.e)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+ ... (83 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1437-L1448` → after: `L7218-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7218-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7218-L7240) · [Before (L1437-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1437-L1448)

```diff
-           },
-           metadata: fV
-         }, OX, FX), (0, tV.j)(null, null, iV, {
-           kind: "field",
-           name: "forceDepthWrite",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "forceDepthWrite" in VV,
-             get: VV => VV.forceDepthWrite,
-             set: (VV, XV) => {
-               VV.forceDepthWrite = XV
+           });
+           this._elementToAttachTo.addEventListener("test", oU, yU), this._elementToAttachTo.removeEventListener("test", oU, yU)
+         } catch (yU) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(aU.Mouse)) {
+             const UU = this._inputs[aU.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let oU = OU.LeftClick; oU <= OU.BrowserForward; oU++)
+               if (1 === UU[oU]) {
+                 UU[oU] = 0;
+                 const yU = xU.CreateDeviceEvent(aU.Mouse, 0, oU, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(aU.Mouse, 0, yU)
+               }
+           }
+           if (this.isDeviceAvailable(aU.Touch)) {
+             const UU = this._inputs[aU.Touch];
+ ... (7 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1450-L1461` → after: `L7242-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7242-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7242-L7305) · [Before (L1450-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1450-L1461)

```diff
-           },
-           metadata: fV
-         }, KX, rX), (0, tV.j)(null, null, zV, {
-           kind: "field",
-           name: "depthFunction",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "depthFunction" in VV,
-             get: VV => VV.depthFunction,
-             set: (VV, XV) => {
-               VV.depthFunction = XV
+           }
+         }, this._pointerWheelEvent = UU => {
+           const oU = aU.Mouse;
+           this._inputs[oU] || (this._inputs[oU] = []), this._inputs[oU][0] || (this._pointerActive = !0, this._registerDevice(oU, 0, zU));
+           const yU = this._inputs[oU][0];
+           if (yU) {
+             yU[OU.MouseWheelX] = UU.deltaX || 0, yU[OU.MouseWheelY] = UU.deltaY || UU.wheelDelta || 0, yU[OU.MouseWheelZ] = UU.deltaZ || 0;
+             const qU = UU;
+             void 0 === UU.pointerId && (UU.pointerId = this._mouseId), 0 !== yU[OU.MouseWheelX] && (qU.inputIndex = OU.MouseWheelX, this._onInputChanged(oU, 0, qU)), 0 !== yU[OU.MouseWheelY] && (qU.inputIndex = OU.MouseWheelY, this._onInputChanged(oU, 0, qU)), 0 !== yU[OU.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = UU => {
+           UU.buttons > 1 && this._pointerCancelEvent(UU)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(aU.Mouse)) {
+ ... (48 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1463-L1474` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7307-L7319) · [Before (L1463-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1463-L1474)

```diff
-           },
-           metadata: fV
-         }, WX, dX), (0, tV.j)(null, null, uV, {
-           kind: "field",
-           name: "separateCullingPass",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "separateCullingPass" in VV,
-             get: VV => VV.separateCullingPass,
-             set: (VV, XV) => {
-               VV.separateCullingPass = XV
+           }
+           this._registeredManagers.push(UU)
+         }, this.unregisterManager = UU => {
+           const oU = this._registeredManagers.indexOf(UU);
+           oU > -1 && this._registeredManagers.splice(oU, 1)
+         };
+         const oU = Object.keys(aU).length / 2;
+         this._devices = new Array(oU);
+         const yU = (UU, oU) => {
+             this._devices[UU] || (this._devices[UU] = new Array), this._devices[UU][oU] || (this._devices[UU][oU] = oU);
+             for (const yU of this._registeredManagers) {
+               const qU = new tU(this._deviceInputSystem, UU, oU);
+               yU._addDevice(qU)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1477-L1488` → after: `L7322-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7322-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7322-L7324) · [Before (L1477-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1477-L1488)

```diff
-           metadata: fV
-         }, aX, iX), (0, tV.j)(null, null, vV, {
-           kind: "field",
-           name: "_fogEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_fogEnabled" in VV,
-             get: VV => VV._fogEnabled,
-             set: (VV, XV) => {
-               VV._fogEnabled = XV
-             }
+           qU = (UU, oU) => {
+             this._devices[UU]?.[oU] && delete this._devices[UU][oU];
+             for (const yU of this._registeredManagers) yU._removeDevice(UU, oU)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1490-L1500` → after: `L7326-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7326-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7326-L7536) · [Before (L1490-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1490-L1500)

```diff
-           metadata: fV
-         }, zX, uX), (0, tV.j)(null, null, DV, {
-           kind: "field",
-           name: "pointSize",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "pointSize" in VV,
-             get: VV => VV.pointSize,
-             set: (VV, XV) => {
-               VV.pointSize = XV
+           RU = (UU, oU, yU) => {
+             if (yU)
+               for (const qU of this._registeredManagers) qU._onInputChanged(UU, oU, yU)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new NU(yU, qU, RU) : this._deviceInputSystem = new vU(UU, yU, qU, RU)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class LU {
+       getDeviceSource(UU, oU) {
+         if (void 0 === oU) {
+           if (void 0 === this._firstDevice[UU]) return null;
+           oU = this._firstDevice[UU]
+         }
+ ... (195 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1502-L1513` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7538-L7584) · [Before (L1502-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1502-L1513)

```diff
-           },
-           metadata: fV
-         }, vX, DX), (0, tV.j)(null, null, BV, {
-           kind: "field",
-           name: "zOffset",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "zOffset" in VV,
-             get: VV => VV.zOffset,
-             set: (VV, XV) => {
-               VV.zOffset = XV
+             qU.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const UU = yU.OP(this._unTranslatedPointerX, this._unTranslatedPointerY, (UU => UU.ZC && UU.isVisible && UU.isReady() && UU.actionManager && UU.actionManager.hasSpecificTrigger(8) && UU === this._pickedDownMesh), !1, yU.cameraToUseForPointers);
+               UU?.pickedMesh && qU && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > jU.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, qU.processTrigger(8, pU.CreateNew(UU.pickedMesh, oU)))
+             }), jU.LongPressDelay)
+           }
+         } else
+           for (const DU of yU._pointerDownStage) UU = DU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, oU, !1);
+         let qU;
+         const RU = sU.b.POINTERDOWN;
+         UU ? (yU.onPointerDown && yU.onPointerDown(oU, UU, RU), qU = new sU.g(RU, oU, UU), this._setRayOnPointerInfo(UU, oU)) : qU = new sU.g(RU, oU, null, this), yU.onPointerObservable.hasObservers() && yU.onPointerObservable.notifyObservers(qU, RU)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(UU, oU, yU) {
+         const qU = new PointerEvent("pointerup", oU);
+ ... (31 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1515-L1526` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7586-L7634) · [Before (L1515-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1515-L1526)

```diff
-           },
-           metadata: fV
-         }, BX, QX), (0, tV.j)(null, null, QV, {
-           kind: "field",
-           name: "zOffsetUnits",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "zOffsetUnits" in VV,
-             get: VV => VV.zOffsetUnits,
-             set: (VV, XV) => {
-               VV.zOffsetUnits = XV
+           }
+         }
+       }
+       isPointerCaptured() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[UU]
+       }
+       attachControl() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const RU = this._scene,
+           DU = RU.Ep();
+         qU || (qU = DU.getInputElement()), this._alreadyAttached && this.detachControl(), qU && (this._alreadyAttachedTo = qU), this._deviceSourceManager = new LU(DU), this._initActionManager = UU => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1528-L1539` → after: `L7636-L7672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7636-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7636-L7672) · [Before (L1528-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1528-L1539)

```diff
-           },
-           metadata: fV
-         }, oX, hX), (0, tV.j)(null, null, GV, {
-           kind: "field",
-           name: "_isVertexOutputInvariant",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_isVertexOutputInvariant" in VV,
-             get: VV => VV._isVertexOutputInvariant,
-             set: (VV, XV) => {
-               VV._isVertexOutputInvariant = XV
+           }
+           kU || qU(RU, this._currentPickResult)
+         }, this._onPointerMove = UU => {
+           if (this._updatePointerPosition(UU), this._latestPointerMoveEvents.set(UU.pointerId, {
+               event: UU,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > jU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > jU.DragMovementThreshold), DU.isPointerLo … [truncated]
+           if (!RU.cameraToUseForPointers && !RU.activeCamera) return;
+           if (RU.skipPointerMovePicking) return void this._processPointerMove(new PU.d, UU);
+           this._ensurePointerMovePredicate();
+           const oU = RU._registeredActions > 0 || RU.constantlyUpdateMeshUnderPointer ? this._pickMove(UU) : null;
+           this._processPointerMove(oU, UU)
+         }, this._onPointerDown = UU => {
+ ... (21 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1541-L1547` → after: `L7674-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7674-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7674-L7725) · [Before (L1541-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1541-L1547)

```diff
-           },
-           metadata: fV
-         }, qX, GX), fV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: fV
+             this._pointerCaptures[UU.pointerId] ? (0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1), (RU.cameraToUseForPointers || RU.activeCamera) && (RU.pointerUpPredicate || (RU.pointerUpPredicate = UU => UU.ZC && UU.isVisible && UU.isReady() && UU.isEnabled() && … [truncated]
+           })))
+         }, this._onKeyDown = UU => {
+           const oU = HU.e.KEYDOWN;
+           if (RU.onPreKeyboardObservable.hasObservers()) {
+             const yU = new HU.i(oU, UU);
+             if (RU.onPreKeyboardObservable.notifyObservers(yU, oU), yU.skipOnKeyboardObservable) return
+           }
+           if (RU.onKeyboardObservable.hasObservers()) {
+             const yU = new HU.k(oU, UU);
+             RU.onKeyboardObservable.notifyObservers(yU, oU)
+           }
+           RU.actionManager && RU.actionManager.processTrigger(14, pU.CreateNewFromScene(RU, UU))
+         }, this._onKeyUp = UU => {
+           const oU = HU.e.KEYUP;
+           if (RU.onPreKeyboardObservable.hasObservers()) {
+ ... (36 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1549-L1563` → after: `L7727-L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7727-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7727-L7762) · [Before (L1549-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1549-L1563)

```diff
-       })(), VV.TriangleFillMode = 0, VV.WireFrameFillMode = 1, VV.PointFillMode = 2, VV.PointListDrawMode = 3, VV.LineListDrawMode = 4, VV.LineLoopDrawMode = 5, VV.LineStripDrawMode = 6, VV.TriangleStripDrawMode = 7, VV.TriangleFanDrawMode = 8, VV.ClockWiseSideOrientation = 0, VV … [truncated]
-         VV._FresnelDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
-       }, VV._TextureAndMiscDirtyCallBack = XV => {
-         VV._TextureDirtyCallBack(XV), VV._MiscDirtyCallBack(XV)
-       }, VV._DirtyCallbackArray = [], VV._RunDirtyCallBacks = XV => {
-         for (const PV of VV._DirtyCallbackArray) PV(XV)
-       }, VV
-     })();
-     Object.getOwnPropertyDescriptor(eV.prototype, "pluginManager") || Object.defineProperty(eV.prototype, "pluginManager", (0, nV.g)("Material", "pluginManager"))
-   },
-   43661: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV
-     });
-     var tV = PV(43238);
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(UU) {
+         this._pointerOverMesh === UU && (this._pointerOverMesh = null), this._pickedDownMesh === UU && (this._pickedDownMesh = null), this._pickedUpMesh === UU && (this._pickedUpMesh = null);
+         for (const oU in this._meshUnderPointerId) this._meshUnderPointerId[oU] === UU && delete this._meshUnderPointerId[oU]
+       }
+     }
+     jU.DragMovementThreshold = 10, jU.LongPressDelay = 500, jU.DoubleClickDelay = 300, jU.ExclusiveDoubleClickMode = !1;
+     var SU = yU(43340),
+       dU = yU(40088),
+       uU = yU(40653);
+     class XU {
+       static get UniqueId() {
+         const UU = this._UniqueIdCounter;
+ ... (20 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1565-L1566` → after: `L7764-L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7764-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7764-L7876) · [Before (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1565-L1566)

```diff
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
+       static DefaultMaterialFactory(UU) {
+         throw (0, lU.k)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, lU.k)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(UU) {
+         UU !== this._clearColor && (this._clearColor = UU, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+       get performancePriority() {
+ ... (97 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1568-L1569` → after: `L7878-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7878-L7879) · [Before (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1568-L1569)

```diff
-       static set DiffuseTextureEnabled(VV) {
-         this._DiffuseTextureEnabled !== VV && (this._DiffuseTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get pointerMoveFastCheck() {
+         return this._pointerPickingConfiguration.pointerMoveFastCheck
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1571-L1572` → after: `L7881-L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7881-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7881-L7882) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1571-L1572)

```diff
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
+       set pointerMoveFastCheck(UU) {
+         this._pointerPickingConfiguration.pointerMoveFastCheck = UU
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1574-L1575` → after: `L7884-L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7884-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7884-L7885) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1574-L1575)

```diff
-       static set BaseWeightTextureEnabled(VV) {
-         this._BaseWeightTextureEnabled !== VV && (this._BaseWeightTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get skipPointerMovePicking() {
+         return this._pointerPickingConfiguration.skipPointerMovePicking
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1577-L1578` → after: `L7887-L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7887-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7887-L7888) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1577-L1578)

```diff
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
+       set skipPointerMovePicking(UU) {
+         this._pointerPickingConfiguration.skipPointerMovePicking = UU
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1580-L1581` → after: `L7890-L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7890-L7891) · [Before (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1580-L1581)

```diff
-       static set BaseDiffuseRoughnessTextureEnabled(VV) {
-         this._BaseDiffuseRoughnessTextureEnabled !== VV && (this._BaseDiffuseRoughnessTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get skipPointerDownPicking() {
+         return this._pointerPickingConfiguration.skipPointerDownPicking
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1583-L1584` → after: `L7893-L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7893-L7894) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1583-L1584)

```diff
-       static get DetailTextureEnabled() {
-         return this._DetailTextureEnabled
+       set skipPointerDownPicking(UU) {
+         this._pointerPickingConfiguration.skipPointerDownPicking = UU
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1586-L1587` → after: `L7896-L7897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7896-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7896-L7897) · [Before (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1586-L1587)

```diff
-       static set DetailTextureEnabled(VV) {
-         this._DetailTextureEnabled !== VV && (this._DetailTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get skipPointerUpPicking() {
+         return this._pointerPickingConfiguration.skipPointerUpPicking
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1589-L1590` → after: `L7899-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7899-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7899-L7900) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1589-L1590)

```diff
-       static get DecalMapEnabled() {
-         return this._DecalMapEnabled
+       set skipPointerUpPicking(UU) {
+         this._pointerPickingConfiguration.skipPointerUpPicking = UU
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1592-L1593` → after: `L7902-L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7902-L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7902-L7903) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1592-L1593)

```diff
-       static set DecalMapEnabled(VV) {
-         this._DecalMapEnabled !== VV && (this._DecalMapEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get unTranslatedPointer() {
+         return this._inputManager.unTranslatedPointer
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1595-L1596` → after: `L7905-L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7905-L7906) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1595-L1596)

```diff
-       static get AmbientTextureEnabled() {
-         return this._AmbientTextureEnabled
+       static get DragMovementThreshold() {
+         return jU.DragMovementThreshold
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1598-L1599` → after: `L7908-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7908-L7909) · [Before (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1598-L1599)

```diff
-       static set AmbientTextureEnabled(VV) {
-         this._AmbientTextureEnabled !== VV && (this._AmbientTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       static set DragMovementThreshold(UU) {
+         jU.DragMovementThreshold = UU
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1601-L1602` → after: `L7911-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7911-L7912) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1601-L1602)

```diff
-       static get OpacityTextureEnabled() {
-         return this._OpacityTextureEnabled
+       static get LongPressDelay() {
+         return jU.LongPressDelay
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1604-L1605` → after: `L7914-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7914-L7915) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1604-L1605)

```diff
-       static set OpacityTextureEnabled(VV) {
-         this._OpacityTextureEnabled !== VV && (this._OpacityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       static set LongPressDelay(UU) {
+         jU.LongPressDelay = UU
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1607-L1608` → after: `L7917-L7918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7917-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7917-L7918) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1607-L1608)

```diff
-       static get ReflectionTextureEnabled() {
-         return this._ReflectionTextureEnabled
+       static get DoubleClickDelay() {
+         return jU.DoubleClickDelay
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1610-L1611` → after: `L7920-L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7920-L7921) · [Before (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1610-L1611)

```diff
-       static set ReflectionTextureEnabled(VV) {
-         this._ReflectionTextureEnabled !== VV && (this._ReflectionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       static set DoubleClickDelay(UU) {
+         jU.DoubleClickDelay = UU
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1613-L1614` → after: `L7923-L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7923-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7923-L7924) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1613-L1614)

```diff
-       static get EmissiveTextureEnabled() {
-         return this._EmissiveTextureEnabled
+       static get ExclusiveDoubleClickMode() {
+         return jU.ExclusiveDoubleClickMode
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1616-L1617` → after: `L7926-L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7926-L7927) · [Before (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1616-L1617)

```diff
-       static set EmissiveTextureEnabled(VV) {
-         this._EmissiveTextureEnabled !== VV && (this._EmissiveTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       static set ExclusiveDoubleClickMode(UU) {
+         jU.ExclusiveDoubleClickMode = UU
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1619-L1620` → after: `L7929-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7929-L7930) · [Before (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1619-L1620)

```diff
-       static get SpecularTextureEnabled() {
-         return this._SpecularTextureEnabled
+       get _eyePosition() {
+         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? nU.q.ZeroReadOnly
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1622-L1623` → after: `L7932-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7932-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7932-L7940) · [Before (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1622-L1623)

```diff
-       static set SpecularTextureEnabled(VV) {
-         this._SpecularTextureEnabled !== VV && (this._SpecularTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       bindEyePosition(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const qU = this._eyePosition,
+           RU = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
+           DU = this.floatingOriginOffset,
+           VU = Ry.set(qU.x, qU.y, qU.z, RU ? -1 : 1),
+           kU = VU.subtractFromFloatsToRef(DU.x, DU.y, DU.z, 0, Dy);
+         return UU && (yU ? UU.setFloat3(oU, kU.x, kU.y, kU.z) : UU.setVector4(oU, kU)), VU
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1625-L1626` → after: `L7942-L7946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7942-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7942-L7946) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1625-L1626)

```diff
-       static get BumpTextureEnabled() {
-         return this._BumpTextureEnabled
+       finalizeSceneUbo() {
+         const UU = this.getSceneUniformBuffer(),
+           oU = this.bindEyePosition(null),
+           yU = this.floatingOriginOffset;
+         return UU.updateFloat4("vEyePosition", oU.x - yU.x, oU.y - yU.y, oU.z - yU.z, oU.w), UU.update(), UU
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1628-L1629` → after: `L7948-L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7948-L7949) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1628-L1629)

```diff
-       static set BumpTextureEnabled(VV) {
-         this._BumpTextureEnabled !== VV && (this._BumpTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       set useRightHandedSystem(UU) {
+         this._useRightHandedSystem !== UU && (this._useRightHandedSystem = UU, this.markAllMaterialsAsDirty(16))
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1631-L1632` → after: `L7951-L7952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7951-L7952) · [Before (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1631-L1632)

```diff
-       static get LightmapTextureEnabled() {
-         return this._LightmapTextureEnabled
+       get useRightHandedSystem() {
+         return this._useRightHandedSystem
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1634-L1635` → after: `L7954-L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7954-L7955) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1634-L1635)

```diff
-       static set LightmapTextureEnabled(VV) {
-         this._LightmapTextureEnabled !== VV && (this._LightmapTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       setStepId(UU) {
+         this._currentStepId = UU
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1637-L1638` → after: `L7957-L7958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7957-L7958) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1637-L1638)

```diff
-       static get RefractionTextureEnabled() {
-         return this._RefractionTextureEnabled
+       getStepId() {
+         return this._currentStepId
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1640-L1641` → after: `L7960-L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7960-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7960-L7961) · [Before (L1640-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1640-L1641)

```diff
-       static set RefractionTextureEnabled(VV) {
-         this._RefractionTextureEnabled !== VV && (this._RefractionTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       getInternalStep() {
+         return this._currentInternalStep
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1643-L1644` → after: `L7963-L7964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7963-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7963-L7964) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1643-L1644)

```diff
-       static get ColorGradingTextureEnabled() {
-         return this._ColorGradingTextureEnabled
+       set fogEnabled(UU) {
+         this._fogEnabled !== UU && (this._fogEnabled = UU, this.markAllMaterialsAsDirty(16))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1646-L1647` → after: `L7966-L7967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7966-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7966-L7967) · [Before (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1646-L1647)

```diff
-       static set ColorGradingTextureEnabled(VV) {
-         this._ColorGradingTextureEnabled !== VV && (this._ColorGradingTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get fogEnabled() {
+         return this._fogEnabled
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1649-L1650` → after: `L7969-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7969-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7969-L7970) · [Before (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1649-L1650)

```diff
-       static get FresnelEnabled() {
-         return this._FresnelEnabled
+       set fogMode(UU) {
+         this._fogMode !== UU && (this._fogMode = UU, this.markAllMaterialsAsDirty(16))
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1652-L1653` → after: `L7972-L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7972-L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7972-L7973) · [Before (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1652-L1653)

```diff
-       static set FresnelEnabled(VV) {
-         this._FresnelEnabled !== VV && (this._FresnelEnabled = VV, tV.d.MarkAllMaterialsAsDirty(4))
+       get fogMode() {
+         return this._fogMode
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1655-L1656` → after: `L7975-L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7975-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7975-L7976) · [Before (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1655-L1656)

```diff
-       static get ClearCoatTextureEnabled() {
-         return this._ClearCoatTextureEnabled
+       get prePass() {
+         return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1658-L1659` → after: `L7978-L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7978-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7978-L7979) · [Before (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1658-L1659)

```diff
-       static set ClearCoatTextureEnabled(VV) {
-         this._ClearCoatTextureEnabled !== VV && (this._ClearCoatTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       set shadowsEnabled(UU) {
+         this._shadowsEnabled !== UU && (this._shadowsEnabled = UU, this.markAllMaterialsAsDirty(2))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1661-L1662` → after: `L7981-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7981-L7982) · [Before (L1661-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1661-L1662)

```diff
-       static get ClearCoatBumpTextureEnabled() {
-         return this._ClearCoatBumpTextureEnabled
+       get shadowsEnabled() {
+         return this._shadowsEnabled
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1664-L1665` → after: `L7984-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7984-L7985) · [Before (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1664-L1665)

```diff
-       static set ClearCoatBumpTextureEnabled(VV) {
-         this._ClearCoatBumpTextureEnabled !== VV && (this._ClearCoatBumpTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       set lightsEnabled(UU) {
+         this._lightsEnabled !== UU && (this._lightsEnabled = UU, this.markAllMaterialsAsDirty(2))
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1667-L1668` → after: `L7987-L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7987-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7987-L7988) · [Before (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1667-L1668)

```diff
-       static get ClearCoatTintTextureEnabled() {
-         return this._ClearCoatTintTextureEnabled
+       get lightsEnabled() {
+         return this._lightsEnabled
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1670-L1671` → after: `L7990-L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7990-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7990-L7991) · [Before (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1670-L1671)

```diff
-       static set ClearCoatTintTextureEnabled(VV) {
-         this._ClearCoatTintTextureEnabled !== VV && (this._ClearCoatTintTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get activeCameras() {
+         return this._activeCameras
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1673-L1674` → after: `L7993-L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7993-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7993-L7996) · [Before (L1673-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1673-L1674)

```diff
-       static get SheenTextureEnabled() {
-         return this._SheenTextureEnabled
+       set activeCameras(UU) {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), UU && (this._unObserveActiveCameras = (0, cU.k)(UU, (() => {
+           this.onActiveCamerasChanged.notifyObservers(this)
+         }))), this._activeCameras = UU
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1676-L1677` → after: `L7998-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L7998-L7999) · [Before (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1676-L1677)

```diff
-       static set SheenTextureEnabled(VV) {
-         this._SheenTextureEnabled !== VV && (this._SheenTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get activeCamera() {
+         return this._activeCamera
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1679-L1680` → after: `L8001-L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8001-L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8001-L8002) · [Before (L1679-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1679-L1680)

```diff
-       static get AnisotropicTextureEnabled() {
-         return this._AnisotropicTextureEnabled
+       set activeCamera(UU) {
+         UU !== this._activeCamera && (this._activeCamera = UU, this.onActiveCameraChanged.notifyObservers(this))
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1682-L1683` → after: `L8004-L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8004-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8004-L8005) · [Before (L1682-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1682-L1683)

```diff
-       static set AnisotropicTextureEnabled(VV) {
-         this._AnisotropicTextureEnabled !== VV && (this._AnisotropicTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get _hasDefaultMaterial() {
+         return ky.DefaultMaterialFactory !== ky._OriginalDefaultMaterialFactory
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1685-L1686` → after: `L8007-L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8007-L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8007-L8008) · [Before (L1685-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1685-L1686)

```diff
-       static get ThicknessTextureEnabled() {
-         return this._ThicknessTextureEnabled
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = ky.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1688-L1689` → after: `L8010-L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8010-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8010-L8011) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1688-L1689)

```diff
-       static set ThicknessTextureEnabled(VV) {
-         this._ThicknessTextureEnabled !== VV && (this._ThicknessTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       set defaultMaterial(UU) {
+         this._defaultMaterial = UU
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1691-L1692` → after: `L8013-L8014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8013-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8013-L8014) · [Before (L1691-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1691-L1692)

```diff
-       static get RefractionIntensityTextureEnabled() {
-         return this._ThicknessTextureEnabled
+       set texturesEnabled(UU) {
+         this._texturesEnabled !== UU && (this._texturesEnabled = UU, this.markAllMaterialsAsDirty(1))
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1694-L1695` → after: `L8016-L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8016-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8016-L8017) · [Before (L1694-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1694-L1695)

```diff
-       static set RefractionIntensityTextureEnabled(VV) {
-         this._RefractionIntensityTextureEnabled !== VV && (this._RefractionIntensityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1697-L1698` → after: `L8019-L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8019-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8019-L8020) · [Before (L1697-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1697-L1698)

```diff
-       static get TranslucencyIntensityTextureEnabled() {
-         return this._TranslucencyIntensityTextureEnabled
+       get frameGraph() {
+         return this._frameGraph
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1700-L1701` → after: `L8022-L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8022-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8022-L8024) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1700-L1701)

```diff
-       static set TranslucencyIntensityTextureEnabled(VV) {
-         this._TranslucencyIntensityTextureEnabled !== VV && (this._TranslucencyIntensityTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       set frameGraph(UU) {
+         if (this._frameGraph) return this._frameGraph = UU, void(UU || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = UU, UU && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1703-L1704` → after: `L8026-L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8026-L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8026-L8027) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1703-L1704)

```diff
-       static get TranslucencyColorTextureEnabled() {
-         return this._TranslucencyColorTextureEnabled
+       set skeletonsEnabled(UU) {
+         this._skeletonsEnabled !== UU && (this._skeletonsEnabled = UU, this.markAllMaterialsAsDirty(8))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1706-L1707` → after: `L8029-L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8029-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8029-L8030) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1706-L1707)

```diff
-       static set TranslucencyColorTextureEnabled(VV) {
-         this._TranslucencyColorTextureEnabled !== VV && (this._TranslucencyColorTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1709-L1710` → after: `L8032-L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8032-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8032-L8033) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1709-L1710)

```diff
-       static get IridescenceTextureEnabled() {
-         return this._IridescenceTextureEnabled
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = ky.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1712-L1713` → after: `L8035-L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8035-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8035-L8036) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1712-L1713)

```diff
-       static set IridescenceTextureEnabled(VV) {
-         this._IridescenceTextureEnabled !== VV && (this._IridescenceTextureEnabled = VV, tV.d.MarkAllMaterialsAsDirty(1))
+       get renderingManager() {
+         return this._renderingManager
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1715-L1759` → after: `L8038-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8038-L8039) · [Before (L1715-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1715-L1759)

```diff
-     }
-     pV._DiffuseTextureEnabled = !0, pV._BaseWeightTextureEnabled = !0, pV._BaseDiffuseRoughnessTextureEnabled = !0, pV._DetailTextureEnabled = !0, pV._DecalMapEnabled = !0, pV._AmbientTextureEnabled = !0, pV._OpacityTextureEnabled = !0, pV._ReflectionTextureEnabled = !0, pV._Emis … [truncated]
-   },
-   43650: (VV, XV, PV) => {
-     PV.d(XV, {
-       $: () => dV,
-       B: () => UV,
-       E: () => KV,
-       G: () => rV,
-       H: () => kV,
-       L: () => bV,
-       P: () => hV,
-       S: () => vV,
-       U: () => zV,
-       V: () => iV,
-       Z: () => sV,
- ... (29 more removed lines; see GitHub link above)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1761-L1799` → after: `L8041-L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8041-L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8041-L8045) · [Before (L1761-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1761-L1799)

```diff
-     }
-     const jV = {
-         r: 0,
-         g: 0,
-         b: 0
-       },
-       ZV = {
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function cV(VV, XV, PV) {
- ... (23 more removed lines; see GitHub link above)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const UU of this._transientComponents) UU.register();
+           this._transientComponents.length = 0
+         }
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1801-L1829` → after: `L8047-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8047-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8047-L8211) · [Before (L1801-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1801-L1829)

```diff
-     }
- 
-     function LV(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       VV.push("world0"), VV.push("world1"), VV.push("world2"), VV.push("world3"), XV && (VV.push("previousWorld0"), VV.push("previousWorld1"), VV.push("previousWorld2"), VV.push("previousWorld3"))
-     }
- 
-     function TV(VV, XV) {
-       const PV = VV.morphTargetManager;
-       VV && PV && XV.setFloatArray("morphTargetInfluences", PV.influences)
-     }
- 
-     function wV(VV, XV) {
-       XV.bindToEffect(VV, "Scene")
-     }
- 
- ... (13 more removed lines; see GitHub link above)
+       KVU(UU) {
+         this._components.push(UU), this._transientComponents.push(UU);
+         const oU = UU;
+         oU.addFromContainer && oU.serialize && this._serializableComponents.push(oU)
+       }
+       _getComponent(UU) {
+         for (const oU of this._components)
+           if (oU.name === UU) return oU;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(UU, oU) {
+         this._inputManager = new jU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new dU.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new VU.e, … [truncated]
+           data: [],
+ ... (149 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1832-L1833` → after: `L8214-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8214-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8214-L8219) · [Before (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1832-L1833)

```diff
-           const VV = pV.getSize().width;
-           PV.updateFloat2("vReflectionFilteringInfo", VV, Math.log2(VV))
+           for (UU = 0; UU < this._materialsRenderTargets.length; ++UU) {
+             this._materialsRenderTargets.data[UU].isReadyForRendering() || (RU = !1)
+           }
+           for (UU = 0; UU < this.customRenderTargets.length; ++UU) {
+             this.customRenderTargets[UU].isReadyForRendering() || (RU = !1)
+           }
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1835-L1843` → after: `L8221-L8258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8221-L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8221-L8258) · [Before (L1835-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1835-L1843)

```diff
-         if (ZV && !XV.USEIRRADIANCEMAP) {
-           const VV = pV.sphericalPolynomial;
-           if (XV.USESPHERICALFROMREFLECTIONMAP && VV)
-             if (XV.SPHERICAL_HARMONICS) {
-               const XV = VV.preScaledHarmonics;
-               PV.updateVector3("vSphericalL00", XV.l00), PV.updateVector3("vSphericalL1_1", XV.l1_1), PV.updateVector3("vSphericalL10", XV.l10), PV.updateVector3("vSphericalL11", XV.l11), PV.updateVector3("vSphericalL2_2", XV.l2_2), PV.updateVector3("vSphericalL2_1", XV.l2_1), PV … [truncated]
-             } else PV.updateFloat3("vSphericalX", VV.x.x, VV.x.y, VV.x.z), PV.updateFloat3("vSphericalY", VV.y.x, VV.y.y, VV.y.z), PV.updateFloat3("vSphericalZ", VV.z.x, VV.z.y, VV.z.z), PV.updateFloat3("vSphericalXX_ZZ", VV.xx.x - VV.zz.x, VV.xx.y - VV.zz.y, VV.xx.z - VV.zz.z),  … [truncated]
-         } else jV && XV.USEIRRADIANCEMAP && XV.USE_IRRADIANCE_DOMINANT_DIRECTION && pV.irradianceTexture && PV.updateVector3("vReflectionDominantDirection", pV.irradianceTexture._dominantDirection);
-         IV && PV.updateFloat3("vReflectionMicrosurfaceInfos", pV.getSize().width, pV.lodGenerationScale, pV.lodGenerationOffset)
+         for (UU = 0; UU < this.geometries.length; UU++) {
+           2 === this.geometries[UU].delayLoadState && (RU = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const DU of this.activeCameras) DU.isReady(!0) || (RU = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (RU = !1));
+         for (const DU of this.TY) DU.isReady() || (RU = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const DU of this.proceduralTextures) DU.isReady() || (RU = !1);
+         if (this.layers)
+           for (const DU of this.layers) DU.isReady() || (RU = !1);
+         if (this.effectLayers)
+           for (const DU of this.effectLayers) DU.isLayerReady() || (RU = !1);
+         for (const DU of this._isReadyChecks) DU.isReady() || (RU = !1);
+         return yU.areAllEffectsReady() || (RU = !1), yU.currentRenderPassId = qU, RU
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1845-L1854` → after: `L8260-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8260-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8260-L8263) · [Before (L1845-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1845-L1854)

```diff
-       cV && PV.updateColor3("vReflectionColor", tV)
-     }
- 
-     function eV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (tV && SV.b.ReflectionTextureEnabled) {
-         XV.LODBASEDMICROSFURACE ? PV.setTexture("reflectionSampler", tV) : (PV.setTexture("reflectionSampler", tV._lodTextureMid || tV), PV.setTexture("reflectionSamplerLow", tV._lodTextureLow || tV), PV.setTexture("reflectionSamplerHigh", tV._lodTextureHigh || tV)), XV.USEIRRADI … [truncated]
-         const fV = VV.iblCdfGenerator;
-         pV && fV && PV.setTexture("icdfSampler", fV.getIcdfTexture())
+       executeOnceBeforeRender(UU, oU) {
+         void 0 !== oU ? setTimeout((() => {
+           this._executeOnceBeforeRender(UU)
+         }), oU) : this._executeOnceBeforeRender(UU)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1856-L1880` → after: `L8265-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8265-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8265-L8355) · [Before (L1856-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1856-L1880)

```diff
-     }
- 
-     function sV(VV, XV, PV) {
-       XV._needUVs = !0, XV[PV] = !0, VV.optimizeUVAllocation && VV.getTextureMatrix().isIdentityAs3x2() ? (XV[PV + "DIRECTUV"] = VV.coordinatesIndex + 1, XV["MAINUV" + (VV.coordinatesIndex + 1)] = !0) : XV[PV + "DIRECTUV"] = 0
-     }
- 
-     function YV(VV, XV, PV) {
-       const tV = VV.getTextureMatrix();
-       XV.JXV(PV + "Matrix", tV)
-     }
- 
-     function UV(VV, XV, PV) {
-       PV.BAKED_VERTEX_ANIMATION_TEXTURE && PV.INSTANCES && VV.push("bakedVertexAnimationSettingsInstanced")
-     }
- 
-     function CV(VV, XV, PV) {
- ... (9 more removed lines; see GitHub link above)
+       addPendingData(UU) {
+         this._pendingData.push(UU)
+       }
+       removePendingData(UU) {
+         const oU = this.isLoading,
+           yU = this._pendingData.indexOf(UU); - 1 !== yU && this._pendingData.splice(yU, 1), oU && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+       }
+       get isLoading() {
+         return this._pendingData.length > 0
+       }
+       addIsReadyCheck(UU) {
+         -1 === this._isReadyChecks.indexOf(UU) && this._isReadyChecks.push(UU)
+       }
+ ... (75 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1883-L1896` → after: `L8358-L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8358-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8358-L8365) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1883-L1896)

```diff
-     }
- 
-     function lV(VV, XV, PV, tV, pV) {
-       let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-       VV._bindLight(XV, PV, tV, pV, fV)
-     }
-     const EV = 4,
-       OV = new WeakMap;
- 
-     function FV(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
-       const fV = Math.min(XV.lightSources.length, pV);
-       for (let IV = 0; IV < fV; IV++) {
-         lV(XV.lightSources[IV], IV, VV, PV, "boolean" === typeof tV ? tV : tV.SPECULARTERM, XV.receiveShadows)
+       B3(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const yU = this.meshes.indexOf(UU);
+         if (-1 !== yU && (this.meshes.splice(yU, 1), UU.parent || UU._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(UU), this.onMeshRemovedObservable.notifyObservers(UU), oU) {
+           const oU = UU.getChildMeshes();
+           for (const UU of oU) this.B3(UU)
+         }
+         return yU
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1898-L1927` → after: `L8367-L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8367-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8367-L8368) · [Before (L1898-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1898-L1927)

```diff
-     }
- 
-     function KV(VV, XV, PV, tV) {
-       PV.NUM_BONE_INFLUENCERS > 0 && (tV.addCPUSkinningFallback(0, XV), VV.push("matricesIndices"), VV.push("matricesWeights"), PV.NUM_BONE_INFLUENCERS > 4 && (VV.push("matricesIndicesExtra"), VV.push("matricesWeightsExtra")))
-     }
- 
-     function rV(VV, XV) {
-       (XV.INSTANCES || XV.THIN_INSTANCES) && LV(VV, !!XV.PREPASS_VELOCITY), XV.INSTANCESCOLOR && VV.push("instanceColor")
-     }
- 
-     function WV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
-         tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         pV = 0;
-       for (let fV = 0; fV < PV && VV["LIGHT" + fV]; fV++) fV > 0 && (pV = tV + fV, XV.addFallback(pV, "LIGHT" + fV)), VV.SHADOWS || (VV["SHADOW" + fV] && XV.addFallback(tV, "SHADOW" + fV), VV["SHADOWPCF" + fV] && XV.addFallback(tV, "SHADOWPCF" + fV), VV["SHADOWPCSS" + fV] && XV.a … [truncated]
-       return pV
- ... (14 more removed lines; see GitHub link above)
+       addTransformNode(UU) {
+         this._blockEntityCollection || UU.iW() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1929-L2010` → after: `L8370-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8370-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8370-L8377) · [Before (L1929-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L1929-L2010)

```diff
-     }
- 
-     function aV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!VV.lightsEnabled || tV) return !0;
-       const pV = XV.lightSources,
-         fV = Math.min(pV.length, PV);
-       for (let IV = 0; IV < fV; IV++)
-         if (!pV[IV].areLightTexturesReady()) return !1;
-       return !0
-     }
- 
-     function iV(VV, XV, PV, pV) {
-       let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!PV._areLightsDirty) return PV._needNormals;
- ... (66 more removed lines; see GitHub link above)
+       removeTransformNode(UU) {
+         const oU = UU._indexInSceneTransformNodesArray;
+         if (-1 !== oU) {
+           if (oU !== this.transformNodes.length - 1) {
+             const UU = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[oU] = UU, UU._indexInSceneTransformNodesArray = oU
+           }
+           UU._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), UU.parent || UU._removeFromSceneRootNodes()
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2012-L2032` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8379-L8393) · [Before (L2012-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2012-L2032)

```diff
-         5 !== XV.coordinatesMode && (XV.irradianceTexture ? (PV.USEIRRADIANCEMAP = !0, PV.USESPHERICALFROMREFLECTIONMAP = !1, PV.USESPHERICALINVERTEX = !1, XV.irradianceTexture._dominantDirection ? PV.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : PV.USE_IRRADIANCE_DOMINANT_DIRECTION = … [truncated]
-       } else PV.REFLECTION = !1, PV.REFLECTIONMAP_3D = !1, PV.REFLECTIONMAP_SPHERICAL = !1, PV.REFLECTIONMAP_PLANAR = !1, PV.REFLECTIONMAP_CUBIC = !1, PV.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, PV.REFLECTIONMAP_PROJECTION = !1, PV.REFLECTIONMAP_SKYBOX = !1, PV.REFLECTIONMAP_EXPLICIT  … [truncated]
-       return !0
-     }
- 
-     function uV(VV, XV, PV, tV, pV, IV, SV) {
-       switch (SV.needNormals = !0, void 0 === pV["LIGHT" + tV] && (SV.needRebuild = !0), pV["LIGHT" + tV] = !0, pV["SPOTLIGHT" + tV] = !1, pV["HEMILIGHT" + tV] = !1, pV["POINTLIGHT" + tV] = !1, pV["DIRLIGHT" + tV] = !1, pV["AREALIGHT" + tV] = !1, pV["CLUSTLIGHT" + tV] = !1, PV.pr … [truncated]
-         case fV.c.FALLOFF_GLTF:
-           pV["LIGHT_FALLOFF_GLTF" + tV] = !0;
-           break;
-         case fV.c.FALLOFF_PHYSICAL:
-           pV["LIGHT_FALLOFF_PHYSICAL" + tV] = !0;
-           break;
-         case fV.c.FALLOFF_STANDARD:
-           pV["LIGHT_FALLOFF_STANDARD" + tV] = !0
-       }
- ... (5 more removed lines; see GitHub link above)
+         return this.onTransformNodeRemovedObservable.notifyObservers(UU), oU
+       }
+       removeSkeleton(UU) {
+         const oU = this.skeletons.indexOf(UU);
+         return -1 !== oU && (this.skeletons.splice(oU, 1), this.onSkeletonRemovedObservable.notifyObservers(UU), this._executeActiveContainerCleanup(this._activeSkeletons)), oU
+       }
+       removeMorphTargetManager(UU) {
+         const oU = this.morphTargetManagers.indexOf(UU);
+         return -1 !== oU && this.morphTargetManagers.splice(oU, 1), oU
+       }
+       removeLight(UU) {
+         const oU = this.lights.indexOf(UU);
+         if (-1 !== oU) {
+           for (const oU of this.meshes) oU._removeLightSource(UU, !1);
+           this.lights.splice(oU, 1), this.sortLightsByPriority(), UU.parent || UU._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(UU)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2035-L2048` → after: `L8397-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8397-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8397-L8944) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2035-L2048)

```diff
-       PV.lightmapMode != fV.c.LIGHTMAP_DEFAULT ? (SV.lightmapMode = !0, pV["LIGHTMAPEXCLUDED" + tV] = !0, pV["LIGHTMAPNOSPECULAR" + tV] = PV.lightmapMode == fV.c.LIGHTMAP_SHADOWSONLY) : (pV["LIGHTMAPEXCLUDED" + tV] = !1, pV["LIGHTMAPNOSPECULAR" + tV] = !1)
-     }
- 
-     function vV(VV, XV, PV, tV, pV) {
-       let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         gV = function(VV, XV) {
-           let PV = !1;
-           if (VV.activeCamera) {
-             const tV = XV.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               pV = XV.CAMERA_PERSPECTIVE ? 1 : 0,
-               fV = 1 === VV.activeCamera.mode ? 1 : 0,
-               IV = 0 === VV.activeCamera.mode ? 1 : 0;
-             (tV ^ fV || pV ^ IV) && (XV.CAMERA_ORTHOGRAPHIC = 1 === fV, XV.CAMERA_PERSPECTIVE = 1 === IV, PV = !0)
+       removeCamera(UU) {
+         const oU = this.cameras.indexOf(UU);
+         if (-1 !== oU && (this.cameras.splice(oU, 1), UU.parent || UU._removeFromSceneRootNodes()), this.activeCameras) {
+           const oU = this.activeCameras.indexOf(UU); - 1 !== oU && this.activeCameras.splice(oU, 1)
+         }
+         return this.activeCamera === UU && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(UU), oU
+       }
+       removeParticleSystem(UU) {
+         const oU = this.TY.indexOf(UU);
+         return -1 !== oU && (this.TY.splice(oU, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(UU), oU
+       }
+       removeAnimation(UU) {
+         const oU = this.animations.indexOf(UU);
+         return -1 !== oU && this.animations.splice(oU, 1), oU
+       }
+       stopAnimation(UU, oU, yU) {}
+ ... (532 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2050-L2081` → after: `L8946-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8946-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8946-L8973) · [Before (L2050-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2050-L2081)

```diff
-           return PV
-         }(VV, tV);
-       !1 !== fV && (gV = (0, IV.j)(PV, VV, tV)), tV.DEPTHPREPASS !== !XV.getColorWrite() && (tV.DEPTHPREPASS = !tV.DEPTHPREPASS, gV = !0), tV.INSTANCES !== pV && (tV.INSTANCES = pV, gV = !0), tV.THIN_INSTANCES !== SV && (tV.THIN_INSTANCES = SV, gV = !0), gV && tV.markAsUnprocesse … [truncated]
-     }
-     const DV = 40,
-       BV = 64,
-       QV = new WeakMap,
-       oV = new WeakSet;
- 
-     function hV(VV, XV, PV, pV) {
-       let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!XV._areAttributesDirty && XV._needNormals === XV._normals && XV._needUVs === XV._uvs) return !1;
-       XV._normals = XV._needNormals, XV._uvs = XV._needUVs, XV.NORMAL = XV._needNormals && VV.isVerticesDataPresent("normal"), XV._needNormals && VV.isVerticesDataPresent("tangent") && (XV.TANGENT = !0);
-       for (let tV = 1; tV <= 6; ++tV) XV["UV" + tV] = !!XV._needUVs && VV.isVerticesDataPresent(`uv${1===tV?"":tV}`);
- ... (16 more removed lines; see GitHub link above)
+           if (this._activeParticleSystems) {
+             const UU = this._activeParticleSystems.length;
+             for (let oU = 0; oU < UU; oU++) this._activeParticleSystems.data[oU].animate()
+           }
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let RU = 0, DU = this._beforeEvaluateActiveMeshStage; RU < DU.length; RU++) {
+           DU[RU].action()
+         }
+         const UU = this.getActiveMeshCandidates(),
+           oU = UU.length,
+           yU = SU.c.Enabled,
+           qU = this.customLODSelector;
+         for (let RU = 0; RU < oU; RU++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2083-L2092` → after: `L8975-L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8975-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L8975-L9053) · [Before (L2083-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2083-L2092)

```diff
-             const IV = !0 === XV.MULTIVIEW,
-               SV = 2 * XV.BonesPerMesh + (IV ? 1 : 0);
-             if (QV.get(VV.skeleton) !== SV) {
-               QV.set(VV.skeleton, SV);
-               const PV = pV.QL().getCaps().maxVertexUniformVectors;
-               if (PV && !oV.has(VV.skeleton)) {
-                 const pV = 4 * XV.BonesPerMesh,
-                   fV = IV ? BV : DV,
-                   SV = Math.max(PV - fV, 0);
-                 (pV > SV || IV && 3 * pV > PV) && (oV.add(VV.skeleton), tV.d.Warn(`Skeleton "${VV.skeleton.name}": ${VV.skeleton.bones.length} bones stored as vertex uniforms use ${pV} of ~${SV} usable uniform vectors${IV?" (multiview)":""} on a device reporting ${PV}. This can e … [truncated]
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let UU = 0; UU < this.TY.length; UU++) {
+             const oU = this.TY[UU];
+             if (!oU.isStarted() || !oU.emitter) continue;
+             const yU = oU.emitter;
+             yU.position && !yU.isEnabled() || (this._activeParticleSystems.push(oU), oU.animate(), this._renderingManager.dispatchParticles(oU))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(UU) {
+         this._skeletonsEnabled && UU.skeleton && (this._activeSkeletons.pushNoDuplicate(UU.skeleton) && (UU.skeleton.prepare(), this._activeBones.addCount(UU.skeleton.bones.length, !1)), UU.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(UU) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2096-L2109` → after: `L9058-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9058-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9058-L9085) · [Before (L2096-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2096-L2109)

```diff
-         } else XV.NUM_BONE_INFLUENCERS = 0, XV.BonesPerMesh = 0, void 0 !== XV.BONETEXTURE && (XV.BONETEXTURE = !1)
-       }(VV, XV), fV && function(VV, XV) {
-         const PV = VV.morphTargetManager;
-         PV ? (XV.MORPHTARGETS_UV = PV.supportsUVs && XV.UV1, XV.MORPHTARGETS_UV2 = PV.supportsUV2s && XV.UV2, XV.MORPHTARGETS_TANGENT = PV.supportsTangents && XV.TANGENT, XV.MORPHTARGETS_NORMAL = PV.supportsNormals && XV.NORMAL, XV.MORPHTARGETS_POSITION = PV.supportsPositions, XV … [truncated]
-       }(VV, XV), SV && function(VV, XV) {
-         const PV = VV.bakedVertexAnimationManager;
-         XV.BAKED_VERTEX_ANIMATION_TEXTURE = !(!PV || !PV.isEnabled)
-       }(VV, XV), !0
-     }
- 
-     function qV(VV, XV) {
-       if (VV.activeCamera) {
-         const PV = XV.MULTIVIEW;
-         XV.MULTIVIEW = null !== VV.activeCamera.outputRenderTarget && VV.activeCamera.outputRenderTarget.getViewCount() > 1, XV.MULTIVIEW != PV && XV.markAsUnprocessed()
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const oU = this.getBoundingBoxRenderer?.();
+             oU && !UU && (UU = oU.renderList.length > 0 ? oU.renderList.data.slice() : [], UU.length = oU.renderList.length);
+             for (let UU = 0, yU = this._cameraDrawRenderTargetStage; UU < yU.length; UU++) {
+               DU = yU[UU].action(this.activeCamera) || DU
+             }
+             oU && UU && (oU.renderList.data = UU, oU.renderList.length = UU.length)
+           }
+           this._intermediateRendering = !1
+         }
+         DU && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || UU._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let qU = 0, kU = this._beforeCameraDrawStage; qU < kU.length; qU++) {
+           kU[qU].action(this.activeCamera)
+         }
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const VU = RU.snapshotRendering && 1 === RU.snapshotRenderingMode;
+ ... (12 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2111-L2174` → after: `L9087-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9087-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9087-L9113) · [Before (L2111-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2111-L2174)

```diff
-     }
- 
-     function GV(VV, XV, PV) {
-       const tV = XV.ORDER_INDEPENDENT_TRANSPARENCY,
-         pV = XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
-       XV.ORDER_INDEPENDENT_TRANSPARENCY = VV.useOrderIndependentTransparency && PV, XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !VV.QL().getCaps().textureFloatLinearFiltering, tV === XV.ORDER_INDEPENDENT_TRANSPARENCY && pV === XV.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || XV.markAsU … [truncated]
-     }
- 
-     function JV(VV, XV, PV) {
-       const tV = XV.PREPASS;
-       if (!XV._arePrePassDirty) return;
-       const pV = [{
-         type: 1,
-         define: "PREPASS_POSITION",
-         index: "PREPASS_POSITION_INDEX"
-       }, {
- ... (48 more removed lines; see GitHub link above)
+       _processSubCameras(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === UU.cameraRigMode || UU._renderingMultiview) return UU._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(UU, void 0, oU), void this.onAfterRenderCameraObservable.notifyObservers(UU);
+         if (UU._useMultiviewToSingleView) this._renderMultiviewToSingleView(UU);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(UU);
+           for (let oU = 0; oU < UU._rigCameras.length; oU++) this._renderForCamera(UU._rigCameras[oU], UU)
+         }
+         this._activeCamera = UU, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(UU)
+       }
+       _checkIntersections() {
+         for (let UU = 0; UU < this._meshesForIntersections.length; UU++) {
+           const oU = this._meshesForIntersections.data[UU];
+           if (oU.actionManager)
+             for (let UU = 0; oU.actionManager && UU < oU.actionManager.actions.length; UU++) {
+               const yU = oU.actionManager.actions[UU];
+ ... (11 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2180-L2228` → after: `L9116-L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9116-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9116-L9131) · [Before (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2180-L2228)

```diff
-       XV.PREPASS != tV && (XV.markAsUnprocessed(), XV.markAsImageProcessingDirty())
-     }
- 
-     function NV(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
-       pV && pV.push("Light" + VV), fV || (XV.push("vLightData" + VV, "vLightDiffuse" + VV, "vLightSpecular" + VV, "vLightDirection" + VV, "vLightWidth" + VV, "vLightHeight" + VV, "vLightFalloff" + VV, "vLightGround" + VV, "vSliceData" + VV, "vSliceRanges" + VV, "lightMatrix" + VV … [truncated]
-     }
- 
-     function RV(VV, XV, PV) {
-       const tV = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
-       PV && tV.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
- ... (33 more removed lines; see GitHub link above)
+       _advancePhysicsEngineStep(UU) {}
+       _animate(UU) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let UU = Math.max(ky.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ky.MaxDeltaTime)) + this._timeAccumulator;
+           const oU = this._engine.getTimeStep(),
+             yU = 1e3 / oU / 1e3;
+           let qU = 0;
+           const RU = this._engine.getLockstepMaxSteps();
+           let DU = Math.floor(UU / oU);
+           for (DU = Math.min(DU, RU); UU > 0 && qU < DU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = oU * yU, this._animate(oU), this.onAfterAnimationsObservable.notifyObservers(this), this.N9 && this._advancePhysicsEngineStep(oU), this.onAfterStepO … [truncated]
+           this._timeAccumulator = UU < 0 ? 0 : UU
+         } else {
+           const UU = this.useConstantAnimationDeltaTime ? 16 : Math.max(ky.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ky.MaxDeltaTime));
+           this._animationRatio = .06 * UU, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.N9 && this._advancePhysicsEngineStep(UU)
+         }
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2230-L2231` → after: `L9133-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9133-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9133-L9134) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2230-L2231)

```diff
-       getEffect() {
-         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2233-L2234` → after: `L9136-L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9136-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9136-L9141) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2233-L2234)

```diff
-       isReady(VV, XV) {
-         return !!VV && (!this._storeEffectOnSubMeshes || (!VV.YF || 0 === VV.YF.length || this.isReadyForSubMesh(VV, VV.YF[0], XV)))
+       _checkCameraRenderTarget(UU) {
+         if (UU?.outputRenderTarget && !UU?.isRigCamera && (UU.outputRenderTarget._cleared = !1), UU?.rigCameras?.length)
+           for (let oU = 0; oU < UU.rigCameras.length; ++oU) {
+             const yU = UU.rigCameras[oU].outputRenderTarget;
+             yU && (yU._cleared = !1)
+           }
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2236-L2238` → after: `L9143-L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9143-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9143-L9282) · [Before (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2236-L2238)

```diff
-       _isReadyForSubMesh(VV) {
-         const XV = VV.materialDefines;
-         return !(this.checkReadyOnEveryCall || !VV.effect || !XV || XV._renderId !== this.xJ().getRenderId())
+       resetDrawCache(UU) {
+         if (this.meshes)
+           for (const oU of this.meshes) oU.resetDrawCache(UU)
+       }
+       _renderWithFrameGraph() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           oU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, UU)
+           for (const yU of this.cameras)
+             if (yU.update(), 0 !== yU.cameraRigMode)
+               for (let UU = 0; UU < yU._rigCameras.length; UU++) yU._rigCameras[UU].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(oU)
+         } finally {
+           this._renderingMeshEvaluationDepth--
+ ... (124 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2240-L2241` → after: `L9284-L9285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9284-L9285) · [Before (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2240-L2241)

```diff
-       bindOnlyWorldMatrix(VV) {
-         this._activeEffect.setMatrix("world", VV)
+       freezeMaterials() {
+         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].freeze()
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2243-L2244` → after: `L9287-L9288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9287-L9288) · [Before (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2243-L2244)

```diff
-       bindOnlyNormalMatrix(VV) {
-         this._activeEffect.setMatrix("normalMatrix", VV)
+       unfreezeMaterials() {
+         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].unfreeze()
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2246-L2247` → after: `L9290-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9290-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9290-L9325) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2246-L2247)

```diff
-       bind(VV, XV) {
-         XV && this.bindForSubMesh(VV, XV, XV.YF[0])
+       dispose() {
+         if (this.FQ) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const UU of this._activeAnimatables) UU.onAnimationEndObservable.clear(), UU.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const UU = this._activeRequests.slice();
+         for (const DU of UU) DU.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.fW.notifyObservers(this)
+         } catch (RU) {
+           yy.d.Error("An error occurred while calling onDisposeObservable!", RU)
+         }
+         this.detachControl();
+ ... (20 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2249-L2252` → after: `L9327-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9327-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9327-L9331) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2249-L2252)

```diff
-       _afterBind(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           PV = arguments.length > 2 ? arguments[2] : void 0;
-         super._afterBind(VV, XV, PV), this.xJ()._cachedEffect = XV, PV ? PV._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+       _disposeList(UU, oU) {
+         const yU = UU.slice(0);
+         oU = oU ?? (UU => UU.dispose());
+         for (const qU of yU) oU(qU);
+         UU.length = 0
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2254-L2256` → after: `L9333-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9333-L9334) · [Before (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2254-L2256)

```diff
-       _mustRebind(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         return PV._drawWrapper._forceRebindOnNextCall || VV.isCachedMaterialInvalid(this, XV, tV)
+       get FQ() {
+         return this._isDisposed
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2258-L2259` → after: `L9336-L9340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9336-L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9336-L9340) · [Before (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2258-L2259)

```diff
-       dispose(VV, XV, PV) {
-         this._activeEffect = void 0, super.dispose(VV, XV, PV)
+       clearCachedVertexData() {
+         for (let UU = 0; UU < this.meshes.length; UU++) {
+           const oU = this.meshes[UU].geometry;
+           oU && oU.clearCachedData()
+         }
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2261-L2294` → after: `L9342-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9342-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9342-L9344) · [Before (L2261-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2261-L2294)

```diff
-     }
-   },
-   43678: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => fV,
-       e: () => pV
-     });
-     const tV = new WeakMap;
- 
-     function pV(VV) {
-       const XV = VV.getVertexBuffers();
-       if (!XV) return null;
-       let PV = tV.get(VV);
-       if (PV) {
-         let VV = !1;
-         for (const tV in XV)
- ... (18 more removed lines; see GitHub link above)
+       cleanCachedTextureBuffer() {
+         for (const UU of this.textures) {
+           UU._buffer && (UU._buffer = null)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2297-L2326` → after: `L9347-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9347-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9347-L9357) · [Before (L2297-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2297-L2326)

```diff
-       return PV
-     }
- 
-     function fV(VV, XV) {
-       XV.forEach(((XV, PV) => {
-         const tV = `vp_${PV}_info`;
-         VV.setFloat4(tV, XV.offset, XV.stride, XV.type, XV.normalized ? 1 : 0)
-       }))
-     }
-   },
-   43643: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => SV,
-       g: () => gV
-     });
-     var tV = PV(43335),
- ... (14 more removed lines; see GitHub link above)
+       getWorldExtends(UU) {
+         const oU = new nU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           yU = new nU.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         UU = UU || (() => !0);
+         const qU = this.meshes.filter(UU);
+         for (const RU of qU) {
+           if (RU.computeWorldMatrix(!0), !RU.ZY || 0 === RU.ZY.length || RU.infiniteDistance) continue;
+           const UU = RU.n_(),
+             qU = UU.boundingBox.minimumWorld,
+             DU = UU.boundingBox.maximumWorld;
+           nU.q.CheckExtends(qU, oU, yU), nU.q.CheckExtends(DU, oU, yU)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2328-L2334` → after: `L9359-L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9359-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9359-L9364) · [Before (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2328-L2334)

```diff
-         static extractMinAndMax(VV, XV, PV, tV, pV, fV) {
-           for (let IV = XV, SV = XV * tV; IV < XV + PV; IV++, SV += tV) {
-             const XV = VV[SV],
-               PV = VV[SV + 1],
-               tV = VV[SV + 2];
-             pV.minimizeInPlaceFromFloats(XV, PV, tV), fV.maximizeInPlaceFromFloats(XV, PV, tV)
-           }
+         return oU.x === Number.MAX_VALUE ? {
+           min: nU.q.Zero(),
+           max: nU.q.Zero()
+         } : {
+           min: oU,
+           max: yU
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2379-L2388` → after: `L9367-L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9367-L9368) · [Before (L2379-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2379-L2388)

```diff
-     }
- 
-     function gV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         fV = arguments.length > 4 ? arguments[4] : void 0;
-       const SV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         gV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return fV || (fV = 3), IV.extractMinAndMax(VV, XV, PV, fV, SV, gV), tV && (SV.x -= SV.x * tV.x + tV.y, SV.y -= SV.y * tV.x + tV.y, SV.z -= SV.z * tV.x + tV.y, gV.x += gV.x * tV.x + tV.y, gV.y += gV.y * tV.x + tV.y, gV.z += gV.z * tV.x + tV.y), {
-         minimum: SV,
-         maximum: gV
+       createPickingRay(UU, oU, yU, qU) {
+         throw (0, lU.k)("Ray")
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2390-L2405` → after: `L9370-L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9370-L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9370-L9371) · [Before (L2390-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2390-L2405)

```diff
-     }
-   },
-   43622: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => ZV
-     });
-     var tV, pV = PV(43483),
-       fV = PV(43626),
-       IV = PV(43635),
-       SV = PV(43643),
-       gV = PV(43645),
-       jV = PV(43221);
-     class ZV {
-       get materialDefines() {
-         const VV = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof VV ? null : VV
+       createPickingRayToRef(UU, oU, yU, qU, RU) {
+         throw (0, lU.k)("Ray")
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2407-L2408` → after: `L9373-L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9373-L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9373-L9374) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2407-L2408)

```diff
-       set materialDefines(VV) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = VV
+       createPickingRayInCameraSpace(UU, oU, yU) {
+         throw (0, lU.k)("Ray")
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2410-L2414` → after: `L9376-L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9376-L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9376-L9377) · [Before (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2410-L2414)

```diff
-       _getDrawWrapper(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         VV = VV ?? this._engine.currentRenderPassId;
-         let PV = this._drawWrappers[VV];
-         return !PV && XV && (this._drawWrappers[VV] = PV = new gV.e(this._mesh.xJ().QL())), PV
+       createPickingRayInCameraSpaceToRef(UU, oU, yU, qU) {
+         throw (0, lU.k)("Ray")
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2416-L2418` → after: `L9379-L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9379-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9379-L9381) · [Before (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2416-L2418)

```diff
-       _removeDrawWrapper(VV) {
-         let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[VV]?.dispose(XV), this._drawWrappers[VV] = void 0
+       OP(UU, oU, yU, qU, RU, DU) {
+         const VU = (0, lU.k)("Ray", !0);
+         return VU && yy.d.Warn(VU), new PU.d
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2420-L2421` → after: `L9383-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9383-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9383-L9385) · [Before (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2420-L2421)

```diff
-       get effect() {
-         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
+       pickWithBoundingInfo(UU, oU, yU, qU, RU) {
+         const DU = (0, lU.k)("Ray", !0);
+         return DU && yy.d.Warn(DU), new PU.d
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2423-L2424` → after: `L9387-L9388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9387-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9387-L9388) · [Before (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2423-L2424)

```diff
-       get _drawWrapper() {
-         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
+       pickWithRay(UU, oU, yU, qU) {
+         throw (0, lU.k)("Ray")
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2426-L2427` → after: `L9390-L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9390-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9390-L9391) · [Before (L2426-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2426-L2427)

```diff
-       get _drawWrapperOverride() {
-         return this._mainDrawWrapperOverride
+       multiPick(UU, oU, yU, qU, RU) {
+         throw (0, lU.k)("Ray")
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2429-L2430` → after: `L9393-L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9393-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9393-L9394) · [Before (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2429-L2430)

```diff
-       _setMainDrawWrapperOverride(VV) {
-         this._mainDrawWrapperOverride = VV
+       multiPickWithRay(UU, oU, yU) {
+         throw (0, lU.k)("Ray")
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2432-L2437` → after: `L9396-L9397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9396-L9397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9396-L9397) · [Before (L2432-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2432-L2437)

```diff
-       setEffect(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           PV = arguments.length > 2 ? arguments[2] : void 0,
-           tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const pV = this._drawWrapper;
-         pV.setEffect(VV, XV, tV), void 0 !== PV && (pV.materialContext = PV), VV || (pV.defines = null, pV.materialContext = void 0)
+       setPointerOverMesh(UU, oU, yU) {
+         this._inputManager.setPointerOverMesh(UU, oU, yU)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2439-L2443` → after: `L9399-L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9399-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9399-L9420) · [Before (L2439-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2439-L2443)

```diff
-       resetDrawCache(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._drawWrappers) {
-           if (void 0 !== VV) return void this._removeDrawWrapper(VV, !0, XV);
-           for (const VV of this._drawWrappers) VV?.dispose(XV)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
+       }
+       _rebuildGeometries() {
+         for (const UU of this.geometries) UU._rebuild();
+         for (const UU of this.meshes) UU._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const UU of this._components) UU.rebuild();
+         for (const UU of this.TY) UU.rebuild();
+         if (this.spriteManagers)
+           for (const UU of this.spriteManagers) UU.rebuild()
+       }
+       _rebuildTextures() {
+         for (const UU of this.textures) UU._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2445` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9422) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2445)

```diff
-         this._drawWrappers = []
+         return qU
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2447-L2448` → after: `L9424-L9425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9424-L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9424-L9425) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2447-L2448)

```diff
-       static AddToMesh(VV, XV, PV, tV, pV, fV, IV) {
-         return new ZV(VV, XV, PV, tV, pV, fV, IV, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
+       getMeshesByTags(UU, oU) {
+         return this._getByTags(this.meshes, UU, oU)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2450-L2453` → after: `L9427-L9428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9427-L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9427-L9428) · [Before (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2450-L2453)

```diff
-       constructor(VV, XV, PV, tV, pV, fV, IV) {
-         let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
-           gV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
-         this.materialIndex = VV, this.verticesStart = XV, this.verticesCount = PV, this.indexStart = tV, this.indexCount = pV, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+       getCamerasByTags(UU, oU) {
+         return this._getByTags(this.cameras, UU, oU)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2455-L2456` → after: `L9430-L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9430-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9430-L9431) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2455-L2456)

```diff
-       get IsGlobal() {
-         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
+       getLightsByTags(UU, oU) {
+         return this._getByTags(this.lights, UU, oU)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2458-L2459` → after: `L9433-L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9433-L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9433-L9434) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2458-L2459)

```diff
-       oR() {
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.oR() : this._boundingInfo
+       getMaterialByTags(UU, oU) {
+         return this._getByTags(this.materials, UU, oU).concat(this._getByTags(this.multiMaterials, UU, oU))
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2461-L2462` → after: `L9436-L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9436-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9436-L9437) · [Before (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2461-L2462)

```diff
-       setBoundingInfo(VV) {
-         return this._boundingInfo = VV, this
+       getTransformNodesByTags(UU, oU) {
+         return this._getByTags(this.transformNodes, UU, oU)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2464-L2465` → after: `L9439-L9443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9439-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9439-L9443) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2464-L2465)

```diff
-       getMesh() {
-         return this._mesh
+       setRenderingOrder(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(UU, oU, yU, qU)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2467-L2468` → after: `L9445-L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9445-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9445-L9525) · [Before (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2467-L2468)

```diff
-       getRenderingMesh() {
-         return this._renderingMesh
+       setRenderingAutoClearDepthStencil(UU, oU) {
+         let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(UU, oU, yU, qU)
+       }
+       getAutoClearDepthStencilSetup(UU) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(UU)
+       }
+       _forceBlockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism = UU
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(UU) {
+         this._blockMaterialDirtyMechanism !== UU && (this._blockMaterialDirtyMechanism = UU, UU || this.markAllMaterialsAsDirty(127))
+ ... (65 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2470-L2471` → after: `L9527-L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9527-L9528) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2470-L2471)

```diff
-       getReplacementMesh() {
-         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
+       getPerfCollector() {
+         throw (0, lU.k)("performanceViewerSceneExtension")
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2473-L2475` → after: `L9530-L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9530-L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9530-L9531) · [Before (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2473-L2475)

```diff
-       getEffectiveMesh() {
-         const VV = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
-         return VV || this._renderingMesh
+       setActiveCameraByID(UU) {
+         return this.setActiveCameraById(UU)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2477-L2485` → after: `L9533-L9534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9533-L9534) · [Before (L2477-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2477-L2485)

```diff
-       NL() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         const XV = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
-         if (!XV) return VV && this._mesh.xJ()._hasDefaultMaterial ? this._mesh.xJ().defaultMaterial : null;
-         if (this._isMultiMaterial(XV)) {
-           const VV = XV.getSubMaterial(this.materialIndex);
-           return this._currentMaterial !== VV && (this._currentMaterial = VV, this.resetDrawCache()), VV
-         }
-         return XV
+       getMaterialByID(UU) {
+         return this.getMaterialById(UU)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2487-L2488` → after: `L9536-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9536-L9537) · [Before (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2487-L2488)

```diff
-       _isMultiMaterial(VV) {
-         return void 0 !== VV.getSubMaterial
+       getLastMaterialByID(UU) {
+         return this.getLastMaterialById(UU)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2490-L2503` → after: `L9539-L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9539-L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9539-L9540) · [Before (L2490-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2490-L2503)

```diff
-       refreshBoundingInfo() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (VV || (VV = this._renderingMesh.getVerticesData(pV.k.PositionKind)), !VV) return this._boundingInfo = this._mesh.oR(), this;
-         const XV = this._renderingMesh.EfV();
-         let PV;
-         if (0 === this.indexStart && this.indexCount === XV.length) {
-           const VV = this._renderingMesh.oR();
-           PV = {
-             minimum: VV.minimum.clone(),
-             maximum: VV.maximum.clone()
-           }
-         } else PV = (0, SV.e)(VV, XV, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
-         return this._boundingInfo ? this._boundingInfo.reConstruct(PV.minimum, PV.maximum) : this._boundingInfo = new IV.e(PV.minimum, PV.maximum), this
+       getTextureByUniqueID(UU) {
+         return this.getTextureByUniqueId(UU)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2505-L2506` → after: `L9542-L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9542-L9543) · [Before (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2505-L2506)

```diff
-       _checkCollision(VV) {
-         return this.oR()._checkCollision(VV)
+       getCameraByID(UU) {
+         return this.getCameraById(UU)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2508-L2510` → after: `L9545-L9546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9545-L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9545-L9546) · [Before (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2508-L2510)

```diff
-       updateBoundingInfo(VV) {
-         let XV = this.oR();
-         return XV || (this.refreshBoundingInfo(), XV = this.oR()), XV && XV.update(VV), this
+       getCameraByUniqueID(UU) {
+         return this.getCameraByUniqueId(UU)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2512-L2514` → after: `L9548-L9549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9548-L9549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9548-L9549) · [Before (L2512-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2512-L2514)

```diff
-       isInFrustum(VV) {
-         const XV = this.oR();
-         return !!XV && XV.isInFrustum(VV, this._mesh.cullingStrategy)
+       getBoneByID(UU) {
+         return this.getBoneById(UU)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2516-L2518` → after: `L9551-L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9551-L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9551-L9552) · [Before (L2516-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2516-L2518)

```diff
-       isCompletelyInFrustum(VV) {
-         const XV = this.oR();
-         return !!XV && XV.isCompletelyInFrustum(VV)
+       getLightByID(UU) {
+         return this.getLightById(UU)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2520-L2521` → after: `L9554-L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9554-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9554-L9555) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2520-L2521)

```diff
-       render(VV) {
-         return this._renderingMesh.render(this, VV, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
+       getLightByUniqueID(UU) {
+         return this.getLightByUniqueId(UU)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2523-L2534` → after: `L9557-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9557-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9557-L9558) · [Before (L2523-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2523-L2534)

```diff
-       _getLinesIndexBuffer(VV, XV) {
-         if (!this._linesIndexBuffer) {
-           const PV = 6 * Math.floor(this.indexCount / 3),
-             tV = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(PV) : new Uint16Array(PV);
-           let pV = 0;
-           if (0 === VV.length)
-             for (let VV = this.indexStart; VV < this.indexStart + this.indexCount; VV += 3) tV[pV++] = VV, tV[pV++] = VV + 1, tV[pV++] = VV + 1, tV[pV++] = VV + 2, tV[pV++] = VV + 2, tV[pV++] = VV;
-           else
-             for (let XV = this.indexStart; XV < this.indexStart + this.indexCount; XV += 3) tV[pV++] = VV[XV], tV[pV++] = VV[XV + 1], tV[pV++] = VV[XV + 1], tV[pV++] = VV[XV + 2], tV[pV++] = VV[XV + 2], tV[pV++] = VV[XV];
-           this._linesIndexBuffer = XV.createIndexBuffer(tV), this._linesIndexCount = tV.length
-         }
-         return this._linesIndexBuffer
+       getParticleSystemByID(UU) {
+         return this.getParticleSystemById(UU)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2536-L2538` → after: `L9560-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9560-L9561) · [Before (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2536-L2538)

```diff
-       canIntersects(VV) {
-         const XV = this.oR();
-         return !!XV && VV.intersectsBox(XV.boundingBox)
+       getGeometryByID(UU) {
+         return this.getGeometryById(UU)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2540-L2554` → after: `L9563-L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9563-L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9563-L9564) · [Before (L2540-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2540-L2554)

```diff
-       intersects(VV, XV, PV, tV, pV) {
-         const fV = this.NL();
-         if (!fV) return null;
-         let IV = 3,
-           SV = !1;
-         switch (fV.fillMode) {
-           case 3:
-           case 5:
-           case 6:
-           case 8:
-             return null;
-           case 7:
-             IV = 1, SV = !0
-         }
-         return 4 === fV.fillMode ? PV.length ? this._intersectLines(VV, XV, PV, this._mesh.intersectionThreshold, tV) : this._intersectUnIndexedLines(VV, XV, PV, this._mesh.intersectionThreshold, tV) : !PV.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(VV, XV … [truncated]
+       getMeshByID(UU) {
+         return this.getMeshById(UU)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2556-L2564` → after: `L9566-L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9566-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9566-L9567) · [Before (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2556-L2564)

```diff
-       _intersectLines(VV, XV, PV, tV, pV) {
-         let IV = null;
-         for (let SV = this.indexStart; SV < this.indexStart + this.indexCount; SV += 2) {
-           const gV = XV[PV[SV]],
-             jV = XV[PV[SV + 1]],
-             ZV = VV.intersectionSegment(gV, jV, tV);
-           if (!(ZV < 0) && ((pV || !IV || ZV < IV.distance) && (IV = new fV.c(null, null, ZV), IV.faceId = SV / 2, pV))) break
-         }
-         return IV
+       getMeshByUniqueID(UU) {
+         return this.getMeshByUniqueId(UU)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2566-L2574` → after: `L9569-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9569-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9569-L9570) · [Before (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2566-L2574)

```diff
-       _intersectUnIndexedLines(VV, XV, PV, tV, pV) {
-         let IV = null;
-         for (let SV = this.verticesStart; SV < this.verticesStart + this.verticesCount; SV += 2) {
-           const PV = XV[SV],
-             gV = XV[SV + 1],
-             jV = VV.intersectionSegment(PV, gV, tV);
-           if (!(jV < 0) && ((pV || !IV || jV < IV.distance) && (IV = new fV.c(null, null, jV), IV.faceId = SV / 2, pV))) break
-         }
-         return IV
+       getLastMeshByID(UU) {
+         return this.getLastMeshById(UU)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2576-L2599` → after: `L9572-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9572-L9573) · [Before (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2576-L2599)

```diff
-       _intersectTriangles(VV, XV, PV, tV, pV, fV, IV) {
-         let SV = null,
-           gV = -1;
-         for (let jV = this.indexStart; jV < this.indexStart + this.indexCount - (3 - tV); jV += tV) {
-           gV++;
-           const tV = PV[jV],
-             ZV = PV[jV + 1],
-             cV = PV[jV + 2];
-           if (pV && 4294967295 === cV) {
-             jV += 2;
-             continue
-           }
-           const bV = XV[tV],
-             kV = XV[ZV],
-             LV = XV[cV];
-           if (!bV || !kV || !LV) continue;
- ... (8 more removed lines; see GitHub link above)
+       getMeshesByID(UU) {
+         return this.getMeshesById(UU)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2601-L2614` → after: `L9575-L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9575-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9575-L9576) · [Before (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2601-L2614)

```diff
-       _intersectUnIndexedTriangles(VV, XV, PV, tV, pV) {
-         let fV = null;
-         for (let IV = this.verticesStart; IV < this.verticesStart + this.verticesCount; IV += 3) {
-           const PV = XV[IV],
-             SV = XV[IV + 1],
-             gV = XV[IV + 2];
-           if (pV && !pV(PV, SV, gV, VV, -1, -1, -1)) continue;
-           const jV = VV.intersectsTriangle(PV, SV, gV);
-           if (jV) {
-             if (jV.distance < 0) continue;
-             if ((tV || !fV || jV.distance < fV.distance) && (fV = jV, fV.faceId = IV / 3, tV)) break
-           }
-         }
-         return fV
+       getTransformNodeByID(UU) {
+         return this.getTransformNodeById(UU)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2616-L2617` → after: `L9578-L9579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9578-L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9578-L9579) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       getTransformNodeByUniqueID(UU) {
+         return this.getTransformNodeByUniqueId(UU)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2619-L2626` → after: `L9581-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9581-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9581-L9582) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2619-L2626)

```diff
-       clone(VV, XV) {
-         const PV = new ZV(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, VV, XV, !1);
-         if (!this.IsGlobal) {
-           const VV = this.oR();
-           if (!VV) return PV;
-           PV._boundingInfo = new IV.e(VV.minimum, VV.maximum)
-         }
-         return PV
+       getTransformNodesByID(UU) {
+         return this.getTransformNodesById(UU)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2628-L2632` → after: `L9584-L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9584-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9584-L9585) · [Before (L2628-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2628-L2632)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.xJ().QL()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const XV = this._mesh.YF.indexOf(this);
-         this._mesh.YF.splice(XV, 1), this.resetDrawCache(void 0, VV)
+       getNodeByID(UU) {
+         return this.getNodeById(UU)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2634-L2646` → after: `L9587-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9587-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9587-L9591) · [Before (L2634-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2634-L2646)

```diff
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(VV, XV, PV, tV, pV) {
-         let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           IV = Number.MAX_VALUE,
-           SV = -Number.MAX_VALUE;
-         const gV = (pV || tV).EfV();
-         for (let jV = XV; jV < XV + PV; jV++) {
-           const VV = gV[jV];
-           VV < IV && (IV = VV), VV > SV && (SV = VV)
-         }
-         return new ZV(VV, IV, SV - IV + 1, XV, PV, tV, pV, fV)
+       getLastEntryByID(UU) {
+         return this.getLastEntryById(UU)
+       }
+       getLastSkeletonByID(UU) {
+         return this.getLastSkeletonById(UU)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2648` → after: `L9593-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9593-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/313.js#L9593-L9692) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/313.js#L2648)

```diff
-     }(tV = ZV.prototype).projectToRef ?? (tV.projectToRef = (0, jV.j)("SubMesh", "projectToRef"))
+     }
+     ky.FOGMODE_NONE = 0, ky.FOGMODE_EXP = 1, ky.FOGMODE_EXP2 = 2, ky.FOGMODE_LINEAR = 3, ky.MinDeltaTime = 1, ky.MaxDeltaTime = 1e3, ky._OriginalDefaultMaterialFactory = ky.DefaultMaterialFactory;
+     let My = !1;
+ 
+     function Zy() {
+       My || (My = !0, (0, qy.e)("BABYLON.Scene", ky))
+     }(fU = ky.prototype).sortActiveAnimatables ?? (fU.sortActiveAnimatables = (0, lU.h)("Scene", "sortActiveAnimatables")), (Uo = ky.prototype).beginWeightedAnimation ?? (Uo.beginWeightedAnimation = (0, lU.h)("Scene", "beginWeightedAnimation")), (oo = ky.prototype).beginAnimation … [truncated]
+   },
+   43553: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       f: () => RU
+     });
+     class qU {}
+     qU.NAME_EFFECTLAYER = "EffectLayer", qU.NAME_LAYER = "Layer", qU.NAME_LENSFLARESYSTEM = "LensFlareSystem", qU.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", qU.NAME_PARTICLESYSTEM = "ParticleSystem", qU.NAME_GAMEPAD = "Gamepad", qU.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class RU extends Array {
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314];
+ export const ids = [314, 703];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   55377: (VV, XV, PV) => {
+   43243: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L185` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L10) · [Before (L8-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L185)

```diff
-     class tV {}
-     tV.AUTOSAMPLERSUFFIX = "Sampler", tV.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", tV.ALPHA_DISABLE = 0, tV.ALPHA_ADD = 1, tV.ALPHA_COMBINE = 2, tV.ALPHA_SUBTRACT = 3, tV.ALPHA_MULTIPLY = 4, tV.ALPHA_MAXIMIZED = 5, tV.ALPHA_ONEONE = 6, tV.ALPHA_PREMULTIPLIED = 7, tV.ALPH … [truncated]
-   },
-   55363: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => gV
-     });
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(43582),
-       SV = PV(43552);
-     let gV = (() => {
-       var VV;
-       let XV, PV, gV, jV, ZV = IV.e,
-         cV = [];
- ... (162 more removed lines; see GitHub link above)
+     class qU {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L187-L188` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L12-L13) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L187-L188)

```diff
-       update(VV) {
-         this.updateMipLevel(VV, 0)
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersStore : qU.ShadersStoreWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L190-L229` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L15-L16) · [Before (L190-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L190-L229)

```diff
-       updateMipLevel(VV, XV) {
-         this._getEngine().updateRawTexture(this._texture, VV, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, XV), this._waitingForData = !1
-       }
-       clone() {
-         if (!this._texture) return super.clone();
-         const VV = new pV(null, this.getSize().width, this.getSize().height, this.format, this.xJ(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
-         return VV._texture = this._texture, this._texture.incrementReferences(), VV
-       }
-       isReady() {
-         return super.isReady() && !this._waitingForData
-       }
-       static CreateLuminanceTexture(VV, XV, PV, tV) {
-         return new pV(VV, XV, PV, 1, tV, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
-       }
-       static CreateLuminanceAlphaTexture(VV, XV, PV, tV) {
-         return new pV(VV, XV, PV, 2, tV, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
- ... (24 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.IncludesShadersStore : qU.IncludesShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L233-L235` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L23) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L233-L235)

```diff
-   55414: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV.b
+   66775: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       postprocessVertexShader: () => VU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L237-L350` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L31) · [Before (L237-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/314.js#L237-L350)

```diff
-     var tV = PV(43757);
-     (0, tV.d)()
-   },
-   55365: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => tV.e
-     });
-     var tV = PV(43776);
-     (0, tV.f)()
-   },
-   43776: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => bV,
-       f: () => TV
-     });
-     var tV, pV, fV = PV(40089),
- ... (98 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "postprocessVertexShader",
+       DU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     qU.c.ShadersStore[RU] || (qU.c.ShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   43787: (VV, XV, PV) => {
+   43449: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L9` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L8) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L9)

```diff
-       c: () => lV,
-       d: () => UV,
-       g: () => sV,
-       h: () => YV,
+       b: () => hU,
+       e: () => TU,
+       f: () => MU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L11` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L10-L12) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L11)

```diff
-       m: () => nV
+       k: () => ZU,
+       l: () => kU,
+       p: () => nU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L13-L45` → after: `L14-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L14-L25) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L13-L45)

```diff
-     var tV = PV(43358),
-       pV = PV(43431),
-       fV = PV(39969),
-       IV = PV(43483),
-       SV = PV(43789),
-       gV = PV(43669),
-       jV = PV(43386),
-       ZV = PV(43665),
-       cV = PV(39991),
-       bV = PV(43659),
-       kV = PV(43650),
-       LV = PV(43678),
-       TV = PV(40011);
-     const wV = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var qU = yU(41680),
+       RU = yU(43452);
+ 
+     function DU(UU, oU, yU, qU) {
+       switch (oU) {
+         case 5120: {
+           let oU = UU.getInt8(yU);
+           return qU && (oU = Math.max(oU / 127, -1)), oU
+         }
+         case 5121: {
+           let oU = UU.getUint8(yU);
+           return qU && (oU /= 255), oU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L48-L49` → after: `L46-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L46-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L46-L75) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L49)

```diff
-       get shaderPath() {
-         return this._shaderPath
+     }
+ 
+     function VU(UU, oU, yU, qU, DU) {
+       switch (oU) {
+         case 5120:
+           qU && (DU = Math.round(127 * DU)), UU.setInt8(yU, DU);
+           break;
+         case 5121:
+           qU && (DU = Math.round(255 * DU)), UU.setUint8(yU, DU);
+           break;
+         case 5122:
+           qU && (DU = Math.round(32767 * DU)), UU.setInt16(yU, DU, !0);
+           break;
+         case 5123:
+           qU && (DU = Math.round(65535 * DU)), UU.setUint16(yU, DU, !0);
+           break;
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L51-L52` → after: `L77-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L77-L93) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L51-L52)

```diff
-       set shaderPath(VV) {
-         this._shaderPath = VV
+     }
+ 
+     function kU(UU) {
+       switch (UU) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L54-L55` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L95-L117) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L54-L55)

```diff
-       get options() {
-         return this._options
+     }
+ 
+     function MU(UU, oU, yU, qU, RU, MU, ZU, nU) {
+       const TU = new Array(qU),
+         hU = new Array(qU);
+       if (UU instanceof Array) {
+         let RU = oU / 4;
+         const DU = yU / 4;
+         for (let oU = 0; oU < MU; oU += qU) {
+           for (let oU = 0; oU < qU; oU++) TU[oU] = hU[oU] = UU[RU + oU];
+           nU(hU, oU);
+           for (let oU = 0; oU < qU; oU++) TU[oU] !== hU[oU] && (UU[RU + oU] = hU[oU]);
+           RU += DU
+         }
+       } else {
+         const PU = ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L57-L58` → after: `L119-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L119-L128) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L57-L58)

```diff
-       get isMultiview() {
-         return this._multiview
+     }
+ 
+     function ZU(UU, oU, yU, RU, DU, VU, ZU, nU) {
+       const TU = oU * kU(yU),
+         hU = ZU * oU;
+       if (5126 !== yU || DU !== TU) {
+         const qU = new Float32Array(hU);
+         return MU(UU, RU, DU, oU, yU, hU, VU, ((UU, yU) => {
+           for (let RU = 0; RU < oU; RU++) qU[yU + RU] = UU[RU]
+         })), qU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L60-L61` → after: `L130-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L130-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L130-L139) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L60-L61)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== RU || UU.length !== hU) {
+         if (UU instanceof Array) {
+           const oU = RU / 4;
+           return UU.slice(oU, oU + hU)
+         }
+         if (ArrayBuffer.isView(UU)) {
+           const oU = UU.byteOffset + RU;
+           return 0 !== (3 & oU) && (qU.d.Warn("Float array must be aligned to 4-bytes border"), nU = !0), nU ? new Float32Array(UU.buffer.slice(oU, oU + hU * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(UU.buffer, oU, hU)
+         }
+         return new Float32Array(UU, RU, hU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L63-L64` → after: `L141-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L141-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L141-L180) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L63-L64)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       return nU ? UU.slice() : UU
+     }
+ 
+     function nU(UU, oU, yU, RU, DU, VU, ZU) {
+       const nU = kU(yU),
+         TU = function(UU) {
+           switch (UU) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L66-L67` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L182-L193) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L66-L67)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       let PU, pU = RU;
+       ArrayBuffer.isView(UU) ? (PU = UU.buffer, pU += UU.byteOffset) : PU = UU;
+       if (pU + (VU - 1) * DU + oU * nU > PU.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const mU = oU * nU;
+       if (DU < mU) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (DU !== mU) {
+         const UU = new TU(hU),
+           yU = new Uint8Array(PU, pU),
+           qU = new Uint8Array(UU.buffer),
+           RU = oU * nU;
+         for (let oU = 0, kU = 0, MU = 0; oU < VU; oU++, kU += DU, MU += RU) qU.set(yU.subarray(kU, kU + RU), MU);
+         return UU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L69-L70` → after: `L195-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L195-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L195-L225) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L69-L70)

```diff
-       _checkUniform(VV) {
-         -1 === this._options.uniforms.indexOf(VV) && this._options.uniforms.push(VV)
+       return 1 !== nU && 0 !== (pU & nU - 1) && (qU.d.Warn("Array must be aligned to border of element size. Data will be copied."), ZU = !0), ZU ? new TU(PU.slice(pU, pU + hU * nU)) : new TU(PU, pU, hU)
+     }
+ 
+     function TU(UU, oU, yU, RU, DU, VU, ZU, nU) {
+       const TU = oU * kU(yU),
+         hU = ZU * oU;
+       if (nU.length !== hU) throw new Error("Output length is not valid");
+       if (5126 === yU && DU === TU)
+         if (UU instanceof Array) {
+           const oU = RU / 4;
+           nU.set(UU, oU)
+         } else if (ArrayBuffer.isView(UU)) {
+         const oU = UU.byteOffset + RU;
+         if (0 !== (3 & oU)) return qU.d.Warn("Float array must be aligned to 4-bytes border"), void nU.set(new Float32Array(UU.buffer.slice(oU, oU + hU * Float32Array.BYTES_PER_ELEMENT)));
+         const yU = new Float32Array(UU.buffer, oU, hU);
+         nU.set(yU)
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L72-L73` → after: `L227-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L227-L247) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L72-L73)

```diff
-       setTexture(VV, XV) {
-         return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._textures[VV] = XV, this
+       return 4 === UU.BYTES_PER_ELEMENT
+     }
+ 
+     function PU(UU) {
+       const oU = UU.buffer;
+       if (oU instanceof ArrayBuffer) return UU;
+       const yU = new ArrayBuffer(UU.byteLength);
+       return new Uint8Array(yU).set(new Uint8Array(oU, UU.byteOffset, UU.byteLength)), yU
+     }
+   },
+   43265: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => aU,
+       g: () => sU,
+       i: () => rU,
+       h: () => HU,
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L75-L76` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L249-L250) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L75-L76)

```diff
-       setInternalTexture(VV, XV) {
-         return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._internalTextures[VV] = XV, this
+       isValid(UU) {
+         return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L78-L79` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L252-L274) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L78-L79)

```diff
-       removeTexture(VV) {
-         delete this._textures[VV]
+       process(UU, oU, yU) {
+         let qU = "";
+         if (this.line) {
+           let yU = this.line;
+           const RU = oU.processor;
+           if (RU) {
+             RU.lineProcessor && (yU = RU.lineProcessor(yU, oU.isFragment, oU.processingContext));
+             const qU = oU.processor?.attributeKeywordName ?? "attribute",
+               DU = oU.isFragment && oU.processor?.varyingFragmentKeywordName ? oU.processor?.varyingFragmentKeywordName : !oU.isFragment && oU.processor?.varyingVertexKeywordName ? oU.processor?.varyingVertexKeywordName : "varying";
+             if (!oU.isFragment && RU.attributeProcessor && this.line.startsWith(qU)) yU = RU.attributeProcessor(this.line, UU, oU.processingContext);
+             else if (RU.varyingProcessor && (RU.varyingCheck?.(this.line, oU.isFragment) || !RU.varyingCheck && this.line.startsWith(DU))) yU = RU.varyingProcessor(this.line, oU.isFragment, UU, oU.processingContext);
+             else if (RU.uniformProcessor && RU.uniformRegexp && RU.uniformRegexp.test(this.line)) oU.lookForClosingBracketForUniformBuffer || (yU = RU.uniformProcessor(this.line, oU.isFragment, UU, oU.processingContext));
+             else if (RU.uniformBufferProcessor && RU.uniformBufferRegexp && RU.uniformBufferRegexp.test(this.line)) oU.lookForClosingBracketForUniformBuffer || (yU = RU.uniformBufferProcessor(this.line, oU.isFragment, oU.processingContext), oU.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (RU.textureProcessor && RU.textureRegexp && RU.textureRegexp.test(this.line)) yU = RU.textureProcessor(this.line, oU.isFragment, UU, oU.processingContext);
+             else if ((RU.uniformProcessor || RU.uniformBufferProcessor) && this.line.startsWith("uniform") && !oU.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? RU.uniformProcessor && (yU = RU.uniformProcessor(this.line, oU.isFragment, UU, oU.processingContext)) : RU.uniformBufferProcessor && (yU = RU.uniformBufferProcessor(this.line, oU.isFragment,  … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L81-L82` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L276-L279) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L81-L82)

```diff
-       setTextureArray(VV, XV) {
-         return -1 === this._options.samplers.indexOf(VV) && this._options.samplers.push(VV), this._checkUniform(VV), this._textureArrays[VV] = XV, this
+     }
+     class RU {
+       constructor() {
+         this._lines = []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L84-L85` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L281-L282) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L84-L85)

```diff
-       setExternalTexture(VV, XV) {
-         return -1 === this._options.externalTextures.indexOf(VV) && this._options.externalTextures.push(VV), this._externalTextures[VV] = XV, this
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L87-L88` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L284-L285) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L87-L88)

```diff
-       setFloat(VV, XV) {
-         return this._checkUniform(VV), this._floats[VV] = XV, this
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L90-L91` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L287-L311) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L90-L91)

```diff
-       setInt(VV, XV) {
-         return this._checkUniform(VV), this._ints[VV] = XV, this
+       set lines(UU) {
+         this._lines.length = 0;
+         for (const oU of UU) {
+           if (!oU || "\r" === oU) continue;
+           if ("#" === oU[0]) {
+             this._lines.push(oU);
+             continue
+           }
+           const UU = oU.trim();
+           if (!UU) continue;
+           if (UU.startsWith("//")) {
+             this._lines.push(oU);
+             continue
+           }
+           const yU = UU.indexOf(";");
+           if (-1 === yU) this._lines.push(UU);
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L93-L94` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L313-L320) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L93-L94)

```diff
-       setUInt(VV, XV) {
-         return this._checkUniform(VV), this._uints[VV] = XV, this
+     }
+     class DU extends qU {
+       process(UU, oU, yU) {
+         for (let qU = 0; qU < this.children.length; qU++) {
+           const RU = this.children[qU];
+           if (RU.isValid(UU)) return RU.process(UU, oU, yU)
+         }
+         return ""
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L96-L97` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L322-L325) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L96-L97)

```diff
-       setFloats(VV, XV) {
-         return this._checkUniform(VV), this._floatsArrays[VV] = XV, this
+     }
+     class VU extends qU {
+       isValid(UU) {
+         return this.testExpression.isTrue(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L99-L100` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L327-L330) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L99-L100)

```diff
-       setColor3(VV, XV) {
-         return this._checkUniform(VV), this._colors3[VV] = XV, this
+     }
+     class kU {
+       isTrue(UU) {
+         return !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L102-L103` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L332-L340) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L102-L103)

```diff
-       setColor3Array(VV, XV) {
-         return this._checkUniform(VV), this._colors3Arrays[VV] = XV.reduce(((VV, XV) => (VV.push(XV.r, XV.g, XV.b), VV)), []), this
+       static postfixToInfix(UU) {
+         const oU = [];
+         for (const yU of UU)
+           if (void 0 === kU._OperatorPriority[yU]) oU.push(yU);
+           else {
+             const UU = oU[oU.length - 1],
+               qU = oU[oU.length - 2];
+             oU.length -= 2, oU.push(`(${qU}${yU}${UU})`)
+           } return oU[oU.length - 1]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L105-L106` → after: `L342-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L342-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L342-L375) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L105-L106)

```diff
-       setColor4(VV, XV) {
-         return this._checkUniform(VV), this._colors4[VV] = XV, this
+       static infixToPostfix(UU) {
+         const oU = kU._InfixToPostfixCache.get(UU);
+         if (oU) return oU.accessTime = Date.now(), oU.result;
+         if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
+         const yU = [];
+         let qU = -1;
+         const RU = () => {
+             nU = nU.trim(), "" !== nU && (yU.push(nU), nU = "")
+           },
+           DU = UU => {
+             qU < kU._Stack.length - 1 && (kU._Stack[++qU] = UU)
+           },
+           VU = () => kU._Stack[qU],
+           MU = () => -1 === qU ? "!!INVALID EXPRESSION!!" : kU._Stack[qU--];
+         let ZU = 0,
+           nU = "";
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L108-L109` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L377-L379) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L108-L109)

```diff
-       setColor4Array(VV, XV) {
-         return this._checkUniform(VV), this._colors4Arrays[VV] = XV.reduce(((VV, XV) => (VV.push(XV.r, XV.g, XV.b, XV.a), VV)), []), this
+       static ClearCache() {
+         const UU = Array.from(kU._InfixToPostfixCache.entries()).sort(((UU, oU) => UU[1].accessTime - oU[1].accessTime));
+         for (let oU = 0; oU < kU.InfixToPostfixCacheCleanupSize; oU++) kU._InfixToPostfixCache.delete(UU[oU][0])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L111-L112` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L381-L391) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L111-L112)

```diff
-       setVector2(VV, XV) {
-         return this._checkUniform(VV), this._vectors2[VV] = XV, this
+     }
+     kU.InfixToPostfixCacheLimitSize = 5e4, kU.InfixToPostfixCacheCleanupSize = 25e3, kU._InfixToPostfixCache = new Map, kU._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, kU._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class MU extends kU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = UU, this.not = oU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L114-L115` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L393-L395) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L114-L115)

```diff
-       setVector3(VV, XV) {
-         return this._checkUniform(VV), this._vectors3[VV] = XV, this
+       isTrue(UU) {
+         let oU = void 0 !== UU[this.define];
+         return this.not && (oU = !oU), oU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L117-L118` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L397-L400) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L117-L118)

```diff
-       setVector4(VV, XV) {
-         return this._checkUniform(VV), this._vectors4[VV] = XV, this
+     }
+     class ZU extends kU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) || this.rightOperand.isTrue(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L120-L121` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L402-L405) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L120-L121)

```diff
-       setQuaternion(VV, XV) {
-         return this._checkUniform(VV), this._quaternions[VV] = XV, this
+     }
+     class nU extends kU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) && this.rightOperand.isTrue(UU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L123-L124` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L407-L410) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L123-L124)

```diff
-       setQuaternionArray(VV, XV) {
-         return this._checkUniform(VV), this._quaternionsArrays[VV] = XV.reduce(((VV, XV) => (XV.toArray(VV, VV.length), VV)), []), this
+     }
+     class TU extends kU {
+       constructor(UU, oU, yU) {
+         super(), this.define = UU, this.operand = oU, this.testValue = yU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L126-L127` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L412-L413) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L126-L127)

```diff
-       setMatrix(VV, XV) {
-         return this._checkUniform(VV), this._matrices[VV] = XV, this
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L133` → after: `L415-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L415-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L415-L437) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L129-L133)

```diff
-       setMatrices(VV, XV) {
-         this._checkUniform(VV);
-         const PV = new Float32Array(16 * XV.length);
-         for (let tV = 0; tV < XV.length; tV++) {
-           XV[tV].copyToArray(PV, 16 * tV)
+       isTrue(UU) {
+         let oU = !1;
+         const yU = parseInt(void 0 != UU[this.define] ? UU[this.define] : this.define),
+           qU = parseInt(void 0 != UU[this.testValue] ? UU[this.testValue] : this.testValue);
+         if (isNaN(yU) || isNaN(qU)) return !1;
+         switch (this.operand) {
+           case ">":
+             oU = yU > qU;
+             break;
+           case "<":
+             oU = yU < qU;
+             break;
+           case "<=":
+             oU = yU <= qU;
+             break;
+           case ">=":
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L135` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L439) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L135)

```diff
-         return this._matrixArrays[VV] = PV, this
+         return oU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L137-L138` → after: `L441-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L441-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L441-L582) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L137-L138)

```diff
-       setMatrix3x3(VV, XV) {
-         return this._checkUniform(VV), this._matrices3x3[VV] = XV, this
+     }
+     var hU = yU(43262),
+       PU = yU(43259);
+     const pU = /defined\s*?\((.+?)\)/g,
+       mU = /defined\s*?\[(.+?)\]/g,
+       CU = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       wU = /__decl__/,
+       KU = /light\{X\}.(\w*)/g,
+       FU = /\{X\}/g,
+       eU = [],
+       lU = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function sU(UU) {
+       UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
+     }
+ 
+ ... (126 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L140-L141` → after: `L584-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L584-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L584-L643) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L140-L141)

```diff
-       setMatrix2x2(VV, XV) {
-         return this._checkUniform(VV), this._matrices2x2[VV] = XV, this
+       return !1
+     }
+ 
+     function QU(UU, oU, yU, DU) {
+       const VU = new qU,
+         kU = new RU;
+       return kU.lineIndex = -1, kU.lines = UU.split("\n"), YU(kU, VU, DU), VU.process(oU, yU, DU)
+     }
+ 
+     function AU(UU, oU) {
+       const yU = UU.defines,
+         qU = {};
+       for (const RU of yU) {
+         const UU = RU.replace("#define", "").replace(";", "").trim().split(" ");
+         qU[UU[0]] = UU.length > 1 ? UU[1] : ""
+       }
+ ... (44 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L143-L144` → after: `L645-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L645-L651) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L143-L144)

```diff
-       setArray2(VV, XV) {
-         return this._checkUniform(VV), this._vectors2Arrays[VV] = XV, this
+       eU.length = 0;
+       const VU = RU.join("");
+       DU ? HU(VU.toString(), oU, yU) : yU(VU)
+     }
+     const bU = {
+       loadFile: (UU, oU, yU, qU, RU, DU) => {
+         throw (0, hU.k)("FileTools")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L146-L147` → after: `L653-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L653-L680) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L146-L147)

```diff
-       setArray3(VV, XV) {
-         return this._checkUniform(VV), this._vectors3Arrays[VV] = XV, this
+     }
+   },
+   43259: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU,
+       c: () => DU,
+       g: () => kU,
+       j: () => VU,
+       l: () => MU
+     });
+     var qU = yU(43262);
+     const RU = {};
+ 
+     function DU(UU, oU) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (oU ? oU + "\n" : "") + UU
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L149-L150` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L682-L724) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L149-L150)

```diff
-       setArray4(VV, XV) {
-         return this._checkUniform(VV), this._vectors4Arrays[VV] = XV, this
+     }
+ 
+     function MU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         qU = arguments.length > 3 ? arguments[3] : void 0;
+       switch (UU) {
+         case 3: {
+           const UU = new Int8Array(oU);
+           return qU && UU.set(new Int8Array(qU)), UU
+         }
+         case 0: {
+           const UU = new Uint8Array(oU);
+           return qU && UU.set(new Uint8Array(qU)), UU
+         }
+         case 4: {
+           const UU = "number" !== typeof oU ? new Int16Array(oU) : new Int16Array(yU ? oU / 2 : oU);
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L152-L153` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L726-L773) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L152-L153)

```diff
-       setUniformBuffer(VV, XV) {
-         return -1 === this._options.uniformBuffers.indexOf(VV) && this._options.uniformBuffers.push(VV), this._uniformBuffers[VV] = XV, this
+       const RU = new Uint8Array(oU);
+       return qU && RU.set(new Uint8Array(qU)), RU
+     }
+   },
+   43262: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU,
+       d: () => nU,
+       h: () => MU,
+       k: () => RU
+     });
+     const qU = {};
+ 
+     function RU(UU) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !qU[UU]) return qU[UU] = !0, `${UU} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L155-L156` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L775-L822) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L155-L156)

```diff
-       setTextureSampler(VV, XV) {
-         return -1 === this._options.samplerObjects.indexOf(VV) && this._options.samplerObjects.push(VV), this._textureSamplers[VV] = XV, this
+     }
+   },
+   43250: (UU, oU, yU) => {
+     function qU() {
+       return "undefined" !== typeof window
+     }
+ 
+     function RU() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function DU() {
+       return "undefined" !== typeof document
+     }
+ 
+     function VU(UU) {
+ ... (32 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L158-L159` → after: `L824-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L824-L855) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L158-L159)

```diff
-       setStorageBuffer(VV, XV) {
-         return -1 === this._options.storageBuffers.indexOf(VV) && this._options.storageBuffers.push(VV), this._storageBuffers[VV] = XV, this
+     }
+   },
+   43432: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => AU,
+       f: () => FU,
+       h: () => JU,
+       k: () => YU,
+       m: () => aU,
+       q: () => sU,
+       u: () => rU,
+       x: () => zU,
+       z: () => OU,
+       D: () => eU
+     });
+     var qU = yU(43440),
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L161-L164` → after: `L857-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L857-L860) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L161-L164)

```diff
-       setDefine(VV, XV) {
-         const PV = VV.trimEnd() + " ",
-           tV = this.options.defines.findIndex((XV => XV === VV || XV.startsWith(PV)));
-         return tV >= 0 && this.options.defines.splice(tV, 1), ("boolean" !== typeof XV || XV) && this.options.defines.push(PV + XV), this
+     }
+     class wU extends kU.g {
+       constructor(UU, oU) {
+         super(UU, kU.e.RequestFileError), this.request = oU, this.name = "RequestFileError", kU.b._setPrototypeOf(this, wU.prototype)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L166-L167` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L862-L865) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L166-L167)

```diff
-       isReadyForSubMesh(VV, XV, PV) {
-         return this.isReady(VV, PV, XV)
+     }
+     class KU extends kU.g {
+       constructor(UU, oU) {
+         super(UU, kU.e.ReadFileError), this.file = oU, this.name = "ReadFileError", kU.b._setPrototypeOf(this, KU.prototype)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L169-L173` → after: `L867-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L867-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L867-L914) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L169-L173)

```diff
-       isReady(VV, XV, PV) {
-         const tV = PV && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const VV = tV ? PV._drawWrapper : this._drawWrapper;
-           if (VV.effect && VV._wasPreviouslyReady && VV._wasPreviouslyUsingInstances === XV) return !0
+     }
+     const FU = {
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (yU, qU, RU) => 0 !== qU.status || RU >= UU || -1 !== yU.indexOf("file:") ? -1 : Math.pow(2, RU) * oU
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: UU => UU,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: UU => UU,
+         CleanUrl: UU => UU = UU.replace(/#/gm, "%23")
+       },
+ ... (32 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L262-L270` → after: `L917-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L917-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L917-L928) · [Before (L262-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L262-L270)

```diff
-         if (fV && SV && SV.length > 0 && IV.QL().supportsUniformBuffers)
-           for (let ZV = 0; ZV < SV.length; ++ZV) {
-             switch (SV[ZV]) {
-               case "Mesh":
-                 XV && (XV.getMeshUniformBuffer().bindToEffect(fV, "Mesh"), XV.transferToEffect(VV));
-                 break;
-               case "Scene":
-                 (0, kV.v)(fV, IV.getSceneUniformBuffer()), IV.finalizeSceneUbo(), gV = !0
-             }
+         if (UU instanceof ArrayBuffer || ArrayBuffer.isView(UU))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let oU;
+             oU = UU instanceof ArrayBuffer ? UU : (0, pU.i)(UU), DU = URL.createObjectURL(new Blob([oU], {
+               type: kU
+             })), hU = !0
+           } else DU = `data:${kU};base64,` + (0, MU.i)(UU);
+         else UU instanceof Blob ? (DU = URL.createObjectURL(UU), hU = !0) : (DU = FU.CleanUrl(UU), DU = FU.PreprocessUrl(DU));
+         const PU = oU => {
+           if (yU) {
+             const qU = DU || UU.toString();
+             yU(`Error while trying to load image: ${0===qU.indexOf("http")||qU.length<=128?qU:qU.slice(0,128)+"..."}`, oU)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L272-L286` → after: `L930-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L930-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L930-L961) · [Before (L272-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L272-L286)

```diff
-         const jV = XV && pV ? this._mustRebind(IV, fV, tV, XV.visibility) : IV.getCachedMaterial() !== this;
-         if (fV && jV) {
-           let VV;
-           for (VV in gV || -1 === this._options.uniforms.indexOf("view") || fV.setMatrix("view", IV.getViewMatrix()), gV || -1 === this._options.uniforms.indexOf("projection") || fV.setMatrix("projection", IV.getProjectionMatrix()), gV || -1 === this._options.uniforms.indexOf("vi … [truncated]
-           for (VV in this._internalTextures) fV._bindTexture(VV, this._internalTextures[VV]);
-           for (VV in this._textureArrays) fV.setTextureArray(VV, this._textureArrays[VV]);
-           for (VV in this._ints) fV.setInt(VV, this._ints[VV]);
-           for (VV in this._uints) fV.setUInt(VV, this._uints[VV]);
-           for (VV in this._floats) fV.setFloat(VV, this._floats[VV]);
-           for (VV in this._floatsArrays) fV.setArray(VV, this._floatsArrays[VV]);
-           for (VV in this._colors3) fV.setColor3(VV, this._colors3[VV]);
-           for (VV in this._colors3Arrays) fV.setArray3(VV, this._colors3Arrays[VV]);
-           for (VV in this._colors4) {
-             const XV = this._colors4[VV];
-             fV.setFloat4(VV, XV.r, XV.g, XV.b, XV.a)
+         };
+         if (TU?._features.forceBitmapOverHTMLImageElement) return aU(DU, (qU => {
+           TU.createImageBitmap(new Blob([qU], {
+             type: kU
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...nU
+           }).then((UU => {
+             oU(UU), hU && URL.revokeObjectURL(DU)
+           })).catch((oU => {
+             yU && yU("Error while trying to load image: " + UU, oU)
+           }))
+         }), void 0, RU || void 0, !0, ((UU, oU) => {
+           PU(oU)
+         })), null;
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L288-L303` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L963-L967) · [Before (L288-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L288-L303)

```diff
-           for (VV in this._colors4Arrays) fV.setArray4(VV, this._colors4Arrays[VV]);
-           for (VV in this._vectors2) fV.setVector2(VV, this._vectors2[VV]);
-           for (VV in this._vectors3) fV.setVector3(VV, this._vectors3[VV]);
-           for (VV in this._vectors4) fV.setVector4(VV, this._vectors4[VV]);
-           for (VV in this._quaternions) fV.setQuaternion(VV, this._quaternions[VV]);
-           for (VV in this._matrices) fV.setMatrix(VV, this._matrices[VV]);
-           for (VV in this._matrixArrays) fV.setMatrices(VV, this._matrixArrays[VV]);
-           for (VV in this._matrices3x3) fV.setMatrix3x3(VV, this._matrices3x3[VV]);
-           for (VV in this._matrices2x2) fV.setMatrix2x2(VV, this._matrices2x2[VV]);
-           for (VV in this._vectors2Arrays) fV.setArray2(VV, this._vectors2Arrays[VV]);
-           for (VV in this._vectors3Arrays) fV.setArray3(VV, this._vectors3Arrays[VV]);
-           for (VV in this._vectors4Arrays) fV.setArray4(VV, this._vectors4Arrays[VV]);
-           for (VV in this._quaternionsArrays) fV.setArray4(VV, this._quaternionsArrays[VV]);
-           for (VV in this._uniformBuffers) {
-             const XV = this._uniformBuffers[VV].getBuffer();
-             XV && fV.bindUniformBuffer(XV, VV)
+         }), CU.push({
+           target: mU,
+           name: "error",
+           handler: UU => {
+             wU(), PU(UU), hU && mU.src && URL.revokeObjectURL(mU.src)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L305-L321` → after: `L969-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L969-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L969-L976) · [Before (L305-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L305-L321)

```diff
-           const PV = IV.QL(),
-             SV = PV.setExternalTexture;
-           if (SV)
-             for (VV in this._externalTextures) SV.call(PV, VV, this._externalTextures[VV]);
-           const jV = PV.setTextureSampler;
-           if (jV)
-             for (VV in this._textureSamplers) jV.call(PV, VV, this._textureSamplers[VV]);
-           const ZV = PV.setStorageBuffer;
-           if (ZV)
-             for (VV in this._storageBuffers) ZV.call(PV, VV, this._storageBuffers[VV])
-         }
-         if (fV && XV && (jV || !this.isFrozen)) {
-           (0, kV.r)(XV, fV), XV.morphTargetManager && XV.morphTargetManager.isUsingTextureForTargets && XV.morphTargetManager._bind(fV);
-           const VV = XV.bakedVertexAnimationManager;
-           if (VV && VV.isEnabled) {
-             const VV = pV ? tV._drawWrapper : this._drawWrapper;
- ... (1 more removed lines; see GitHub link above)
+         }), CU.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: UU => {
+             if (UU.blockedURI !== mU.src || "CT" === UU.disposition) return;
+             wU();
+             const oU = new Error(`CSP violation of policy ${UU.effectiveDirective} ${UU.blockedURI}. Current policy is ${UU.originalPolicy}`);
+             ZU.c.UseFallbackTexture = !1, PU(oU), hU && mU.src && URL.revokeObjectURL(mU.src), mU.src = ""
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L323-L331` → after: `L978-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L978-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L978-L1016) · [Before (L323-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L323-L331)

```diff
-         }
-         this._afterBind(XV, fV, tV)
-       }
-       getActiveTextures() {
-         const VV = super.getActiveTextures();
-         for (const XV in this._textures) VV.push(this._textures[XV]);
-         for (const XV in this._textureArrays) {
-           const PV = this._textureArrays[XV];
-           for (let XV = 0; XV < PV.length; XV++) VV.push(PV[XV])
+         }), (() => {
+           for (const UU of CU) UU.target.addEventListener(UU.name, UU.handler)
+         })();
+         const KU = "blob:" === DU.substring(0, 5),
+           sU = "data:" === DU.substring(0, 5),
+           rU = () => {
+             KU || sU || !qU.e.IsCustomRequestAvailable ? mU.src = DU : aU(DU, ((UU, oU, yU) => {
+               const qU = new Blob([UU], {
+                   type: !kU && yU ? yU : kU
+                 }),
+                 RU = URL.createObjectURL(qU);
+               hU = !0, mU.src = RU
+             }), void 0, RU || void 0, !0, ((UU, oU) => {
+               PU(oU)
+             }))
+           },
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L334-L345` → after: `L1019-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1019-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1019-L1041) · [Before (L334-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L334-L345)

```diff
-       }
-       hasTexture(VV) {
-         if (super.hasTexture(VV)) return !0;
-         for (const PV in this._textures)
-           if (this._textures[PV] === VV) return !0;
-         const XV = VV.getInternalTexture();
-         for (const PV in this._internalTextures)
-           if (this._internalTextures[PV] === XV) return !0;
-         for (const PV in this._textureArrays) {
-           const XV = this._textureArrays[PV];
-           for (let PV = 0; PV < XV.length; PV++)
-             if (XV[PV] === VV) return !0
+       },
+       rU = (UU, oU, yU, qU, RU) => {
+         const VU = new FileReader,
+           kU = {
+             onCompleteObservable: new DU.e,
+             abort: () => VU.abort()
+           };
+         return VU.onloadend = () => kU.onCompleteObservable.notifyObservers(kU), RU && (VU.onerror = () => {
+           RU(new KU(`Unable to read ${UU.name}`, UU))
+         }), VU.onload = UU => {
+           oU(UU.target.result)
+         }, yU && (VU.onprogress = yU), qU ? VU.readAsArrayBuffer(UU) : VU.readAsText(UU), kU
+       },
+       aU = (UU, oU, yU, qU, RU, MU, ZU) => {
+         if (UU.name) return rU(UU, oU, yU, RU, MU ? UU => {
+           MU(void 0, UU)
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L347-L391` → after: `L1043-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1043-L1046) · [Before (L347-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L347-L391)

```diff
-         return !1
-       }
-       clone(VV) {
-         const XV = tV.b.Clone((() => new nV(VV, this.xJ(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         XV.name = VV, XV.id = VV, "object" === typeof XV._shaderPath && (XV._shaderPath = {
-           ...XV._shaderPath
-         }), this._options = {
-           ...this._options
-         };
-         const PV = Object.keys(this._options);
-         for (const tV of PV) {
-           const VV = this._options[tV];
-           Array.isArray(VV) && (this._options[tV] = VV.slice(0))
-         }
-         this.stencil.copyTo(XV.stencil);
-         for (const tV in this._textures) XV.setTexture(tV, this._textures[tV]);
- ... (29 more removed lines; see GitHub link above)
+         const {
+           match: TU,
+           type: pU
+         } = QU(nU);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L393-L398` → after: `L1048-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1048-L1056) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L393-L398)

```diff
-           let VV;
-           for (VV in this._textures) this._textures[VV].dispose();
-           for (VV in this._internalTextures) this._internalTextures[VV].dispose();
-           for (VV in this._textureArrays) {
-             const XV = this._textureArrays[VV];
-             for (let VV = 0; VV < XV.length; VV++) XV[VV].dispose()
+           const UU = {
+             onCompleteObservable: new DU.e,
+             abort: () => () => {}
+           };
+           try {
+             const UU = RU ? AU(nU) : HU(nU);
+             oU(UU, void 0, pU)
+           } catch (kU) {
+             MU ? MU(void 0, kU) : hU.d.Error(kU.message || "Failed to parse the Data URL")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L401-L446` → after: `L1062-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1062-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1062-L1137) · [Before (L401-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L401-L446)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(VV, XV, PV)
-       }
-       serialize() {
-         const VV = tV.b.Serialize(this);
-         let XV;
-         for (XV in VV.customType = "BABYLON.ShaderMaterial", VV.uniqueId = this.uniqueId, VV.options = this._options, VV.shaderPath = this._shaderPath, VV.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, VV.stencil = this.stencil.serialize(), VV.textures = {}, this._texture … [truncated]
-         for (XV in VV.textureArrays = {}, this._textureArrays) {
-           VV.textureArrays[XV] = [];
-           const PV = this._textureArrays[XV];
-           for (let tV = 0; tV < PV.length; tV++) VV.textureArrays[XV].push(PV[tV].serialize())
-         }
-         for (XV in VV.ints = {}, this._ints) VV.ints[XV] = this._ints[XV];
-         for (XV in VV.uints = {}, this._uints) VV.uints[XV] = this._uints[XV];
-         for (XV in VV.floats = {}, this._floats) VV.floats[XV] = this._floats[XV];
-         for (XV in VV.floatsArrays = {}, this._floatsArrays) VV.floatsArrays[XV] = this._floatsArrays[XV];
-         for (XV in VV.colors3 = {}, this._colors3) {
- ... (30 more removed lines; see GitHub link above)
+         return OU(nU, ((UU, yU) => {
+           oU(UU, yU?.responseURL, yU?.getResponseHeader("content-type"))
+         }), yU, qU, RU, MU ? UU => {
+           MU(UU.request, new CU(UU.message, UU.request))
+         } : void 0, ZU)
+       },
+       OU = (UU, oU, yU, VU, kU, MU, nU) => {
+         null !== VU && (VU ?? (VU = ZU.c.LastCreatedScene?.offlineProvider)), UU = FU.CleanUrl(UU), UU = FU.PreprocessUrl(UU);
+         const TU = FU.BaseUrl + UU;
+         let PU = !1;
+         const pU = {
+             onCompleteObservable: new DU.e,
+             abort: () => PU = !0
+           },
+           mU = () => {
+             let UU, DU = new qU.e,
+ ... (60 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L451-L533` → after: `L1287-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1287-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1287-L1292) · [Before (L451-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L451-L533)

```diff
-     function eV(VV, XV, PV) {
-       const pV = tV.b.Parse((() => new nV(VV.name, XV, VV.shaderPath, VV.options, VV.storeEffectOnSubMeshes)), VV, XV, PV);
-       let IV;
-       for (IV in VV.stencil && pV.stencil.parse(VV.stencil, XV, PV), VV.textures) pV.setTexture(IV, SV.g.Parse(VV.textures[IV], XV, PV));
-       for (IV in VV.textureArrays) {
-         const tV = VV.textureArrays[IV],
-           fV = [];
-         for (let VV = 0; VV < tV.length; VV++) fV.push(SV.g.Parse(tV[VV], XV, PV));
-         pV.setTextureArray(IV, fV)
-       }
-       for (IV in VV.ints) pV.setInt(IV, VV.ints[IV]);
-       for (IV in VV.uints) pV.setUInt(IV, VV.uints[IV]);
-       for (IV in VV.floats) pV.setFloat(IV, VV.floats[IV]);
-       for (IV in VV.floatsArrays) pV.setFloats(IV, VV.floatsArrays[IV]);
-       for (IV in VV.colors3) {
-         const XV = VV.colors3[IV];
- ... (67 more removed lines; see GitHub link above)
+     function VU(UU) {
+       const oU = RU();
+       oU.floatView[0] = UU;
+       const yU = oU.uint32View[0],
+         qU = yU >> 23 & 511;
+       return oU.baseTable[qU] + ((8388607 & yU) >> oU.shiftTable[qU])
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L535-L546` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1294-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1294-L1297) · [Before (L535-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L535-L546)

```diff
-     async function sV(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((pV, fV) => {
-         const IV = new jV.e;
-         IV.addEventListener("readystatechange", (() => {
-           if (4 == IV.readyState)
-             if (200 == IV.status) {
-               const XV = eV(JSON.parse(IV.responseText), PV || cV.c.LastCreatedScene, tV);
-               VV && (XV.name = VV), pV(XV)
-             } else fV("Unable to load the ShaderMaterial")
-         })), IV.open("GET", XV), IV.send()
-       }))
+ 
+     function kU(UU) {
+       const oU = RU();
+       return oU.uint32View[0] = oU.mantissaTable[oU.offsetTable[UU >> 10] + (1023 & UU)] + oU.exponentTable[UU >> 10], oU.floatView[0]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L548-L561` → after: `L1299-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1299-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1299-L1338) · [Before (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L548-L561)

```diff
-     async function YV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const tV = this?.SnippetUrl ?? nV.SnippetUrl;
-       return await new Promise(((pV, fV) => {
-         const IV = new jV.e;
-         IV.addEventListener("readystatechange", (() => {
-           if (4 == IV.readyState)
-             if (200 == IV.status) {
-               const tV = JSON.parse(JSON.parse(IV.responseText).jsonPayload),
-                 fV = eV(JSON.parse(tV.shaderMaterial), XV || cV.c.LastCreatedScene, PV);
-               fV.snippetId = VV, pV(fV)
-             } else fV("Unable to load the snippet " + VV)
-         })), IV.open("GET", tV + "/" + VV.replace(/#/g, "/")), IV.send()
-       }))
+   },
+   43447: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       e: () => RU,
+       i: () => qU
+     });
+     const qU = UU => {
+         const oU = ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU);
+         return "function" === typeof oU.toBase64 ? oU.toBase64() : function(UU) {
+           const oU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let yU, qU, RU, DU, VU, kU, MU, ZU = "",
+             nU = 0;
+           for (; nU < UU.length;) yU = UU[nU++], qU = nU < UU.length ? UU[nU++] : Number.NaN, RU = nU < UU.length ? UU[nU++] : Number.NaN, DU = yU >> 2, VU = (3 & yU) << 4 | qU >> 4, kU = (15 & qU) << 2 | RU >> 6, MU = 63 & RU, isNaN(qU) ? kU = MU = 64 : isNaN(RU) && (MU = 64), Z … [truncated]
+           return ZU
+         }(oU)
+ ... (24 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L567-L568` → after: `L1341-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1341-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/315.js#L1341-L1506) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/315.js#L567-L568)

```diff
-     function lV() {
-       CV || (CV = !0, nV.Parse = eV, nV.ParseFromFileAsync = sV, nV.ParseFromSnippetAsync = YV, nV.CreateFromSnippetAsync = UV, (0, TV.g)("BABYLON.ShaderMaterial", nV))
+     function DU(UU, oU, yU) {
+       try {
+         if (UU()) return oU(), !0
+       } catch (qU) {
+         return yU?.(qU), !0
+       }
+       return !1
+     }
+     const VU = function(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         VU = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && DU(UU, oU, yU)) return null;
+       const kU = setInterval((() => {
+         DU(UU, oU, yU) ? clearInterval(kU) : (RU -= qU, RU < 0 && (clearInterval(kU), yU?.(new Error("Operation timed out after maximum retries. " + (VU || "")), !0)))
+       }), qU);
+ ... (150 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6)

```diff
-   43802: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => dP
+   43488: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L23` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L31) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L23)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV);
-     const IV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       SV = 3e3;
- 
-     function gV(VV) {
-       return VV.down && VV.inPlay && !VV.bound
-     }
- 
-     function jV(VV, XV) {
-       let PV = 0,
-         tV = VV.length;
-       for (; PV < tV;) {
-         const pV = PV + tV >> 1;
-         VV[pV].atMs <= XV ? PV = pV + 1 : tV = pV
+     var qU = yU(41680),
+       RU = yU(40021);
+     class DU {
+       static Instantiate(UU) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[UU]) return this.RegisteredExternalClasses[UU];
+         const oU = (0, RU.b)(UU);
+         if (oU) return oU;
+         qU.d.Warn(UU + " not found, you may have missed an import.");
+         const yU = UU.split(".");
+         let DU = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let qU = 0, RU = yU.length; qU < RU; qU++) DU = DU[yU[qU]];
+         return "function" !== typeof DU ? null : DU
+       }
+     }
+     DU.RegisteredExternalClasses = {}
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L27` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L34-L35) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L27)

```diff
- 
+   },
+   43315: (UU, oU, yU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L29-L33` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L41) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L29-L33)

```diff
-       let {
-         code: XV,
-         unbound: PV
-       } = VV;
-       return `${XV}:${PV}`
+       let oU = 1;
+       do {
+         oU *= 2
+       } while (oU < UU);
+       return oU === UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L36-L37` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L44-L45) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L36-L37)

```diff
-     function cV(VV, XV) {
-       return XV[1] - VV[1] || (VV[0] < XV[0] ? -1 : 1)
+     function RU(UU, oU, yU) {
+       return UU * (1 - yU) + oU * yU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L75-L79` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L49-L51) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L75-L79)

```diff
-       var XV;
-       const PV = bV[VV];
-       if (void 0 !== PV) return PV;
-       const tV = null !== (XV = /^(?:Key|Digit)(.)$/.exec(VV)) && void 0 !== XV ? XV : /^Numpad(.+)$/.exec(VV);
-       return null !== tV ? VV.startsWith("Numpad") ? `Num ${tV[1]}` : tV[1] : VV
+       const oU = VU(UU),
+         yU = kU(UU);
+       return oU - UU > UU - yU ? yU : oU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L87-L91` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L55) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L87-L91)

```diff
-       const XV = Math.max(0, Math.floor(VV / 1e3)),
-         PV = Math.floor(XV / 3600),
-         tV = Math.floor(XV % 3600 / 60),
-         pV = String(XV % 60).padStart(2, "0");
-       return PV > 0 ? `${PV}:${String(tV).padStart(2,"0")}:${pV}` : `${tV}:${pV}`
+       return UU--, UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, UU |= UU >> 16, ++UU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L94-L95` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L58-L59) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L94-L95)

```diff
-     function sV(VV, XV) {
-       return getComputedStyle(VV).getPropertyValue(XV).trim()
+     function kU(UU) {
+       return UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, (UU |= UU >> 16) - (UU >> 1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L99-L103` → after: `L63-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L63-L70) · [Before (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L99-L103)

```diff
-       switch (VV.kind) {
-         case "note":
-           return VV.label;
-         case "hidden":
-           return XV.tabHidden;
+       let yU;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           yU = kU(UU);
+           break;
+         case 2:
+           yU = DU(UU);
+           break;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L105-L374` → after: `L72-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L72-L103) · [Before (L105-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L374)

```diff
-           return XV[VV.kind]
-       }
-     }
- 
-     function UV(VV) {
-       let {
-         draw: XV,
-         className: PV
-       } = VV;
-       const pV = (0, tV.useRef)(null);
-       return (0, tV.useEffect)((() => {
-         const VV = pV.current,
-           PV = VV.getContext("2d");
-         if (null === XV || null === PV) return;
-         const {
-           clientWidth: tV,
- ... (254 more removed lines; see GitHub link above)
+           yU = VU(UU)
+       }
+       return Math.min(yU, oU)
+     }
+     yU.d(oU, {
+       b: () => kU,
+       e: () => MU,
+       i: () => qU,
+       l: () => RU,
+       m: () => DU
+     })
+   },
+   43483: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => FU,
+       i: () => lU,
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L376-L395` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L106) · [Before (L376-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L376-L395)

```diff
-       constructor(VV) {
-         this.Lw = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Lw = uV(VV), this.positionStarts = [];
-         let XV = 0;
-         for (const PV of this.Lw) this.positionStarts.push(XV), XV += PV.endMs - PV.startMs;
-         this.durationMs = XV
-       }
-       get startMs() {
-         var VV, XV;
-         return null !== (VV = null === (XV = this.Lw[0]) || void 0 === XV ? void 0 : XV.startMs) && void 0 !== VV ? VV : 0
-       }
-       get endMs() {
-         var VV, XV;
-         return null !== (VV = null === (XV = this.Lw.at(-1)) || void 0 === XV ? void 0 : XV.endMs) && void 0 !== VV ? VV : 0
-       }
-       toPosition(VV) {
-         for (let XV = 0; XV < this.Lw.length; XV++) {
- ... (4 more removed lines; see GitHub link above)
+       static get BaseUrl() {
+         return hU.f.BaseUrl
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L397-L401` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L108-L109) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L397-L401)

```diff
-       toTime(VV) {
-         const XV = Math.max(0, Math.min(this.durationMs, VV));
-         for (let PV = this.Lw.length - 1; PV >= 0; PV--)
-           if (XV >= this.positionStarts[PV]) return this.Lw[PV].startMs + (XV - this.positionStarts[PV]);
-         return this.startMs
+       static set BaseUrl(UU) {
+         hU.f.BaseUrl = UU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L403-L404` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L111-L112) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L403-L404)

```diff
-       contains(VV) {
-         return this.Lw.some((XV => VV >= XV.startMs && VV < XV.endMs))
+       static get CleanUrl() {
+         return hU.f.CleanUrl
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L406-L411` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L115) · [Before (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L406-L411)

```diff
-       nextPlayableTime(VV) {
-         for (const XV of this.Lw) {
-           if (VV < XV.startMs) return XV.startMs;
-           if (VV < XV.endMs) return VV
-         }
-         return null
+       static set CleanUrl(UU) {
+         hU.f.CleanUrl = UU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L413-L432` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L117-L118) · [Before (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L413-L432)

```diff
-     }
- 
-     function DV(VV) {
-       return [...VV].sort(((VV, XV) => VV.startMs - XV.startMs))
-     }
- 
-     function BV(VV, XV) {
-       let PV = 1 / 0,
-         tV = -1 / 0;
-       const pV = VV => {
-         PV = Math.min(PV, VV), tV = Math.max(tV, VV)
-       };
-       for (const fV of [...VV.videoSegments, ...VV.telemetryChunks]) pV(fV.startMs), pV(fV.endMs);
-       for (const fV of VV.domEvents) pV(XV.toEpoch(fV.timestamp));
-       return PV < tV ? {
-         startMs: PV,
- ... (4 more removed lines; see GitHub link above)
+       static IsAbsoluteUrl(UU) {
+         return 0 === UU.indexOf("//") || -1 !== UU.indexOf("://") && (-1 !== UU.indexOf(".") && (-1 !== UU.indexOf("/") && (!(UU.indexOf(":") > UU.indexOf("/")) && (UU.indexOf("://") < UU.indexOf(".") || (0 === UU.indexOf("data:") || 0 === UU.indexOf("blob:"))))))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L434-L437` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L120-L121) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L434-L437)

```diff
-     }
-     class QV {
-       constructor(VV, XV) {
-         this.wallNowMs = XV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = XV()
+       static set ScriptBaseUrl(UU) {
+         hU.f.ScriptBaseUrl = UU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L439-L440` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L123-L124) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L439-L440)

```diff
-       get playing() {
-         return this.playingState
+       static get ScriptBaseUrl() {
+         return hU.f.ScriptBaseUrl
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L442-L443` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L126-L127) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       static set CDNBaseUrl(UU) {
+         qU.ScriptBaseUrl = UU, qU.AssetBaseUrl = UU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L445-L446` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L129-L130) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       static set ScriptPreprocessUrl(UU) {
+         hU.f.ScriptPreprocessUrl = UU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L448-L449` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L132-L133) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L448-L449)

```diff
-       timeAtWall(VV) {
-         return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       static get ScriptPreprocessUrl() {
+         return hU.f.ScriptPreprocessUrl
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L451-L452` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L135-L136) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       static get DefaultRetryStrategy() {
+         return hU.f.DefaultRetryStrategy
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L454-L455` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L138-L139) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       static set DefaultRetryStrategy(UU) {
+         hU.f.DefaultRetryStrategy = UU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L457-L458` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L141-L142) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L457-L458)

```diff
-       seek(VV) {
-         this.anchorTimeMs = VV, this.anchorWallMs = this.wallNowMs()
+       static get CorsBehavior() {
+         return hU.f.CorsBehavior
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L460-L461` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L144-L145) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L460-L461)

```diff
-       setSpeed(VV) {
-         this.reanchor(), this.speedState = VV
+       static set CorsBehavior(UU) {
+         hU.f.CorsBehavior = UU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L463-L465` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L147-L148) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L463-L465)

```diff
-       reanchor() {
-         const VV = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(VV), this.anchorWallMs = VV
+       static get UseFallbackTexture() {
+         return TU.c.UseFallbackTexture
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L467-L480` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L150-L151) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L480)

```diff
-     }
-     const oV = "bloxd-clock";
-     class hV {
-       constructor(VV) {
-         this.samples = void 0, this.samples = [];
-         for (const PV of VV) {
-           var XV;
-           const VV = PV.data;
-           PV.type === zV.b.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === oV && "number" === typeof(null === (XV = VV.payload) || void 0 === XV ? void 0 : XV.epochMs) && this.samples.push({
-             domMs: PV.timestamp,
-             offsetMs: VV.payload.epochMs - PV.timestamp
-           })
-         }
-         this.samples.sort(((VV, XV) => VV.domMs - XV.domMs))
+       static set UseFallbackTexture(UU) {
+         TU.c.UseFallbackTexture = UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L482-L483` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L153-L154) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L482-L483)

```diff
-       toEpoch(VV) {
-         return VV + this.offsetAtDom(VV)
+       static get RegisteredExternalClasses() {
+         return pU.e.RegisteredExternalClasses
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L485-L486` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L156-L157) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L485-L486)

```diff
-       toDom(VV) {
-         return VV - this.offsetAtDom(VV)
+       static set RegisteredExternalClasses(UU) {
+         pU.e.RegisteredExternalClasses = UU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L488-L496` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L159-L160) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L488-L496)

```diff
-       offsetAtDom(VV) {
-         var XV, PV;
-         let tV = 0,
-           pV = this.samples.length - 1;
-         for (; tV < pV;) {
-           const XV = Math.ceil((tV + pV) / 2);
-           this.samples[XV].domMs <= VV ? tV = XV : pV = XV - 1
-         }
-         return null !== (XV = null === (PV = this.samples[tV]) || void 0 === PV ? void 0 : PV.offsetMs) && void 0 !== XV ? XV : 0
+       static get fallbackTexture() {
+         return TU.c.FallbackTexture
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L498-L596` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L162-L163) · [Before (L498-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L498-L596)

```diff
-     }
-     const qV = new Set([zV.c.MouseMove, zV.c.MouseInteraction, zV.c.Scroll, zV.c.Input, zV.c.TouchMove, zV.c.Drag]),
-       GV = "bloxd-active",
-       JV = "player_death",
-       NV = "error",
-       RV = {
-         $exception: "error",
-         [NV]: "error",
-         death: "death",
-         [JV]: "death"
-       };
- 
-     function MV(VV, XV, PV) {
-       return function(VV, XV) {
-         const PV = [];
-         for (const tV of VV) {
- ... (83 more removed lines; see GitHub link above)
+       static set fallbackTexture(UU) {
+         TU.c.FallbackTexture = UU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L598-L690` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L165-L167) · [Before (L598-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L598-L690)

```diff
-     }
-     class mV {
-       constructor(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xV;
-         this.source = VV, this.description = XV, this.wallNowMs = PV, this.refreshableAfterMs = tV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(VV) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const XV = this.wallNowMs();
-         for (const PV of VV) this.entries.set(PV.sequence, {
-           urls: PV,
-           fetchedAtWallMs: XV
-         })
-       }
-       get(VV) {
- ... (77 more removed lines; see GitHub link above)
+       static FetchToRef(UU, oU, yU, qU, RU, DU) {
+         const VU = 4 * ((Math.abs(UU) * yU % yU | 0) + (Math.abs(oU) * qU % qU | 0) * yU);
+         DU.r = RU[VU] / 255, DU.g = RU[VU + 1] / 255, DU.b = RU[VU + 2] / 255, DU.a = RU[VU + 3] / 255
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L692-L697` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L169-L170) · [Before (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L692-L697)

```diff
-       replaceUrls(VV) {
-         this.urls.reset(tX(VV));
-         for (const XV of this.chunks) {
-           const PV = VV.find((VV => VV.startMs === XV.chunk.startMs && VV.endMs === XV.chunk.endMs));
-           void 0 !== PV && (XV.chunk = PV, "failed" === XV.status && (XV.status = "idle"))
-         }
+       static Mix(UU, oU, yU) {
+         return 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L699-L715` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L172-L173) · [Before (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L699-L715)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(VV) {
-         var XV;
-         if (void 0 === VV.sequence) return null !== (XV = VV.url) && void 0 !== XV ? XV : null;
-         const PV = this.urls.get(VV.sequence);
-         return "string" === typeof PV ? null : PV.url
-       }
-       startLoad(VV, XV, PV) {
-         VV.status = "loading", VV.attempts++, this.loading++, PV(XV).then((XV => {
-           this.destroyed || (VV.status = "loaded", VV.telemetry = XV, this.merge(), this.onLoaded())
-         })).catch((XV => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, XV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
- ... (1 more removed lines; see GitHub link above)
+       static Instantiate(UU) {
+         return pU.e.Instantiate(UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L717-L758` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L175-L176) · [Before (L717-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L717-L758)

```diff
-       merge() {
-         const VV = [];
-         let XV = !1;
-         for (const tV of this.chunks) {
-           const PV = VV.at(-1);
-           if (null === tV.telemetry) {
-             XV = !1;
-             continue
-           }
-           const pV = PX(tV.telemetry, tV.chunk);
-           void 0 !== PV && XV && tV.chunk.startMs <= PV.endMs + 1e3 ? (PV.telemetry.push(pV), PV.endMs = tV.chunk.endMs) : (VV.push({
-             telemetry: [pV],
-             endMs: tV.chunk.endMs
-           }), XV = !0)
-         }
-         const PV = VV.map((VV => function(VV, XV) {
- ... (26 more removed lines; see GitHub link above)
+       static SetImmediate(UU) {
+         PU.b.SetImmediate(UU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L760-L769` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L178-L179) · [Before (L760-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L760-L769)

```diff
-     }
- 
-     function XX(VV) {
-       return {
-         inputRecorded: VV.some((VV => VV.keys.length > 0)),
-         frames: VV.flatMap((VV => VV.frames)),
-         states: VV.flatMap((VV => VV.states)),
-         events: VV.flatMap((VV => VV.events)),
-         actions: VV.flatMap((VV => VV.actions)),
-         keys: VV.flatMap((VV => VV.keys))
+       static IsExponentOfTwo(UU) {
+         return !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L771-L782` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L181-L182) · [Before (L771-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L771-L782)

```diff
-     }
- 
-     function PX(VV, XV) {
-       const {
-         actions: PV
-       } = VV;
-       return !VV.inputRecorded || PV.length > 0 && PV[0].atMs <= XV.startMs + 1 ? VV : {
-         ...VV,
-         actions: [{
-           atMs: XV.startMs,
-           bits: 0
-         }, ...PV]
+       static FloatRound(UU) {
+         return Math.fround(UU)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L784-L889` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L184-L186) · [Before (L784-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L784-L889)

```diff
-     }
- 
-     function tX(VV) {
-       return VV.flatMap((VV => {
-         let {
-           sequence: XV,
-           url: PV
-         } = VV;
-         return void 0 === XV || void 0 === PV ? [] : [{
-           sequence: XV,
-           url: PV
-         }]
-       }))
-     }
- 
-     function pX(VV, XV) {
- ... (90 more removed lines; see GitHub link above)
+       static GetFilename(UU) {
+         const oU = UU.lastIndexOf("/");
+         return oU < 0 ? UU : UU.substring(oU + 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L891-L907` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L188-L191) · [Before (L891-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L891-L907)

```diff
-     }
- 
-     function IX(VV) {
-       return XV => VV >= XV.startMs && VV < XV.endMs
-     }
-     class SX {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (VV, XV, PV) => {
-             let {
-               replayer: tV
-             } = PV;
-             this.record(VV), XV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(tV)
-             })))
-           }
- ... (1 more removed lines; see GitHub link above)
+       static GetFolderPath(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const yU = UU.lastIndexOf("/");
+         return yU < 0 ? oU ? UU : "" : UU.substring(0, yU + 1)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L909-L921` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L193-L194) · [Before (L909-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L909-L921)

```diff
-       settle(VV) {
-         const XV = VV.iframe.contentDocument;
-         if (null === XV || void 0 === XV || !XV.documentElement.classList.contains("rrweb-paused")) return;
-         const PV = VV.getMetaData().startTime + VV.getCurrentTime();
-         ! function(VV, XV, PV, tV) {
-           for (const pV of VV) {
-             const VV = pV.effect,
-               fV = PV.get(XV.getId(VV.target)),
-               IV = void 0 === fV ? 1 / 0 : tV - fV,
-               SV = Math.min(Math.max(IV, Number(pV.currentTime)), Number(VV.getComputedTiming().endTime));
-             Number.isFinite(SV) && (pV.currentTime = SV)
-           }
-         }(XV.getAnimations(), VV.getMirror(), this.addedAt, PV)
+       static ToDegrees(UU) {
+         return 180 * UU / Math.PI
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L923-L934` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L196-L197) · [Before (L923-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L923-L934)

```diff
-       record(VV) {
-         if (VV.type === zV.b.FullSnapshot) this.addedAt.clear();
-         else if (VV.type === zV.b.IncrementalSnapshot && VV.data.source === zV.c.Mutation) {
-           for (const {
-               id: XV
-             }
-             of VV.data.removes) this.addedAt.delete(XV);
-           for (const {
-               node: XV
-             }
-             of VV.data.adds) this.addedAt.set(XV.id, VV.timestamp)
-         }
+       static ToRadians(UU) {
+         return UU * Math.PI / 180
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L936-L960` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L199-L203) · [Before (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L936-L960)

```diff
-     }
-     const gX = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       jX = new Set(["srcset", "imagesrcset"]),
-       ZX = new Set(["to", "from", "by", "values"]),
-       cX = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       bX = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       kX = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       LX = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       TX = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       wX = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       nX = /^data:image\/(?!svg)/i,
-       eX = "about:invalid";
- 
-     function sX(VV, XV) {
-       let {
-         hosts: PV
- ... (9 more removed lines; see GitHub link above)
+       static SmoothAngleChange(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const qU = this.ToRadians(UU),
+           RU = this.ToRadians(oU);
+         return this.ToDegrees(Math.atan2((1 - yU) * Math.sin(RU) + yU * Math.sin(qU), (1 - yU) * Math.cos(RU) + yU * Math.cos(qU)))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L962-L1037` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L205-L206) · [Before (L962-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L962-L1037)

```diff
-       return "data:" === fV.protocol ? tV ? "text/css" !== pV.slice(5).split(/[,;]/)[0].trim().toLowerCase() : nX.test(pV) : "blob:" === fV.protocol || ("http:" === fV.protocol || "https:" === fV.protocol) && PV.some((VV => fV.hostname === VV || fV.hostname.endsWith(`.${VV}`)))
-     }
- 
-     function YX(VV, XV) {
-       return VV.replace(bX, (function(VV) {
-         for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
-         if (sX(tV.slice(0, 7).find((VV => "string" === typeof VV)), XV, !0)) return VV;
-         const fV = VV.slice(0, 4).toLowerCase();
-         return "url(" === fV ? `url("${eX}")` : "@imp" === fV ? `@import "${eX}"` : `"${eX}"`
-       }))
-     }
- 
-     function UX(VV) {
-       return TX.test(VV.replace(bX, '""'))
-     }
- 
- ... (60 more removed lines; see GitHub link above)
+       static MakeArray(UU, oU) {
+         return !0 === oU || void 0 !== UU && null != UU ? Array.isArray(UU) ? UU : [UU] : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1039-L1053` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L208-L209) · [Before (L1039-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1039-L1053)

```diff
-       return XV
-     }
- 
-     function FX(VV, XV) {
-       const PV = (VV, tV) => {
-         if (null === VV || "object" !== typeof VV) return;
-         const pV = VV;
-         if (XV(pV, tV), Array.isArray(pV.childNodes))
-           for (const XV of pV.childNodes) PV(XV, pV.id)
-       };
-       for (const tV of VV) {
-         const VV = tV.data;
-         if (tV.type === zV.b.FullSnapshot) PV(null === VV || void 0 === VV ? void 0 : VV.node, null);
-         else if (tV.type === zV.b.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
-           for (const XV of VV.adds) PV(null === XV || void 0 === XV ? void 0 : XV.node, null === XV || void 0 === XV ? void 0 : XV.parentId)
+       static GetPointerPrefix(UU) {
+         return (0, DU.h)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1055-L1127` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/316.js#L211-L212) · [Before (L1055-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/316.js#L1055-L1127)

```diff
-     }
- 
-     function KX(VV) {
-       const XV = new Set,
-         PV = [];
-       FX(VV, ((VV, tV) => {
-         let {
-           id: pV,
-           tagName: fV
-         } = VV;
-         "number" === typeof pV && ("string" === typeof fV && "style" === fV.toLowerCase() && XV.add(pV), PV.push({
-           id: pV,
-           parentId: tV
-         }))
-       }));
-       const tV = new Set;
- ... (57 more removed lines; see GitHub link above)
+       static SetCorsBehavior(UU, oU) {
+         (0, hU.D)(UU, oU)
```
