# Changed — Bundle Modifications Report (Part 023 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `23 / 79` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 81. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L362-L365` → after: `L1287-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1287-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1287-L7749) · [Before (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L362-L365)

```diff
- 
-     function ar() {
-       Br || (Br = !0, br.c._LinesMeshParser = (rr, Lr) => yr.Parse(rr, Lr))
-     }(pr = yr.prototype).enableEdgesRendering ?? (pr.enableEdgesRendering = (0, Nr.h)("LinesMesh", "enableEdgesRendering")), (sr = qr.prototype).enableEdgesRendering ?? (sr.enableEdgesRendering = (0, Nr.h)("InstancedLinesMesh", "enableEdgesRendering"))
+     ZU || (ZU = !0, DU.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(UU, oU, yU) {
+       const qU = new MU(UU, oU, yU, this, this._gl);
+       return this._renderTargetWrapperCache.push(qU), qU
+     }, DU.ThinEngine.prototype.createRenderTargetTexture = function(UU, oU) {
+       const yU = this._createHardwareRenderTargetWrapper(!1, !1, UU);
+       let qU, RU, DU = !0,
+         VU = !1,
+         kU = !1,
+         MU = 1;
+       void 0 !== oU && "object" === typeof oU && (DU = oU.generateDepthBuffer ?? !0, VU = !!oU.generateStencilBuffer, kU = !!oU.noColorAttachment, qU = oU.colorAttachment, MU = oU.samples ?? 1, RU = oU.label);
+       const ZU = qU || (kU ? null : this._createInternalTexture(UU, oU, !0, 5)),
+         nU = UU.width || UU,
+         TU = UU.height || UU,
+         hU = this._currentFramebuffer,
+         PU = this._gl,
+         pU = PU.createFramebuffer();
+ ... (6447 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   43248: (rr, Lr, tr) => {
+   43520: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L7-L8)

```diff
-       f: () => jr,
-       j: () => wr,
+       h: () => mU,
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L10-L30` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9-L18) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L10-L30)

```diff
-       o: () => vr,
-       s: () => Zr
-     });
-     var pr = tr(42797),
-       sr = tr(42863),
-       Kr = tr(39282),
-       Cr = tr(42911),
-       br = tr(43254),
-       kr = tr(43135),
-       Sr = tr(42813),
-       Rr = tr(43131),
-       Nr = tr(39303),
-       yr = tr(43117),
-       qr = tr(43108),
-       Br = tr(43152),
-       ar = tr(39332);
- ... (5 more removed lines; see GitHub link above)
+       n: () => MU
+     });
+     var qU = yU(43312),
+       RU = yU(41680),
+       DU = yU(43449),
+       VU = yU(43359);
+     class kU {
+       get FQ() {
+         return this._isDisposed
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L32-L45` → after: `L20-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L20-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L20-L8553) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L32-L45)

```diff
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         super(rr, Lr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
-           needAlphaBlending: !1,
-           needAlphaTesting: !1,
-           attributes: ["position", "normal", "uv"],
-           uniforms: ["worldViewProjection"],
-           uniformBuffers: [],
-           samplers: [],
-           externalTextures: [],
-           samplerObjects: [],
-           storageBuffers: [],
-           defines: [],
-           useClipPlane: !1,
-           ...pr
+         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           kU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           MU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           ZU = arguments.length > 7 ? arguments[7] : void 0,
+           nU = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, VU.b)(), UU && UU.iW ? this._engine = UU.iW().Ep() : this._engine = UU, this._updatable = yU, this._instanced = kU, this._divisor = ZU || 1, this._label = nU, oU instanceof qU.c ? (this._data = null, this._buffer = oU) … [truncated]
+       }
+       createVertexBuffer(UU, oU, yU, qU, RU) {
+         let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           VU = arguments.length > 6 ? arguments[6] : void 0;
+         const kU = DU ? oU : oU * Float32Array.BYTES_PER_ELEMENT,
+           ZU = qU ? DU ? qU : qU * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new MU(this._engine, this, UU, this._updatable, !0, ZU, void 0 === RU ? this._instanced : RU, kU, yU, void 0, void 0, !0, this._divisor || VU)
+       }
+       isUpdatable() {
+ ... (8518 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L48-L49` → after: `L8562-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8562-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8562-L8564) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L48-L49)

```diff
-       get shaderPath() {
-         return this._shaderPath
+       getMaterialByUniqueID(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(UU, oU)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L51-L52` → after: `L8566-L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8566-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8566-L8568) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L51-L52)

```diff
-       set shaderPath(rr) {
-         this._shaderPath = rr
+       getMaterialByUniqueId(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(oU, (oU => oU.uniqueId === UU))
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L54-L55` → after: `L8570-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8570-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8570-L8572) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L54-L55)

```diff
-       get options() {
-         return this._options
+       getMaterialById(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(oU, (oU => oU.id === UU))
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L57-L58` → after: `L8574-L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8574-L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8574-L8576) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L57-L58)

```diff
-       get isMultiview() {
-         return this._multiview
+       getMaterialByName(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(oU, (oU => oU.name === UU))
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L60-L61` → after: `L8578-L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8578-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8578-L8585) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L60-L61)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       getLastMaterialById(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         for (let yU = this.materials.length - 1; yU >= 0; yU--)
+           if (this.materials[yU].id === UU) return this.materials[yU];
+         if (oU)
+           for (let yU = this.multiMaterials.length - 1; yU >= 0; yU--)
+             if (this.multiMaterials[yU].id === UU) return this.multiMaterials[yU];
+         return null
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L63-L64` → after: `L8587-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8587-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8587-L8590) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L63-L64)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       getTextureByUniqueId(UU) {
+         for (let oU = 0; oU < this.textures.length; oU++)
+           if (this.textures[oU].uniqueId === UU) return this.textures[oU];
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L66-L67` → after: `L8592-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8592-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8592-L8595) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L66-L67)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       getTextureByName(UU) {
+         for (let oU = 0; oU < this.textures.length; oU++)
+           if (this.textures[oU].name === UU) return this.textures[oU];
+         return null
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L69-L70` → after: `L8597-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8597-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8597-L8600) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L69-L70)

```diff
-       _checkUniform(rr) {
-         -1 === this._options.uniforms.indexOf(rr) && this._options.uniforms.push(rr)
+       getCameraById(UU) {
+         for (let oU = 0; oU < this.cameras.length; oU++)
+           if (this.cameras[oU].id === UU) return this.cameras[oU];
+         return null
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L72-L73` → after: `L8602-L8605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8602-L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8602-L8605) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L72-L73)

```diff
-       setTexture(rr, Lr) {
-         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._textures[rr] = Lr, this
+       getCameraByUniqueId(UU) {
+         for (let oU = 0; oU < this.cameras.length; oU++)
+           if (this.cameras[oU].uniqueId === UU) return this.cameras[oU];
+         return null
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L75-L76` → after: `L8607-L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8607-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8607-L8610) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L75-L76)

```diff
-       setInternalTexture(rr, Lr) {
-         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._internalTextures[rr] = Lr, this
+       getCameraByName(UU) {
+         for (let oU = 0; oU < this.cameras.length; oU++)
+           if (this.cameras[oU].name === UU) return this.cameras[oU];
+         return null
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L78-L79` → after: `L8612-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8612-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8612-L8618) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L78-L79)

```diff
-       removeTexture(rr) {
-         delete this._textures[rr]
+       getBoneById(UU) {
+         for (let oU = 0; oU < this.skeletons.length; oU++) {
+           const yU = this.skeletons[oU];
+           for (let oU = 0; oU < yU.bones.length; oU++)
+             if (yU.bones[oU].id === UU) return yU.bones[oU]
+         }
+         return null
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L81-L82` → after: `L8620-L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8620-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8620-L8626) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L81-L82)

```diff
-       setTextureArray(rr, Lr) {
-         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._checkUniform(rr), this._textureArrays[rr] = Lr, this
+       getBoneByName(UU) {
+         for (let oU = 0; oU < this.skeletons.length; oU++) {
+           const yU = this.skeletons[oU];
+           for (let oU = 0; oU < yU.bones.length; oU++)
+             if (yU.bones[oU].name === UU) return yU.bones[oU]
+         }
+         return null
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L84-L85` → after: `L8628-L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8628-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8628-L8631) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L84-L85)

```diff
-       setExternalTexture(rr, Lr) {
-         return -1 === this._options.externalTextures.indexOf(rr) && this._options.externalTextures.push(rr), this._externalTextures[rr] = Lr, this
+       getLightByName(UU) {
+         for (let oU = 0; oU < this.lights.length; oU++)
+           if (this.lights[oU].name === UU) return this.lights[oU];
+         return null
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L87-L88` → after: `L8633-L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8633-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8633-L8636) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L87-L88)

```diff
-       setFloat(rr, Lr) {
-         return this._checkUniform(rr), this._floats[rr] = Lr, this
+       getLightById(UU) {
+         for (let oU = 0; oU < this.lights.length; oU++)
+           if (this.lights[oU].id === UU) return this.lights[oU];
+         return null
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L90-L91` → after: `L8638-L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8638-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8638-L8641) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L90-L91)

```diff
-       setInt(rr, Lr) {
-         return this._checkUniform(rr), this._ints[rr] = Lr, this
+       getLightByUniqueId(UU) {
+         for (let oU = 0; oU < this.lights.length; oU++)
+           if (this.lights[oU].uniqueId === UU) return this.lights[oU];
+         return null
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L93-L94` → after: `L8643-L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8643-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8643-L8646) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L93-L94)

```diff
-       setUInt(rr, Lr) {
-         return this._checkUniform(rr), this._uints[rr] = Lr, this
+       getParticleSystemById(UU) {
+         for (let oU = 0; oU < this.TY.length; oU++)
+           if (this.TY[oU].id === UU) return this.TY[oU];
+         return null
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L96-L97` → after: `L8648-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8648-L8651) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L96-L97)

```diff
-       setFloats(rr, Lr) {
-         return this._checkUniform(rr), this._floatsArrays[rr] = Lr, this
+       getGeometryById(UU) {
+         for (let oU = 0; oU < this.geometries.length; oU++)
+           if (this.geometries[oU].id === UU) return this.geometries[oU];
+         return null
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L99-L100` → after: `L8653-L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8653-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8653-L8660) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L99-L100)

```diff
-       setColor3(rr, Lr) {
-         return this._checkUniform(rr), this._colors3[rr] = Lr, this
+       _getGeometryByUniqueId(UU) {
+         if (this._geometriesByUniqueId) {
+           const oU = this._geometriesByUniqueId[UU];
+           if (void 0 !== oU) return this.geometries[oU]
+         } else
+           for (let oU = 0; oU < this.geometries.length; oU++)
+             if (this.geometries[oU].uniqueId === UU) return this.geometries[oU];
+         return null
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L102-L103` → after: `L8662-L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8662-L8665) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L102-L103)

```diff
-       setColor3Array(rr, Lr) {
-         return this._checkUniform(rr), this._colors3Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b), rr)), []), this
+       getFrameGraphByName(UU) {
+         for (let oU = 0; oU < this.frameGraphs.length; oU++)
+           if (this.frameGraphs[oU].name === UU) return this.frameGraphs[oU];
+         return null
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L105-L106` → after: `L8667-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8667-L8670) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L105-L106)

```diff
-       setColor4(rr, Lr) {
-         return this._checkUniform(rr), this._colors4[rr] = Lr, this
+       pushGeometry(UU, oU) {
+         return !(!oU && this._getGeometryByUniqueId(UU.uniqueId)) && (this.addGeometry(UU), RU.b.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(UU)
+         })), !0)
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L108-L109` → after: `L8672-L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8672-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8672-L8681) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L108-L109)

```diff
-       setColor4Array(rr, Lr) {
-         return this._checkUniform(rr), this._colors4Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b, Lr.a), rr)), []), this
+       removeGeometry(UU) {
+         let oU;
+         if (this._geometriesByUniqueId) {
+           if (oU = this._geometriesByUniqueId[UU.uniqueId], void 0 === oU) return !1
+         } else if (oU = this.geometries.indexOf(UU), oU < 0) return !1;
+         if (oU !== this.geometries.length - 1) {
+           const UU = this.geometries[this.geometries.length - 1];
+           UU && (this.geometries[oU] = UU, this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = oU))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[UU.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(UU), !0
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L111-L112` → after: `L8683-L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8683-L8684) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L111-L112)

```diff
-       setVector2(rr, Lr) {
-         return this._checkUniform(rr), this._vectors2[rr] = Lr, this
+       getGeometries() {
+         return this.geometries
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L114-L115` → after: `L8686-L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8686-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8686-L8689) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L114-L115)

```diff
-       setVector3(rr, Lr) {
-         return this._checkUniform(rr), this._vectors3[rr] = Lr, this
+       getMeshById(UU) {
+         for (let oU = 0; oU < this.meshes.length; oU++)
+           if (this.meshes[oU].id === UU) return this.meshes[oU];
+         return null
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L117-L118` → after: `L8691-L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8691-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8691-L8694) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L117-L118)

```diff
-       setVector4(rr, Lr) {
-         return this._checkUniform(rr), this._vectors4[rr] = Lr, this
+       getMeshesById(UU) {
+         return this.meshes.filter((function(oU) {
+           return oU.id === UU
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L120-L121` → after: `L8696-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8696-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8696-L8699) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L120-L121)

```diff
-       setQuaternion(rr, Lr) {
-         return this._checkUniform(rr), this._quaternions[rr] = Lr, this
+       getTransformNodeById(UU) {
+         for (let oU = 0; oU < this.transformNodes.length; oU++)
+           if (this.transformNodes[oU].id === UU) return this.transformNodes[oU];
+         return null
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L123-L124` → after: `L8701-L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8701-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8701-L8704) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L123-L124)

```diff
-       setQuaternionArray(rr, Lr) {
-         return this._checkUniform(rr), this._quaternionsArrays[rr] = Lr.reduce(((rr, Lr) => (Lr.toArray(rr, rr.length), rr)), []), this
+       getTransformNodeByUniqueId(UU) {
+         for (let oU = 0; oU < this.transformNodes.length; oU++)
+           if (this.transformNodes[oU].uniqueId === UU) return this.transformNodes[oU];
+         return null
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L126-L127` → after: `L8706-L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8706-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8706-L8709) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L126-L127)

```diff
-       setMatrix(rr, Lr) {
-         return this._checkUniform(rr), this._matrices[rr] = Lr, this
+       getTransformNodesById(UU) {
+         return this.transformNodes.filter((function(oU) {
+           return oU.id === UU
+         }))
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L129-L133` → after: `L8711-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8711-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8711-L8739) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L129-L133)

```diff
-       setMatrices(rr, Lr) {
-         this._checkUniform(rr);
-         const tr = new Float32Array(16 * Lr.length);
-         for (let pr = 0; pr < Lr.length; pr++) {
-           Lr[pr].copyToArray(tr, 16 * pr)
+       getMeshByUniqueId(UU) {
+         for (let oU = 0; oU < this.meshes.length; oU++)
+           if (this.meshes[oU].uniqueId === UU) return this.meshes[oU];
+         return null
+       }
+       getLastMeshById(UU) {
+         for (let oU = this.meshes.length - 1; oU >= 0; oU--)
+           if (this.meshes[oU].id === UU) return this.meshes[oU];
+         return null
+       }
+       getLastTransformNodeById(UU) {
+         for (let oU = this.transformNodes.length - 1; oU >= 0; oU--)
+           if (this.transformNodes[oU].id === UU) return this.transformNodes[oU];
+         return null
+       }
+       getLastEntryById(UU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L135` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8741) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L135)

```diff
-         return this._matrixArrays[rr] = tr, this
+         return null
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L137-L138` → after: `L8743-L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8743-L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8743-L8753) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L137-L138)

```diff
-       setMatrix3x3(rr, Lr) {
-         return this._checkUniform(rr), this._matrices3x3[rr] = Lr, this
+       getNodeById(UU) {
+         const oU = this.getMeshById(UU);
+         if (oU) return oU;
+         const yU = this.getTransformNodeById(UU);
+         if (yU) return yU;
+         const qU = this.getLightById(UU);
+         if (qU) return qU;
+         const RU = this.getCameraById(UU);
+         if (RU) return RU;
+         const DU = this.getBoneById(UU);
+         return DU || null
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L140-L141` → after: `L8755-L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8755-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8755-L8765) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L140-L141)

```diff
-       setMatrix2x2(rr, Lr) {
-         return this._checkUniform(rr), this._matrices2x2[rr] = Lr, this
+       getNodeByName(UU) {
+         const oU = this.getMeshByName(UU);
+         if (oU) return oU;
+         const yU = this.getTransformNodeByName(UU);
+         if (yU) return yU;
+         const qU = this.getLightByName(UU);
+         if (qU) return qU;
+         const RU = this.getCameraByName(UU);
+         if (RU) return RU;
+         const DU = this.getBoneByName(UU);
+         return DU || null
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L143-L144` → after: `L8767-L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8767-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8767-L8770) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L143-L144)

```diff
-       setArray2(rr, Lr) {
-         return this._checkUniform(rr), this._vectors2Arrays[rr] = Lr, this
+       getMeshByName(UU) {
+         for (let oU = 0; oU < this.meshes.length; oU++)
+           if (this.meshes[oU].name === UU) return this.meshes[oU];
+         return null
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L146-L147` → after: `L8772-L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8772-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8772-L8775) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L146-L147)

```diff
-       setArray3(rr, Lr) {
-         return this._checkUniform(rr), this._vectors3Arrays[rr] = Lr, this
+       getTransformNodeByName(UU) {
+         for (let oU = 0; oU < this.transformNodes.length; oU++)
+           if (this.transformNodes[oU].name === UU) return this.transformNodes[oU];
+         return null
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L149-L150` → after: `L8777-L8785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8777-L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8777-L8785) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L149-L150)

```diff
-       setArray4(rr, Lr) {
-         return this._checkUniform(rr), this._vectors4Arrays[rr] = Lr, this
+       getLastSkeletonById(UU) {
+         for (let oU = this.skeletons.length - 1; oU >= 0; oU--)
+           if (this.skeletons[oU].id === UU) return this.skeletons[oU];
+         return null
+       }
+       getSkeletonByUniqueId(UU) {
+         for (let oU = 0; oU < this.skeletons.length; oU++)
+           if (this.skeletons[oU].uniqueId === UU) return this.skeletons[oU];
+         return null
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L152-L153` → after: `L8787-L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8787-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8787-L8790) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L152-L153)

```diff
-       setUniformBuffer(rr, Lr) {
-         return -1 === this._options.uniformBuffers.indexOf(rr) && this._options.uniformBuffers.push(rr), this._uniformBuffers[rr] = Lr, this
+       getSkeletonById(UU) {
+         for (let oU = 0; oU < this.skeletons.length; oU++)
+           if (this.skeletons[oU].id === UU) return this.skeletons[oU];
+         return null
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L155-L156` → after: `L8792-L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8792-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8792-L8795) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L155-L156)

```diff
-       setTextureSampler(rr, Lr) {
-         return -1 === this._options.samplerObjects.indexOf(rr) && this._options.samplerObjects.push(rr), this._textureSamplers[rr] = Lr, this
+       getSkeletonByName(UU) {
+         for (let oU = 0; oU < this.skeletons.length; oU++)
+           if (this.skeletons[oU].name === UU) return this.skeletons[oU];
+         return null
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L158-L159` → after: `L8797-L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8797-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8797-L8800) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L158-L159)

```diff
-       setStorageBuffer(rr, Lr) {
-         return -1 === this._options.storageBuffers.indexOf(rr) && this._options.storageBuffers.push(rr), this._storageBuffers[rr] = Lr, this
+       getMorphTargetManagerById(UU) {
+         for (let oU = 0; oU < this.morphTargetManagers.length; oU++)
+           if (this.morphTargetManagers[oU].uniqueId === UU) return this.morphTargetManagers[oU];
+         return null
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L161-L164` → after: `L8802-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8802-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8802-L8810) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L161-L164)

```diff
-       setDefine(rr, Lr) {
-         const tr = rr.trimEnd() + " ",
-           pr = this.options.defines.findIndex((Lr => Lr === rr || Lr.startsWith(tr)));
-         return pr >= 0 && this.options.defines.splice(pr, 1), ("boolean" !== typeof Lr || Lr) && this.options.defines.push(tr + Lr), this
+       getMorphTargetById(UU) {
+         for (let oU = 0; oU < this.morphTargetManagers.length; ++oU) {
+           const yU = this.morphTargetManagers[oU];
+           for (let oU = 0; oU < yU.numTargets; ++oU) {
+             const qU = yU.getTarget(oU);
+             if (qU.id === UU) return qU
+           }
+         }
+         return null
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L166-L167` → after: `L8812-L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8812-L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8812-L8820) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L166-L167)

```diff
-       isReadyForSubMesh(rr, Lr, tr) {
-         return this.isReady(rr, tr, Lr)
+       getMorphTargetByName(UU) {
+         for (let oU = 0; oU < this.morphTargetManagers.length; ++oU) {
+           const yU = this.morphTargetManagers[oU];
+           for (let oU = 0; oU < yU.numTargets; ++oU) {
+             const qU = yU.getTarget(oU);
+             if (qU.name === UU) return qU
+           }
+         }
+         return null
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L169-L173` → after: `L8822-L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8822-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8822-L8825) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L169-L173)

```diff
-       isReady(rr, Lr, tr) {
-         const pr = tr && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const rr = pr ? tr._drawWrapper : this._drawWrapper;
-           if (rr.effect && rr._wasPreviouslyReady && rr._wasPreviouslyUsingInstances === Lr) return !0
+       getPostProcessByName(UU) {
+         for (let oU = 0; oU < this.postProcesses.length; ++oU) {
+           const yU = this.postProcesses[oU];
+           if (yU.name === UU) return yU
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L175-L243` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8827) · [Before (L175-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L175-L243)

```diff
-         const Kr = this.rM(),
-           br = Kr.zB(),
-           Sr = [],
-           Rr = [];
-         let Nr = null,
-           ar = this._shaderPath,
-           Zr = this._options.uniforms,
-           vr = this._options.uniformBuffers,
-           wr = this._options.samplers;
-         br.getCaps().multiview && Kr.activeCamera && Kr.activeCamera.outputRenderTarget && Kr.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Sr.push("#define MULTIVIEW"), -1 !== Zr.indexOf("viewProjection") && -1 === Zr.indexOf("viewProjectionR") &&  … [truncated]
-         for (let sr = 0; sr < this._options.defines.length; sr++) {
-           const rr = 0 === this._options.defines[sr].indexOf("#define") ? this._options.defines[sr] : `#define ${this._options.defines[sr]}`;
-           Sr.push(rr)
-         }
-         for (let sr = 0; sr < this._options.attributes.length; sr++) Rr.push(this._options.attributes[sr]);
-         if (rr && rr.isVerticesDataPresent(Cr.m.ColorKind) && (-1 === Rr.indexOf(Cr.m.ColorKind) && Rr.push(Cr.m.ColorKind), Sr.push("#define VERTEXCOLOR")), Lr && (Sr.push("#define INSTANCES"), (0, qr.qb)(Rr, this._materialHelperNeedsPreviousMatrices), rr?.hasThinInstances && (S … [truncated]
- ... (53 more removed lines; see GitHub link above)
+         return null
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L245-L249` → after: `L8829-L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8829-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8829-L8830) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L245-L249)

```diff
-       bindOnlyWorldMatrix(rr, Lr) {
-         const tr = Lr ?? this.getEffect();
-         if (!tr) return;
-         const pr = this._options.uniforms; - 1 !== pr.indexOf("world") && tr.setMatrix("world", rr);
-         const sr = this.rM(); - 1 !== pr.indexOf("worldView") && (rr.multiplyToRef(sr.getViewMatrix(), this._cachedWorldViewMatrix), tr.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== pr.indexOf("worldViewProjection") && (rr.multiplyToRef(sr.getTransformMatrix(), thi … [truncated]
+       isActiveMesh(UU) {
+         return -1 !== this._activeMeshes.indexOf(UU)
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L251-L252` → after: `L8832-L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8832-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8832-L8833) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L251-L252)

```diff
-       bindForSubMesh(rr, Lr, tr) {
-         this.bind(rr, Lr, tr._drawWrapperOverride?.effect, tr)
+       get uid() {
+         return this._uid || (this._uid = qU.m.RandomId()), this._uid
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L254-L269` → after: `L8835-L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8835-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8835-L8943) · [Before (L254-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L254-L269)

```diff
-       bind(rr, Lr, tr, pr) {
-         const sr = pr && this._storeEffectOnSubMeshes,
-           Kr = tr ?? (sr ? pr.effect : this.getEffect());
-         if (!Kr) return;
-         const Cr = this.rM();
-         this._activeEffect = Kr, this.bindOnlyWorldMatrix(rr, tr);
-         const br = this._options.uniformBuffers;
-         let kr = !1;
-         if (Kr && br && br.length > 0 && Cr.zB().supportsUniformBuffers)
-           for (let Rr = 0; Rr < br.length; ++Rr) {
-             switch (br[Rr]) {
-               case "Mesh":
-                 Lr && (Lr.getMeshUniformBuffer().bindToEffect(Kr, "Mesh"), Lr.transferToEffect(rr));
-                 break;
-               case "Scene":
-                 (0, qr.v)(Kr, Cr.getSceneUniformBuffer()), Cr.finalizeSceneUbo(), kr = !0
+       addExternalData(UU, oU) {
+         return this._externalData || (this._externalData = new MU), this._externalData.add(UU, oU)
+       }
+       getExternalData(UU) {
+         return this._externalData ? this._externalData.get(UU) : null
+       }
+       getOrAddExternalDataWithFactory(UU, oU) {
+         return this._externalData || (this._externalData = new MU), this._externalData.getOrAddWithFactory(UU, oU)
+       }
+       removeExternalData(UU) {
+         return this._externalData.remove(UU)
+       }
+       _evaluateSubMesh(UU, oU, yU, qU) {
+         if (qU || UU.isInFrustum(this._frustumPlanes)) {
+           for (let qU = 0, RU = this._evaluateSubMeshStage; qU < RU.length; qU++) {
+             RU[qU].action(oU, UU)
+ ... (93 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L272-L273` → after: `L8946-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8946-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L8946-L9043) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L272-L273)

```diff
-         const Sr = Lr && sr ? this._mustRebind(Cr, Kr, pr, Lr.visibility) : Cr.getCachedMaterial() !== this;
-         if (Kr && Sr) {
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
+ ... (82 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L275-L314` → after: `L9045-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9045-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9045-L9076) · [Before (L275-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L275-L314)

```diff
-           for (rr in kr || -1 === this._options.uniforms.indexOf("view") || Kr.setMatrix("view", Cr.getViewMatrix()), kr || -1 === this._options.uniforms.indexOf("projection") || Kr.setMatrix("projection", Cr.getProjectionMatrix()), kr || -1 === this._options.uniforms.indexOf("vi … [truncated]
-           for (rr in this._internalTextures) Kr._bindTexture(rr, this._internalTextures[rr]);
-           for (rr in this._textureArrays) Kr.setTextureArray(rr, this._textureArrays[rr]);
-           for (rr in this._ints) Kr.setInt(rr, this._ints[rr]);
-           for (rr in this._uints) Kr.setUInt(rr, this._uints[rr]);
-           for (rr in this._floats) Kr.setFloat(rr, this._floats[rr]);
-           for (rr in this._floatsArrays) Kr.setArray(rr, this._floatsArrays[rr]);
-           for (rr in this._colors3) Kr.setColor3(rr, this._colors3[rr]);
-           for (rr in this._colors3Arrays) Kr.setArray3(rr, this._colors3Arrays[rr]);
-           for (rr in this._colors4) {
-             const Lr = this._colors4[rr];
-             Kr.setFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a)
-           }
-           for (rr in this._colors4Arrays) Kr.setArray4(rr, this._colors4Arrays[rr]);
-           for (rr in this._vectors2) Kr.setVector2(rr, this._vectors2[rr]);
-           for (rr in this._vectors3) Kr.setVector3(rr, this._vectors3[rr]);
- ... (24 more removed lines; see GitHub link above)
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             qU.m.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const oU = this.getBoundingBoxRenderer?.();
+             for (let yU = 0; yU < this._renderTargets.length; yU++) {
+               const qU = this._renderTargets.data[yU];
+               if (qU._shouldRender()) {
+                 this._renderId++;
+                 const yU = qU.activeCamera && qU.activeCamera !== this.activeCamera;
+                 oU && !UU && (UU = oU.renderList.length > 0 ? oU.renderList.data.slice() : [], UU.length = oU.renderList.length), qU.render(yU, this.dumpNextRenderTargets), DU = !0
+               }
+             }
+             oU && UU && (oU.renderList.data = UU, oU.renderList.length = UU.length), qU.m.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const oU = this.getBoundingBoxRenderer?.();
+             oU && !UU && (UU = oU.renderList.length > 0 ? oU.renderList.data.slice() : [], UU.length = oU.renderList.length);
+ ... (16 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L316-L321` → after: `L9078-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9078-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9078-L9140) · [Before (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L316-L321)

```diff
-         if (Kr && Lr && (Sr || !this.isFrozen)) {
-           (0, qr.s)(Lr, Kr), Lr.morphTargetManager && Lr.morphTargetManager.isUsingTextureForTargets && Lr.morphTargetManager._bind(Kr);
-           const rr = Lr.bakedVertexAnimationManager;
-           if (rr && rr.isEnabled) {
-             const rr = sr ? pr._drawWrapper : this._drawWrapper;
-             Lr.bakedVertexAnimationManager?.bind(Kr, !!rr._wasPreviouslyUsingInstances)
+         if (this.postProcessManager && !UU._multiviewTexture) {
+           const oU = UU.outputRenderTarget ? UU.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(UU.isIntermediate, oU)
+         }
+         for (let qU = 0, kU = this._afterCameraPostProcessStage; qU < kU.length; qU++) {
+           kU[qU].action(this.activeCamera)
+         }
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === UU.cameraRigMode || UU._renderingMultiview) return UU._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(UU, void 0, oU), void this.onAfterRenderCameraObservable.notifyObservers(UU);
+         if (UU._useMultiviewToSingleView) this._renderMultiviewToSingleView(UU);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(UU);
+           for (let oU = 0; oU < UU._rigCameras.length; oU++) this._renderForCamera(UU._rigCameras[oU], UU)
+ ... (47 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L326-L331` → after: `L9161-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9161-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9161-L9171) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L326-L331)

```diff
-       getActiveTextures() {
-         const rr = super.getActiveTextures();
-         for (const Lr in this._textures) rr.push(this._textures[Lr]);
-         for (const Lr in this._textureArrays) {
-           const tr = this._textureArrays[Lr];
-           for (let Lr = 0; Lr < tr.length; Lr++) rr.push(tr[Lr])
+       _renderWithFrameGraphAfterBeforeRender(UU) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const oU = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), qU.m.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let UU = 0; UU < this._renderTargets.length; UU++) {
+             const yU = this._renderTargets.data[UU],
+               qU = yU.activeCamera || oU;
+             this._renderRenderTarget(yU, qU, !0, this.dumpNextRenderTargets)
+           }
+           qU.m.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L333` → after: `L9173-L9206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9173-L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9173-L9206) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L333)

```diff
-         return rr
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let yU = 0, qU = this._beforeClearStage; yU < qU.length; yU++) {
+           qU[yU].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const oU = this.getActiveMeshCandidates(),
+             yU = oU.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let UU = 0; UU < yU; UU++) {
+                 const yU = oU.data[UU];
+                 yU._internalAbstractMeshDataInfo._wasActiveLastFrame && yU.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const UU = this._activeParticleSystems.length;
+ ... (18 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L335-L345` → after: `L9208-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9208-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9208-L9213) · [Before (L335-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L335-L345)

```diff
-       hasTexture(rr) {
-         if (super.hasTexture(rr)) return !0;
-         for (const tr in this._textures)
-           if (this._textures[tr] === rr) return !0;
-         const Lr = rr.getInternalTexture();
-         for (const tr in this._internalTextures)
-           if (this._internalTextures[tr] === Lr) return !0;
-         for (const tr in this._textureArrays) {
-           const Lr = this._textureArrays[tr];
-           for (let tr = 0; tr < Lr.length; tr++)
-             if (Lr[tr] === rr) return !0
+       _renderRenderTarget(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, UU._shouldRender()) {
+           if (this._renderId++, this.activeCamera = oU, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), UU.render(yU, qU)
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L347` → after: `L9215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9215) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L347)

```diff
-         return !1
+         this._intermediateRendering = !1
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L349-L389` → after: `L9217-L9226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9217-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9217-L9226) · [Before (L349-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L349-L389)

```diff
-       clone(rr) {
-         const Lr = pr.e.Clone((() => new Zr(rr, this.rM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         Lr.name = rr, Lr.id = rr, "object" === typeof Lr._shaderPath && (Lr._shaderPath = {
-           ...Lr._shaderPath
-         }), this._options = {
-           ...this._options
-         };
-         const tr = Object.keys(this._options);
-         for (const pr of tr) {
-           const rr = this._options[pr];
-           Array.isArray(rr) && (this._options[pr] = rr.slice(0))
-         }
-         this.stencil.copyTo(Lr.stencil);
-         for (const pr in this._textures) Lr.setTexture(pr, this._textures[pr]);
-         for (const pr in this._internalTextures) Lr.setInternalTexture(pr, this._internalTextures[pr]);
-         for (const pr in this._textureArrays) Lr.setTextureArray(pr, this._textureArrays[pr]);
- ... (25 more removed lines; see GitHub link above)
+       render() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.FQ) return;
+         const yU = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(UU, oU)
+         } finally {
+           this._renderingMeshEvaluationDepth = yU
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L391-L398` → after: `L9228-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9228-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9228-L9262) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L391-L398)

```diff
-       dispose(rr, Lr, tr) {
-         if (Lr) {
-           let rr;
-           for (rr in this._textures) this._textures[rr].dispose();
-           for (rr in this._internalTextures) this._internalTextures[rr].dispose();
-           for (rr in this._textureArrays) {
-             const Lr = this._textureArrays[rr];
-             for (let rr = 0; rr < Lr.length; rr++) Lr[rr].dispose()
+       _renderFrame(UU, oU) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), CU.b.iW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const yU of this.activeCameras) this._checkCameraRenderTarget(yU);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let yU = 0, qU = this._beforeCameraUpdateStage; yU < qU.length; yU++) {
+           qU[yU].action()
+         }
+         if (UU)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let yU = 0; yU < this.activeCameras.length; yU++) {
+               const UU = this.activeCameras[yU];
+               if (UU.update(), 0 !== UU.cameraRigMode)
+                 for (let oU = 0; oU < UU._rigCameras.length; oU++) UU._rigCameras[oU].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let yU = 0; yU < this.activeCamera._rigCameras.length; yU++) this.activeCamera._rigCameras[yU].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(UU, oU);
+ ... (19 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L401` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9282) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L401)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(rr, Lr, tr)
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L403-L446` → after: `L9284-L9421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9284-L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9284-L9421) · [Before (L403-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L403-L446)

```diff
-       serialize() {
-         const rr = pr.e.Serialize(this);
-         let Lr;
-         for (Lr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._texture … [truncated]
-         for (Lr in rr.textureArrays = {}, this._textureArrays) {
-           rr.textureArrays[Lr] = [];
-           const tr = this._textureArrays[Lr];
-           for (let pr = 0; pr < tr.length; pr++) rr.textureArrays[Lr].push(tr[pr].serialize())
-         }
-         for (Lr in rr.ints = {}, this._ints) rr.ints[Lr] = this._ints[Lr];
-         for (Lr in rr.uints = {}, this._uints) rr.uints[Lr] = this._uints[Lr];
-         for (Lr in rr.floats = {}, this._floats) rr.floats[Lr] = this._floats[Lr];
-         for (Lr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Lr] = this._floatsArrays[Lr];
-         for (Lr in rr.colors3 = {}, this._colors3) {
-           const tr = this._colors3[Lr];
-           rr.colors3[Lr] = [tr.r, tr.g, tr.b]
- ... (28 more removed lines; see GitHub link above)
+       freezeMaterials() {
+         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].freeze()
+       }
+       unfreezeMaterials() {
+         for (let UU = 0; UU < this.materials.length; UU++) this.materials[UU].unfreeze()
+       }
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
+ ... (122 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L451-L471` → after: `L9597-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9597-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9597-L9610) · [Before (L451-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L451-L471)

```diff
-     function vr(rr, Lr, tr) {
-       const sr = pr.e.Parse((() => new Zr(rr.name, Lr, rr.shaderPath, rr.options, rr.storeEffectOnSubMeshes)), rr, Lr, tr);
-       let Cr;
-       for (Cr in rr.stencil && sr.stencil.parse(rr.stencil, Lr, tr), rr.textures) sr.setTexture(Cr, br.f.Parse(rr.textures[Cr], Lr, tr));
-       for (Cr in rr.textureArrays) {
-         const pr = rr.textureArrays[Cr],
-           Kr = [];
-         for (let rr = 0; rr < pr.length; rr++) Kr.push(br.f.Parse(pr[rr], Lr, tr));
-         sr.setTextureArray(Cr, Kr)
-       }
-       for (Cr in rr.ints) sr.setInt(Cr, rr.ints[Cr]);
-       for (Cr in rr.uints) sr.setUInt(Cr, rr.uints[Cr]);
-       for (Cr in rr.floats) sr.setFloat(Cr, rr.floats[Cr]);
-       for (Cr in rr.floatsArrays) sr.setFloats(Cr, rr.floatsArrays[Cr]);
-       for (Cr in rr.colors3) {
-         const Lr = rr.colors3[Cr];
- ... (5 more removed lines; see GitHub link above)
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
+       constructor(UU) {
+         super(...UU)
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L473-L488` → after: `L9612-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9612-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9612-L9613) · [Before (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L473-L488)

```diff
-       for (Cr in rr.colors3Arrays) {
-         const Lr = rr.colors3Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 3 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
-           r: rr[0],
-           g: rr[1],
-           b: rr[2]
-         })));
-         sr.setColor3Array(Cr, Lr)
-       }
-       for (Cr in rr.colors4) {
-         const Lr = rr.colors4[Cr];
-         sr.setColor4(Cr, {
-           r: Lr[0],
-           g: Lr[1],
-           b: Lr[2],
-           a: Lr[3]
-         })
+       static Create() {
+         return Object.create(RU.prototype)
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L490-L503` → after: `L9615-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9615-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9615-L9623) · [Before (L490-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L490-L503)

```diff
-       for (Cr in rr.colors4Arrays) {
-         const Lr = rr.colors4Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 4 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
-           r: rr[0],
-           g: rr[1],
-           b: rr[2],
-           a: rr[3]
-         })));
-         sr.setColor4Array(Cr, Lr)
-       }
-       for (Cr in rr.vectors2) {
-         const Lr = rr.vectors2[Cr];
-         sr.setVector2(Cr, {
-           x: Lr[0],
-           y: Lr[1]
+       registerStep(UU, oU, yU) {
+         let qU, RU = 0;
+         for (; RU < this.length; RU++) {
+           if (qU = this[RU].index, UU < qU) break
+         }
+         this.splice(RU, 0, {
+           index: UU,
+           component: oU,
+           action: yU.bind(oU)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L506-L512` → after: `L9626-L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9626-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9626-L9627) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L506-L512)

```diff
-       for (Cr in rr.vectors3) {
-         const Lr = rr.vectors3[Cr];
-         sr.setVector3(Cr, {
-           x: Lr[0],
-           y: Lr[1],
-           z: Lr[2]
-         })
+       clear() {
+         this.length = 0
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L514-L521` → after: `L9629-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9629-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9629-L9643) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L514-L521)

```diff
-       for (Cr in rr.vectors4) {
-         const Lr = rr.vectors4[Cr];
-         sr.setVector4(Cr, {
-           x: Lr[0],
-           y: Lr[1],
-           z: Lr[2],
-           w: Lr[3]
-         })
+     }
+   },
+   43384: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       c: () => kU,
+       g: () => qU,
+       j: () => RU,
+       m: () => DU
+     });
+ 
+     function qU(UU, oU, yU, qU, RU, DU) {
+       function VU(UU) {
+         if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
+         return UU
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L523-L533` → after: `L9645-L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9645-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9645-L9663) · [Before (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L523-L533)

```diff
-       for (Cr in rr.quaternions) sr.setQuaternion(Cr, Kr.e.FromArray(rr.quaternions[Cr]));
-       for (Cr in rr.matrices) sr.setMatrix(Cr, Kr.c.FromArray(rr.matrices[Cr]));
-       const kr = sr;
-       for (Cr in rr.matrixArray) kr._matrixArrays[Cr] = new Float32Array(rr.matrixArray[Cr]);
-       for (Cr in rr.matrices3x3) sr.setMatrix3x3(Cr, rr.matrices3x3[Cr]);
-       for (Cr in rr.matrices2x2) sr.setMatrix2x2(Cr, rr.matrices2x2[Cr]);
-       for (Cr in rr.vectors2Arrays) sr.setArray2(Cr, rr.vectors2Arrays[Cr]);
-       for (Cr in rr.vectors3Arrays) sr.setArray3(Cr, rr.vectors3Arrays[Cr]);
-       for (Cr in rr.vectors4Arrays) sr.setArray4(Cr, rr.vectors4Arrays[Cr]);
-       for (Cr in rr.quaternionsArrays) sr.setArray4(Cr, rr.quaternionsArrays[Cr]);
-       return sr
+       for (var kU, MU = qU.kind, ZU = "getter" === MU ? "get" : "setter" === MU ? "set" : "value", nU = !oU && UU ? qU.static ? UU : UU.prototype : null, TU = oU || (nU ? Object.getOwnPropertyDescriptor(nU, qU.name) : {}), hU = !1, PU = yU.length - 1; PU >= 0; PU--) {
+         var pU = {};
+         for (var mU in qU) pU[mU] = "access" === mU ? {} : qU[mU];
+         for (var mU in qU.access) pU.access[mU] = qU.access[mU];
+         pU.addInitializer = function(UU) {
+           if (hU) throw new TypeError("Cannot add initializers after decoration has completed");
+           DU.push(VU(UU || null))
+         };
+         var CU = (0, yU[PU])("accessor" === MU ? {
+           get: TU.get,
+           set: TU.set
+         } : TU[ZU], pU);
+         if ("accessor" === MU) {
+           if (void 0 === CU) continue;
+           if (null === CU || "object" !== typeof CU) throw new TypeError("Object expected");
+           (kU = VU(CU.get)) && (TU.get = kU), (kU = VU(CU.set)) && (TU.set = kU), (kU = VU(CU.init)) && RU.unshift(kU)
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L535-L546` → after: `L9665-L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9665-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9665-L9668) · [Before (L535-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L535-L546)

```diff
-     async function wr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((sr, Kr) => {
-         const Cr = new Sr.e;
-         Cr.addEventListener("readystatechange", (() => {
-           if (4 == Cr.readyState)
-             if (200 == Cr.status) {
-               const Lr = vr(JSON.parse(Cr.responseText), tr || Nr.c.LastCreatedScene, pr);
-               rr && (Lr.name = rr), sr(Lr)
-             } else Kr("Unable to load the ShaderMaterial")
-         })), Cr.open("GET", Lr), Cr.send()
-       }))
+ 
+     function RU(UU, oU, yU) {
+       for (var qU = arguments.length > 2, RU = 0; RU < oU.length; RU++) yU = qU ? oU[RU].call(UU, yU) : oU[RU].call(UU);
+       return qU ? yU : void 0
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L548-L561` → after: `L9670-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9670-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9670-L9675) · [Before (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L548-L561)

```diff
-     async function xr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const pr = this?.SnippetUrl ?? Zr.SnippetUrl;
-       return await new Promise(((sr, Kr) => {
-         const Cr = new Sr.e;
-         Cr.addEventListener("readystatechange", (() => {
-           if (4 == Cr.readyState)
-             if (200 == Cr.status) {
-               const pr = JSON.parse(JSON.parse(Cr.responseText).jsonPayload),
-                 Kr = vr(JSON.parse(pr.shaderMaterial), Lr || Nr.c.LastCreatedScene, tr);
-               Kr.snippetId = rr, sr(Kr)
-             } else Kr("Unable to load the snippet " + rr)
-         })), Cr.open("GET", pr + "/" + rr.replace(/#/g, "/")), Cr.send()
-       }))
+ 
+     function DU(UU, oU, yU) {
+       return "symbol" === typeof oU && (oU = oU.description ? "[".concat(oU.description, "]") : ""), Object.defineProperty(UU, "name", {
+         configurable: !0,
+         value: yU ? "".concat(yU, " ", oU) : oU
+       })
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L563-L565` → after: `L9677-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9677-L9678) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L563-L565)

```diff
-     Zr.SnippetUrl = "https://snippet.babylonjs.com";
-     const jr = xr;
-     let gr = !1;
+     Object.create;
+     Object.create;
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L567-L568` → after: `L9680-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9680-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/313.js#L9680-L9690) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/313.js#L567-L568)

```diff
-     function cr() {
-       gr || (gr = !0, Zr.Parse = vr, Zr.ParseFromFileAsync = wr, Zr.ParseFromSnippetAsync = xr, Zr.CreateFromSnippetAsync = jr, (0, ar.h)("BABYLON.ShaderMaterial", Zr))
+     function VU(UU, oU, yU, qU) {
+       if ("a" === yU && !qU) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof oU ? UU !== oU || !qU : !oU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === yU ? qU : "a" === yU ? qU.call(UU) : qU ? qU.value : oU.get(UU)
+     }
+ 
+     function kU(UU, oU, yU, qU, RU) {
+       if ("m" === qU) throw new TypeError("Private method is not writable");
+       if ("a" === qU && !RU) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof oU ? UU !== oU || !RU : !oU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === qU ? RU.call(UU, yU) : RU ? RU.value = yU : oU.set(UU, yU), yU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314];
+ export const ids = [314, 703];
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L4-L6)

```diff
-   43261: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => it
+   43243: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L376-L615` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L9-L10) · [Before (L376-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L376-L615)

```diff
-       constructor(rr) {
-         this.Ye = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ye = Tr(rr), this.positionStarts = [];
-         let Lr = 0;
-         for (const tr of this.Ye) this.positionStarts.push(Lr), Lr += tr.endMs - tr.startMs;
-         this.durationMs = Lr
-       }
-       get startMs() {
-         var rr, Lr;
-         return null !== (rr = null === (Lr = this.Ye[0]) || void 0 === Lr ? void 0 : Lr.startMs) && void 0 !== rr ? rr : 0
-       }
-       get endMs() {
-         var rr, Lr;
-         return null !== (rr = null === (Lr = this.Ye.at(-1)) || void 0 === Lr ? void 0 : Lr.endMs) && void 0 !== rr ? rr : 0
-       }
-       toPosition(rr) {
-         for (let Lr = 0; Lr < this.Ye.length; Lr++) {
- ... (224 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L617-L618` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L12-L13) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L617-L618)

```diff
-       needs(rr) {
-         return null === this.getFresh(rr) && !this.unavailable.has(rr)
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersStore : qU.ShadersStoreWGSL
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L620-L623` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L15-L16) · [Before (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L620-L623)

```diff
-       request(rr) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const Lr = rr.filter((rr => this.needs(rr)));
-         Lr.length > 0 && this.fetch(this.source, Lr.slice(0, this.source.maxSequences))
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.IncludesShadersStore : qU.IncludesShadersStoreWGSL
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2016-L2636` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/314.js#L30-L31) · [Before (L2016-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/314.js#L2016-L2636)

```diff
-       play: "M7 4v16l13-8z",
-       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
-       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
-     };
- 
-     function vt(rr) {
-       let {
-         label: Lr,
-         onClick: tr,
-         children: pr
-       } = rr;
-       return (0, er.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: Lr,
-         "aria-label": Lr,
- ... (605 more removed lines; see GitHub link above)
+       name: RU,
+       shader: DU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L5)

```diff
-   43269: (rr, Lr, tr) => {
+   43449: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L9` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L7-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L8-L9)

```diff
-       d: () => nC,
-       f: () => Nk
+       e: () => TU,
+       f: () => MU,
+       i: () => PU,
+       k: () => ZU,
+       l: () => kU,
+       p: () => nU
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11-L39` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L14-L15) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11-L39)

```diff
-     var pr, sr = Object.defineProperty,
-       Kr = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? sr(rr, Lr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: tr
-       }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr),
-       Cr = Object.defineProperty,
-       br = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? Cr(rr, Lr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: tr
-       }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr),
-       kr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(kr || {});
-     const Sr = {
- ... (13 more removed lines; see GitHub link above)
+     var qU = yU(41680),
+       RU = yU(43452);
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L41-L66` → after: `L17-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L17-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L17-L44) · [Before (L41-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L41-L66)

```diff
-     function qr(rr) {
-       if (Nr[rr]) return Nr[rr];
-       const Lr = globalThis[rr],
-         tr = Lr.prototype,
-         pr = rr in Sr ? Sr[rr] : void 0,
-         sr = Boolean(pr && pr.every((rr => {
-           var Lr, pr;
-           return Boolean(null == (pr = null == (Lr = Object.getOwnPropertyDescriptor(tr, rr)) ? void 0 : Lr.get) ? void 0 : pr.toString().includes("[native code]"))
-         }))),
-         Kr = rr in Rr ? Rr[rr] : void 0,
-         Cr = Boolean(Kr && Kr.every((rr => {
-           var Lr;
-           return "function" === typeof tr[rr] && (null == (Lr = tr[rr]) ? void 0 : Lr.toString().includes("[native code]"))
-         })));
-       if (sr && Cr && !globalThis.Zone) return Nr[rr] = Lr.prototype, Lr.prototype;
-       try {
- ... (10 more removed lines; see GitHub link above)
+     function DU(UU, oU, yU, qU) {
+       switch (oU) {
+         case 5120: {
+           let oU = UU.getInt8(yU);
+           return qU && (oU = Math.max(oU / 127, -1)), oU
+         }
+         case 5121: {
+           let oU = UU.getUint8(yU);
+           return qU && (oU /= 255), oU
+         }
+         case 5122: {
+           let oU = UU.getInt16(yU, !0);
+           return qU && (oU = Math.max(oU / 32767, -1)), oU
+         }
+         case 5123: {
+           let oU = UU.getUint16(yU, !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L71-L77` → after: `L48-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L48-L76) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L71-L77)

```diff
-     function ar(rr, Lr, tr) {
-       var pr, sr;
-       const Kr = null == (pr = Br[rr]) ? void 0 : pr[tr];
-       if (Kr) return Kr.call(Lr);
-       const Cr = qr(rr),
-         br = null == (sr = Object.getOwnPropertyDescriptor(Cr, tr)) ? void 0 : sr.get;
-       return br ? ((Br[rr] || (Br[rr] = {}))[tr] = br, br.call(Lr)) : Lr[tr]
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
+         case 5131:
+           UU.setUint16(yU, (0, RU.g)(DU), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L81-L85` → after: `L79-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L79-L94) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L81-L85)

```diff
-     function Zr(rr, Lr, tr) {
-       const pr = `${rr}.${String(tr)}`;
-       if (er[pr]) return er[pr].bind(Lr);
-       const sr = qr(rr)[tr];
-       return "function" !== typeof sr ? Lr[tr] : (er[pr] = sr, sr.bind(Lr))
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
+           throw new Error(`Invalid type '${UU}'`)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L87-L156` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L96-L116) · [Before (L87-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L87-L156)

```diff
-     let vr = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (vr = () => (new Date).getTime());
-     const wr = {
-       ownerDocument: function(rr) {
-         return ar("Node", rr, "ownerDocument")
-       },
-       childNodes: function(rr) {
-         return ar("Node", rr, "childNodes")
-       },
-       parentNode: function(rr) {
-         return ar("Node", rr, "parentNode")
-       },
-       parentElement: function(rr) {
-         return ar("Node", rr, "parentElement")
-       },
-       textContent: function(rr) {
- ... (54 more removed lines; see GitHub link above)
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
+           pU = kU(RU);
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L165-L167` → after: `L121-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L121-L141) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L165-L167)

```diff
-     function jr(rr) {
-       const Lr = rr && "host" in rr && "mode" in rr && wr.host(rr) || null;
-       return Boolean(Lr && "shadowRoot" in Lr && wr.shadowRoot(Lr) === rr)
+     function ZU(UU, oU, yU, RU, DU, VU, ZU, nU) {
+       const TU = oU * kU(yU),
+         hU = ZU * oU;
+       if (5126 !== yU || DU !== TU) {
+         const qU = new Float32Array(hU);
+         return MU(UU, RU, DU, oU, yU, hU, VU, ((UU, yU) => {
+           for (let RU = 0; RU < oU; RU++) qU[yU + RU] = UU[RU]
+         })), qU
+       }
+       if (!(UU instanceof Array || UU instanceof Float32Array) || 0 !== RU || UU.length !== hU) {
+         if (UU instanceof Array) {
+           const oU = RU / 4;
+           return UU.slice(oU, oU + hU)
+         }
+         if (ArrayBuffer.isView(UU)) {
+           const oU = UU.byteOffset + RU;
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L170-L171` → after: `L144-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L144-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L144-L216) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L170-L171)

```diff
-     function gr(rr) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(rr)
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
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (57 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L174-L183` → after: `L219-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L219-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L219-L225) · [Before (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L174-L183)

```diff
-     function cr(rr) {
-       try {
-         const tr = rr.rules || rr.cssRules;
-         if (!tr) return null;
-         let pr = rr.href;
-         !pr && rr.ownerNode && (pr = rr.ownerNode.baseURI);
-         const sr = Array.from(tr, (rr => lr(rr, pr))).join("");
-         return (Lr = sr).includes(" background-clip: text;") && !Lr.includes(" -webkit-background-clip: text;") && (Lr = Lr.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Lr
-       } catch (tr) {
-         return null
+     function hU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (Array.isArray(UU)) {
+         for (let RU = 0; RU < oU; RU++)
+           if (UU[yU + RU] - qU > 65535) return !0;
+         return !1
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L185` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L227) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L185)

```diff
-       var Lr
+       return 4 === UU.BYTES_PER_ELEMENT
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L188-L203` → after: `L230-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L230-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L230-L271) · [Before (L188-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L188-L203)

```diff
-     function lr(rr, Lr) {
-       if (function(rr) {
-           return "styleSheet" in rr
-         }(rr)) {
-         let Lr;
-         try {
-           Lr = cr(rr.styleSheet) || function(rr) {
-             const {
-               cssText: Lr
-             } = rr;
-             if (Lr.split('"').length < 3) return Lr;
-             const tr = ["@import", `url(${JSON.stringify(rr.href)})`];
-             return "" === rr.layerName ? tr.push("layer") : rr.layerName && tr.push(`layer(${rr.layerName})`), rr.supportsText && tr.push(`supports(${rr.supportsText})`), rr.media.length && tr.push(rr.media.mediaText), tr.join(" ") + ";"
-           }(rr)
-         } catch (tr) {
-           Lr = rr.cssText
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
+       l: () => bU
+     });
+     class qU {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L205-L213` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L273-L274) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L205-L213)

```diff
-         return rr.styleSheet.href ? Wr(Lr, rr.styleSheet.href) : Lr
-       } {
-         let tr = rr.cssText;
-         return function(rr) {
-           return "selectorText" in rr
-         }(rr) && rr.selectorText.includes(":") && (tr = function(rr) {
-           const Lr = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
-           return rr.replace(Lr, "$1\\$2")
-         }(tr)), Lr ? Wr(tr, Lr) : tr
+         for (const RU of this.children) qU += RU.process(UU, oU, yU);
+         return this.additionalDefineKey && (UU[this.additionalDefineKey] = this.additionalDefineValue || "true", yU[this.additionalDefineKey] = UU[this.additionalDefineKey]), qU
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L218-L223` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L279) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L218-L223)

```diff
-         br(this, "idNodeMap", new Map), br(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(rr) {
-         var Lr;
-         if (!rr) return -1;
-         return (null == (Lr = this.getMeta(rr)) ? void 0 : Lr.id) ?? -1
+         this._lines = []
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L225-L226` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L281-L282) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L225-L226)

```diff
-       cKr(rr) {
-         return this.idNodeMap.get(rr) || null
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L228-L229` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L284-L285) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L228-L229)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L231-L232` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L287-L311) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L231-L232)

```diff
-       getMeta(rr) {
-         return this.nodeMetaMap.get(rr) || null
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

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L234-L236` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L313-L320) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L234-L236)

```diff
-       removeNodeFromMap(rr) {
-         const Lr = this.getId(rr);
-         this.idNodeMap.delete(Lr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
+     }
+     class DU extends qU {
+       process(UU, oU, yU) {
+         for (let qU = 0; qU < this.children.length; qU++) {
+           const RU = this.children[qU];
+           if (RU.isValid(UU)) return RU.process(UU, oU, yU)
+         }
+         return ""
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L238-L239` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L322-L325) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L238-L239)

```diff
-       has(rr) {
-         return this.idNodeMap.has(rr)
+     }
+     class VU extends qU {
+       isValid(UU) {
+         return this.testExpression.isTrue(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L241-L242` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L327-L330) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L241-L242)

```diff
-       hasNode(rr) {
-         return this.nodeMetaMap.has(rr)
+     }
+     class kU {
+       isTrue(UU) {
+         return !0
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L244-L246` → after: `L332-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L332-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L332-L391) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L244-L246)

```diff
-       add(rr, Lr) {
-         const tr = Lr.id;
-         this.idNodeMap.set(tr, rr), this.nodeMetaMap.set(rr, Lr)
+       static postfixToInfix(UU) {
+         const oU = [];
+         for (const yU of UU)
+           if (void 0 === kU._OperatorPriority[yU]) oU.push(yU);
+           else {
+             const UU = oU[oU.length - 1],
+               qU = oU[oU.length - 2];
+             oU.length -= 2, oU.push(`(${qU}${yU}${UU})`)
+           } return oU[oU.length - 1]
+       }
+       static infixToPostfix(UU) {
+         const oU = kU._InfixToPostfixCache.get(UU);
+         if (oU) return oU.accessTime = Date.now(), oU.result;
+         if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
+         const yU = [];
+         let qU = -1;
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L248-L254` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L393-L395) · [Before (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L248-L254)

```diff
-       replace(rr, Lr) {
-         const tr = this.cKr(rr);
-         if (tr) {
-           const rr = this.nodeMetaMap.get(tr);
-           rr && this.nodeMetaMap.set(Lr, rr)
-         }
-         this.idNodeMap.set(rr, Lr)
+       isTrue(UU) {
+         let oU = void 0 !== UU[this.define];
+         return this.not && (oU = !oU), oU
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L256-L257` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L397-L400) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L256-L257)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+     }
+     class ZU extends kU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) || this.rightOperand.isTrue(UU)
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L260-L262` → after: `L403-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L403-L406) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L260-L262)

```diff
- 
-     function ur() {
-       return new fr
+     class nU extends kU {
+       isTrue(UU) {
+         return this.leftOperand.isTrue(UU) && this.rightOperand.isTrue(UU)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L264-L275` → after: `L408-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L408-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L408-L440) · [Before (L264-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L264-L275)

```diff
- 
-     function Hr(rr) {
-       let {
-         element: Lr,
-         maskInputOptions: tr,
-         tagName: pr,
-         type: sr,
-         value: Kr,
-         maskInputFn: Cr
-       } = rr, br = Kr || "";
-       const kr = sr && Er(sr);
-       return (tr[pr.toLowerCase()] || kr && tr[kr]) && (br = Cr ? Cr(br, Lr) : "*".repeat(br.length)), br
+     class TU extends kU {
+       constructor(UU, oU, yU) {
+         super(), this.define = UU, this.operand = oU, this.testValue = yU
+       }
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
+       }
+       isTrue(UU) {
+         let oU = !1;
+         const yU = parseInt(void 0 != UU[this.define] ? UU[this.define] : this.define),
+           qU = parseInt(void 0 != UU[this.testValue] ? UU[this.testValue] : this.testValue);
+         if (isNaN(yU) || isNaN(qU)) return !1;
+         switch (this.operand) {
+           case ">":
+             oU = yU > qU;
+             break;
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L279` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L454) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L279)

```diff
-       return rr.toLowerCase()
+       UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L283-L285` → after: `L457-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L457-L479) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L283-L285)

```diff
-     function Fr(rr) {
-       const Lr = rr.type;
-       return rr.hasAttribute("data-rr-is-password") ? "password" : Lr ? Er(Lr) : null
+     function rU(UU, oU, yU, qU) {
+       oU.processor?.preProcessShaderCode && (UU = oU.processor.preProcessShaderCode(UU, oU.isFragment)), HU(UU, oU, (UU => {
+         oU.processCodeAfterIncludes && (UU = oU.processCodeAfterIncludes(oU.isFragment ? "fragment" : "vertex", UU, oU.defines));
+         const RU = function(UU, oU, yU) {
+           let qU = function(UU, oU) {
+             if (oU.processor?.noPrecision) return UU;
+             const yU = oU.shouldUseHighPrecisionShader; - 1 === UU.indexOf("precision highp float") ? UU = yU ? "precision highp float;\n" + UU : "precision mediump float;\n" + UU : yU || (UU = UU.replace("precision highp float", "precision mediump float"));
+             return UU
+           }(UU, oU);
+           if (!oU.processor) return qU;
+           if (0 === oU.processor.shaderLanguage && -1 !== qU.indexOf("#version 3") && (qU = qU.replace("#version 300 es", ""), !oU.processor.parseGLES3)) return qU;
+           const RU = oU.defines,
+             DU = AU(oU, yU);
+           oU.processor.preProcessor && (qU = oU.processor.preProcessor(qU, RU, DU, oU.isFragment, oU.processingContext));
+           const VU = {};
+           qU = QU(qU, DU, oU, VU), oU.processor.postProcessor && (qU = oU.processor.postProcessor(qU, RU, oU.isFragment, oU.processingContext, yU ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L288-L293` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L482-L485) · [Before (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L288-L293)

```diff
-     function ir(rr, Lr) {
-       let tr;
-       try {
-         tr = new URL(rr, Lr ?? window.location.href)
-       } catch (sr) {
-         return null
+     function aU(UU, oU, yU) {
+       return yU.processor && yU.processor.finalizeShaders ? yU.processor.finalizeShaders(UU, oU, yU.processingContext) : {
+         vertexCode: UU,
+         fragmentCode: oU
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L325` → after: `L490-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L490-L500) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L325)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? rr.replace(Or, "") : rr.replace(or, "$1")
+       const oU = /defined\((.+)\)/.exec(UU);
+       if (oU && oU.length) return new MU(oU[1].trim(), "!" === UU[0]);
+       const yU = ["==", "!=", ">=", "<=", "<", ">"];
+       let qU = "",
+         RU = 0;
+       for (qU of yU)
+         if (RU = UU.indexOf(qU), RU > -1) break;
+       if (-1 === RU) return new MU(UU);
+       const DU = UU.substring(0, RU).trim(),
+         VU = UU.substring(RU + qU.length).trim();
+       return new TU(DU, qU, VU)
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L329-L331` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L504-L509) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L329-L331)

```diff
-       return function(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const pr = Array.from(Lr.childNodes),
+       const yU = new VU,
+         qU = UU.substring(0, oU);
+       let RU = UU.substring(oU);
+       return RU = RU.substring(0, (RU.indexOf("//") + 1 || RU.length + 1) - 1).trim(), yU.testExpression = "#ifdef" === qU ? new MU(RU) : "#ifndef" === qU ? new MU(RU, !0) : function(UU) {
+         UU = UU.replace(pU, "defined[$1]");
+         const oU = kU.infixToPostfix(UU),
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L333-L374` → after: `L511-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L511-L518) · [Before (L333-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L333-L374)

```diff
-         let Kr = 0;
-         if (pr.length > 1 && rr && "string" === typeof rr) {
-           let Lr = Ar(rr, tr);
-           const Cr = Lr.length / rr.length;
-           for (let br = 1; br < pr.length; br++)
-             if (pr[br].textContent && "string" === typeof pr[br].textContent) {
-               const kr = Ar(pr[br].textContent, tr),
-                 Sr = 100;
-               let Rr = 3;
-               for (; Rr < kr.length && (kr[Rr].match(/[a-zA-Z0-9]/) || -1 !== kr.indexOf(kr.substring(0, Rr), 1)); Rr++);
-               for (; Rr < kr.length; Rr++) {
-                 let Nr = kr.substring(0, Rr),
-                   yr = Lr.split(Nr),
-                   qr = -1;
-                 if (2 === yr.length) qr = yr[0].length;
-                 else if (yr.length > 2 && "" === yr[0] && "" !== pr[br - 1].textContent) qr = Lr.indexOf(Nr, 1);
- ... (26 more removed lines; see GitHub link above)
+         for (const RU of oU)
+           if ("||" !== RU && "&&" !== RU) yU.push(RU);
+           else if (yU.length >= 2) {
+           let UU = yU[yU.length - 1],
+             oU = yU[yU.length - 2];
+           yU.length -= 2;
+           const qU = "&&" == RU ? new nU : new ZU;
+           "string" === typeof UU && (UU = UU.replace(mU, "defined($1)")), "string" === typeof oU && (oU = oU.replace(mU, "defined($1)")), qU.leftOperand = "string" === typeof oU ? OU(oU) : oU, qU.rightOperand = "string" === typeof UU ? OU(UU) : UU, yU.push(qU)
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L376-L403` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L520-L522) · [Before (L376-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L376-L403)

```diff
-         return sr.push(rr), sr
-       }(rr, Lr).join("/* rr_split */")
-     }
-     let Ir = 1;
-     const Xr = new RegExp("[^a-z0-9-_:]");
- 
-     function Mr() {
-       return Ir++
-     }
-     let hr, mr;
-     const Gr = /^[^ \t\n\r\u000c]+/,
-       Qr = /^[, \t\n\r\u000c]+/;
-     const Vr = new WeakMap;
- 
-     function zr(rr, Lr) {
-       return Lr && "" !== Lr.trim() ? rL(rr, Lr) : Lr
- ... (12 more removed lines; see GitHub link above)
+         let qU = yU[yU.length - 1];
+         return "string" === typeof qU && (qU = qU.replace(mU, "defined($1)")), "string" === typeof qU ? OU(qU) : qU
+       }(RU), yU
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L407-L414` → after: `L526-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L526-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L526-L532) · [Before (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L407-L414)

```diff
-       return pr ? "src" === tr || "href" === tr && ("use" !== Lr || "#" !== pr[0]) || "xlink:href" === tr && "#" !== pr[0] || "background" === tr && ["table", "td", "th"].includes(Lr) ? zr(rr, pr) : "srcset" === tr ? function(rr, Lr) {
-         if ("" === Lr.trim()) return Lr;
-         let tr = 0;
- 
-         function pr(rr) {
-           let pr;
-           const sr = rr.exec(Lr.substring(tr));
-           return sr ? (pr = sr[0], tr += pr.length, pr) : ""
+       let DU;
+       for (; YU(UU, yU, RU);) {
+         DU = UU.currentLine;
+         const VU = DU.substring(0, 5).toLowerCase();
+         if ("#else" === VU) {
+           const yU = new qU;
+           return oU.children.push(yU), void YU(UU, yU, RU)
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L416-L427` → after: `L534-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L534-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L534-L553) · [Before (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L416-L427)

```diff
-         const sr = [];
-         for (; pr(Qr), !(tr >= Lr.length);) {
-           let Kr = pr(Gr);
-           if ("," === Kr.slice(-1)) Kr = zr(rr, Kr.substring(0, Kr.length - 1)), sr.push(Kr);
-           else {
-             let pr = "";
-             Kr = zr(rr, Kr);
-             let Cr = !1;
-             for (;;) {
-               const rr = Lr.charAt(tr);
-               if ("" === rr) {
-                 sr.push((Kr + pr).trim());
+         if ("#elif" === VU) {
+           const UU = JU(DU, 5);
+           oU.children.push(UU), yU = UU
+         }
+       }
+     }
+ 
+     function YU(UU, oU, yU) {
+       for (; UU.canRead;) {
+         UU.lineIndex++;
+         const RU = UU.currentLine;
+         if (RU.indexOf("#") >= 0) {
+           const qU = lU.exec(RU);
+           if (qU && qU.length) {
+             switch (qU[0]) {
+               case "#ifdef": {
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L430-L436` → after: `L556-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L556-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L556-L572) · [Before (L430-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L430-L436)

```diff
-               if (Cr) ")" === rr && (Cr = !1);
-               else {
-                 if ("," === rr) {
-                   tr += 1, sr.push((Kr + pr).trim());
-                   break
-                 }
-                 "(" === rr && (Cr = !0)
+               case "#else":
+               case "#elif":
+                 return !0;
+               case "#endif":
+                 return !1;
+               case "#ifndef": {
+                 const qU = new DU;
+                 oU.children.push(qU);
+                 const VU = JU(RU, 7);
+                 qU.children.push(VU), GU(UU, qU, VU, yU);
+                 break
+               }
+               case "#if": {
+                 const qU = new DU,
+                   VU = JU(RU, 3);
+                 oU.children.push(qU), qU.children.push(VU), GU(UU, qU, VU, yU);
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L442-L443` → after: `L578-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L578-L584) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L442-L443)

```diff
-         return sr.join(", ")
-       }(rr, pr) : "style" === tr ? Wr(pr, rL(rr)) : "object" === Lr && "data" === tr ? zr(rr, pr) : pr : pr
+         const VU = new qU;
+         if (VU.line = RU, oU.children.push(VU), "#" === RU[0] && "d" === RU[1]) {
+           const UU = RU.replace(";", "").split(" ");
+           VU.additionalDefineKey = UU[1], 3 === UU.length && (VU.additionalDefineValue = UU[2])
+         }
+       }
+       return !1
```

#### 37. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L446-L447` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L587-L590) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L446-L447)

```diff
-     function tL(rr, Lr, tr) {
-       return ["video", "audio"].includes(rr) && "autoplay" === Er(Lr)
+     function QU(UU, oU, yU, DU) {
+       const VU = new qU,
+         kU = new RU;
+       return kU.lineIndex = -1, kU.lines = UU.split("\n"), YU(kU, VU, DU), VU.process(oU, yU, DU)
```

#### 38. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L450-L455` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L593-L598) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L450-L455)

```diff
-     function pL(rr, Lr, tr) {
-       if (!rr) return !1;
-       if (rr.nodeType !== rr.ELEMENT_NODE) return !!tr && pL(wr.parentNode(rr), Lr, tr);
-       for (let pr = rr.classList.length; pr--;) {
-         const tr = rr.classList[pr];
-         if (Lr.test(tr)) return !0
+     function AU(UU, oU) {
+       const yU = UU.defines,
+         qU = {};
+       for (const RU of yU) {
+         const UU = RU.replace("#define", "").replace(";", "").trim().split(" ");
+         qU[UU[0]] = UU.length > 1 ? UU[1] : ""
```

#### 39. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L457` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L600) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L457)

```diff
-       return !!tr && pL(wr.parentNode(rr), Lr, tr)
+       return 0 === UU.processor?.shaderLanguage && (qU.GL_ES = "true"), qU.__VERSION__ = UU.version, qU[UU.platformName] = "true", (0, PU.g)(qU, oU?.isNDCHalfZRange, oU?.tVU, oU?.useExactSrgbConversions), qU
```

#### 40. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L460` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L603) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L460)

```diff
-     function sL(rr, Lr, tr, pr) {
+     function HU(UU, oU, yU) {
```

#### 41. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L462-L466` → after: `L605-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L605-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L605-L643) · [Before (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L462-L466)

```diff
-       if (xr(rr)) {
-         if (sr = rr, !wr.childNodes(sr).length) return !1
-       } else {
-         if (null === wr.parentElement(rr)) return !1;
-         sr = wr.parentElement(rr)
+       for (eU.length = 0; null !== (qU = CU.exec(UU));) eU.push(qU);
+       let RU = [UU],
+         DU = !1;
+       for (const kU of eU) {
+         let UU = kU[1];
+         if (-1 !== UU.indexOf("__decl__") && (UU = UU.replace(wU, ""), oU.supportsUniformBuffers && (UU = UU.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), UU += "Declaration"), !oU.includesShadersStore[UU]) {
+           const qU = oU.shadersRepository + "ShadersInclude/" + UU + ".fx";
+           return void bU.loadFile(qU, (qU => {
+             oU.includesShadersStore[UU] = qU, HU(RU.join(""), oU, yU)
+           }))
+         } {
+           let yU = oU.includesShadersStore[UU];
+           if (kU[2]) {
+             const UU = kU[3].split(",");
+             for (let oU = 0; oU < UU.length; oU += 2) {
+               const qU = new RegExp(UU[oU], "g"),
+ ... (23 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L468-L479` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L645-L647) · [Before (L468-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L468-L479)

```diff
-       try {
-         if ("string" === typeof Lr) {
-           if (pr) {
-             if (sr.closest(`.${Lr}`)) return !0
-           } else if (sr.classList.contains(Lr)) return !0
-         } else if (pL(sr, Lr, pr)) return !0;
-         if (tr)
-           if (pr) {
-             if (sr.closest(tr)) return !0
-           } else if (sr.matches(tr)) return !0
-       } catch (Kr) {}
-       return !1
+       eU.length = 0;
+       const VU = RU.join("");
+       DU ? HU(VU.toString(), oU, yU) : yU(VU)
```

#### 43. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L481-L693` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L649-L651) · [Before (L481-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L481-L693)

```diff
- 
-     function KL(rr, Lr) {
-       const {
-         doc: tr,
-         mirror: pr,
-         blockClass: sr,
-         blockSelector: Kr,
-         needsMask: Cr,
-         inlineStylesheet: br,
-         maskInputOptions: Sr = {},
-         maskTextFn: Rr,
-         maskInputFn: Nr,
-         dataURLOptions: yr = {},
-         inlineImages: qr,
-         recordCanvas: Br,
-         keepIframeSrcFn: ar,
- ... (197 more removed lines; see GitHub link above)
+     const bU = {
+       loadFile: (UU, oU, yU, qU, RU, DU) => {
+         throw (0, hU.k)("FileTools")
```

#### 44. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L697-L698` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L666-L667) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L697-L698)

```diff
-     function CL(rr) {
-       return void 0 === rr || null === rr ? "" : rr.toLowerCase()
+     function DU(UU, oU) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (oU ? oU + "\n" : "") + UU
```

#### 45. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L701-L714` → after: `L670-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L670-L673) · [Before (L701-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L701-L714)

```diff
-     function bL(rr) {
-       return !0 === rr || "all" === rr ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === rr,
-         headMetaDescKeywords: "all" === rr,
-         headTitleMutations: "all" === rr
-       } : rr || {}
+     function VU(UU, oU, yU, DU, VU, kU, MU) {
+       const ZU = MU || RU.loadFile;
+       if (!ZU) throw (0, qU.k)("FileTools");
+       return ZU(UU, oU, yU, DU, VU, kU)
```

#### 46. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L717-L838` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L676-L680) · [Before (L717-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L717-L838)

```diff
-     function kL(rr, Lr) {
-       const {
-         doc: tr,
-         mirror: pr,
-         blockClass: sr,
-         blockSelector: Kr,
-         maskTextClass: Cr,
-         maskTextSelector: br,
-         skipChild: Sr = !1,
-         inlineStylesheet: Rr = !0,
-         maskInputOptions: Nr = {},
-         maskTextFn: yr,
-         maskInputFn: qr,
-         slimDOMOptions: Br,
-         dataURLOptions: ar = {},
-         inlineImages: er = !1,
- ... (106 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU, qU) {
+       if (UU) return oU ? UU.IS_NDC_HALF_ZRANGE = "" : delete UU.IS_NDC_HALF_ZRANGE, yU ? UU.USE_REVERSE_DEPTHBUFFER = "" : delete UU.USE_REVERSE_DEPTHBUFFER, void(qU ? UU.USE_EXACT_SRGB_CONVERSIONS = "" : delete UU.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let UU = "";
+         return oU && (UU += "#define IS_NDC_HALF_ZRANGE"), yU && (UU && (UU += "\n"), UU += "#define USE_REVERSE_DEPTHBUFFER"), qU && (UU && (UU += "\n"), UU += "#define USE_EXACT_SRGB_CONVERSIONS"), UU
```

#### 47. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L936-L958` → after: `L683-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L683-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L683-L737) · [Before (L936-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L936-L958)

```diff
-     const SL = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       RL = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(rr) {
-             rr.params.match(SL) && (rr.params = rr.params.replace(SL, "$1-$2"))
-           }
-         })
-       },
-       NL = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const rr = [];
-           return {
-             Rule: function(Lr) {
- ... (7 more removed lines; see GitHub link above)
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
+           return qU && UU.set(new Int16Array(qU)), UU
+ ... (39 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L961` → after: `L740-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L740-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L740-L754) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L961)

```diff
-       return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !qU[UU]) return qU[UU] = !0, `${UU} needs to be imported before as it contains a side-effect required by your code.`
+     }
+     const DU = {};
+     let VU = !1,
+       kU = 0;
+ 
+     function MU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const qU = function() {
+         if ((yU || VU) && 0 === kU) {
+           const yU = `${UU}.${oU}`;
+           DU[yU] || (DU[yU] = !0, console.warn(`[Babylon.js] ${yU}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+         }
+       };
+       return qU.__isSideEffectStub = !0, qU
```

#### 49. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L965-L983` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L758) · [Before (L965-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L965-L983)

```diff
-       if (rr.__esModule) return rr;
-       var Lr = rr.default;
-       if ("function" == typeof Lr) {
-         var tr = function rr() {
-           return this instanceof rr ? Reflect.construct(Lr, arguments, this.constructor) : Lr.apply(this, arguments)
-         };
-         tr.prototype = Lr.prototype
-       } else tr = {};
-       return Object.defineProperty(tr, "__esModule", {
-         value: !0
-       }), Object.keys(rr).forEach((function(Lr) {
-         var pr = Object.getOwnPropertyDescriptor(rr, Lr);
-         Object.defineProperty(tr, Lr, pr.get ? pr : {
-           enumerable: !0,
-           get: function() {
-             return rr[Lr]
- ... (3 more removed lines; see GitHub link above)
+       return !!UU && !UU.__isSideEffectStub
```

#### 50. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L990-L1023` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L779) · [Before (L990-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L990-L1023)

```diff
-       if (BL) return aL.exports;
-       BL = 1;
-       var rr = String,
-         Lr = function() {
-           return {
-             isColorSupported: !1,
-             reset: rr,
-             bold: rr,
-             dim: rr,
-             italic: rr,
-             underline: rr,
-             inverse: rr,
-             hidden: rr,
-             strikethrough: rr,
-             black: rr,
-             red: rr,
- ... (18 more removed lines; see GitHub link above)
+       return "undefined" !== typeof window
```

#### 51. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1034-L1076` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L783) · [Before (L1034-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1034-L1076)

```diff
-       if (wL) return vL;
-       wL = 1;
-       let rr = eL(),
-         Lr = ZL;
-       class tr extends Error {
-         constructor(rr, Lr, pr, sr, Kr, Cr) {
-           super(rr), this.name = "CssSyntaxError", this.reason = rr, Kr && (this.file = Kr), sr && (this.source = sr), Cr && (this.plugin = Cr), "undefined" !== typeof Lr && "undefined" !== typeof pr && ("number" === typeof Lr ? (this.line = Lr, this.column = pr) : (this.line = L … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(tr) {
-           if (!this.source) return "";
-           let pr = this.source;
-           null == tr && (tr = rr.isColorSupported), Lr && tr && (pr = Lr(pr));
-           let sr, Kr, Cr = pr.split(/\r?\n/),
- ... (27 more removed lines; see GitHub link above)
+       return "undefined" !== typeof navigator
```

#### 52. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1081` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L787) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1081)

```diff
-       return jL || (jL = 1, ct.isClean = Symbol("isClean"), ct.my = Symbol("my")), ct
+       return "undefined" !== typeof document
```

#### 53. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1084-L1108` → after: `L790-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L790-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L790-L885) · [Before (L1084-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1084-L1108)

```diff
-     function ft() {
-       if (cL) return gL;
-       cL = 1;
-       const rr = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (9 more removed lines; see GitHub link above)
+     function VU(UU) {
+       let oU = "",
+         yU = UU.firstChild;
+       for (; yU;) 3 === yU.nodeType && (oU += yU.textContent), yU = yU.nextSibling;
+       return oU
+     }
+     yU.d(oU, {
+       b: () => VU,
+       c: () => DU,
+       e: () => RU,
+       h: () => qU
+     })
+   },
+   43443: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU,
+ ... (80 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1110-L1111` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L887-L888) · [Before (L1110-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1110-L1111)

```diff
-             let sr = (rr.raws.between || "") + (Lr ? ";" : "");
-             this.builder(tr + pr + sr, rr)
+             const yU = FU.CorsBehavior(UU);
+             yU && (oU.crossOrigin = yU)
```

#### 55. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1113-L1114` → after: `L890-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L890-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L890-L899) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1113-L1114)

```diff
-         }
-         beforeAfter(rr, Lr) {
+       },
+       lU = {
+         getRequiredSize: null
+       },
+       sU = function(UU, oU, yU, RU) {
+         let DU, kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+           nU = arguments.length > 5 ? arguments[5] : void 0,
+           TU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ZU.c.LastCreatedEngine;
+         if ("undefined" === typeof HTMLImageElement && !TU?._features.forceBitmapOverHTMLImageElement) return yU("LoadImage is only supported in web or BabylonNative environments."), null;
+         if (TU?._features.forceBitmapOverHTMLImageElement && "string" !== typeof UU && "undefined" !== typeof Blob) {
```

#### 56. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1116-L1123` → after: `L901-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L901-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L901-L906) · [Before (L1116-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1116-L1123)

```diff
-           tr = "decl" === rr.type ? this.raw(rr, null, "beforeDecl") : "comment" === rr.type ? this.raw(rr, null, "beforeComment") : "before" === Lr ? this.raw(rr, null, "beforeRule") : this.raw(rr, null, "beforeClose");
-           let pr = rr.parent,
-             sr = 0;
-           for (; pr && "root" !== pr.type;) sr += 1, pr = pr.parent;
-           if (tr.includes("\n")) {
-             let Lr = this.raw(rr, null, "indent");
-             if (Lr.length)
-               for (let rr = 0; rr < sr; rr++) tr += Lr
+           if (UU instanceof Blob) qU = UU;
+           else {
+             const oU = UU instanceof ArrayBuffer ? UU : (0, pU.i)(UU);
+             qU = new Blob([oU], {
+               type: kU
+             })
```

#### 57. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1125-L1129` → after: `L908-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L908-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L908-L914) · [Before (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1125-L1129)

```diff
-           return tr
-         }
-         block(rr, Lr) {
-           let tr, pr = this.raw(rr, "between", "beforeOpen");
-           this.builder(Lr + pr + "{", rr, "start"), rr.nodes && rr.nodes.length ? (this.body(rr), tr = this.raw(rr, "after")) : tr = this.raw(rr, "after", "emptyBody"), tr && this.builder(tr), this.builder("}", rr, "end")
+           return TU.createImageBitmap(qU, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...nU
+           }).then(oU).catch((oU => {
+             yU && yU("Error while trying to load image: " + UU, oU)
+           })), null
```

#### 58. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1131-L1138` → after: `L916-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L916-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L916-L928) · [Before (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1131-L1138)

```diff
-         body(rr) {
-           let Lr = rr.nodes.length - 1;
-           for (; Lr > 0 && "comment" === rr.nodes[Lr].type;) Lr -= 1;
-           let tr = this.raw(rr, "semicolon");
-           for (let pr = 0; pr < rr.nodes.length; pr++) {
-             let sr = rr.nodes[pr],
-               Kr = this.raw(sr, "before");
-             Kr && this.builder(Kr), this.stringify(sr, Lr !== pr || tr)
+         let hU = !1;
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

#### 59. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1141-L1160` → after: `L951-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L951-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L951-L961) · [Before (L1141-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1141-L1160)

```diff
-         comment(rr) {
-           let Lr = this.raw(rr, "left", "commentLeft"),
-             tr = this.raw(rr, "right", "commentRight");
-           this.builder("/*" + Lr + rr.text + tr + "*/", rr)
-         }
-         decl(rr, Lr) {
-           let tr = this.raw(rr, "between", "colon"),
-             pr = rr.prop + tr + this.rawValue(rr, "value");
-           rr.important && (pr += rr.raws.important || " !important"), Lr && (pr += ";"), this.builder(pr, rr)
-         }
-         document(rr) {
-           this.body(rr)
-         }
-         raw(Lr, tr, pr) {
-           let sr;
-           if (pr || (pr = tr), tr && (sr = Lr.raws[tr], "undefined" !== typeof sr)) return sr;
- ... (4 more removed lines; see GitHub link above)
+         eU(DU, mU);
+         const CU = [],
+           wU = () => {
+             for (const UU of CU) UU.target.removeEventListener(UU.name, UU.handler);
+             CU.length = 0
+           };
+         CU.push({
+           target: mU,
+           name: "load",
+           handler: () => {
+             wU(), oU(mU), hU && mU.src && URL.revokeObjectURL(mU.src)
```

#### 60. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1162-L1169` → after: `L963-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L963-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L963-L991) · [Before (L1162-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1162-L1169)

```diff
-           if (!Kr) return rr[pr];
-           let Cr = Lr.root();
-           if (Cr.rawCache || (Cr.rawCache = {}), "undefined" !== typeof Cr.rawCache[pr]) return Cr.rawCache[pr];
-           if ("before" === pr || "after" === pr) return this.beforeAfter(Lr, pr);
-           {
-             let rr = "raw" + ((br = pr)[0].toUpperCase() + br.slice(1));
-             this[rr] ? sr = this[rr](Cr, Lr) : Cr.walk((rr => {
-               if (sr = rr.raws[tr], "undefined" !== typeof sr) return !1
+         }), CU.push({
+           target: mU,
+           name: "error",
+           handler: UU => {
+             wU(), PU(UU), hU && mU.src && URL.revokeObjectURL(mU.src)
+           }
+         }), CU.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: UU => {
+             if (UU.blockedURI !== mU.src || "CT" === UU.disposition) return;
+             wU();
+             const oU = new Error(`CSP violation of policy ${UU.effectiveDirective} ${UU.blockedURI}. Current policy is ${UU.originalPolicy}`);
+             ZU.c.UseFallbackTexture = !1, PU(oU), hU && mU.src && URL.revokeObjectURL(mU.src), mU.src = ""
+           }
+         }), (() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1172-L1197` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1016) · [Before (L1172-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1172-L1197)

```diff
-           var br;
-           return "undefined" === typeof sr && (sr = rr[pr]), Cr.rawCache[pr] = sr, sr
-         }
-         rawBeforeClose(rr) {
-           let Lr;
-           return rr.walk((rr => {
-             if (rr.nodes && rr.nodes.length > 0 && "undefined" !== typeof rr.raws.after) return Lr = rr.raws.after, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
-           })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
-         }
-         rawBeforeComment(rr, Lr) {
-           let tr;
-           return rr.walkComments((rr => {
-             if ("undefined" !== typeof rr.raws.before) return tr = rr.raws.before, tr.includes("\n") && (tr = tr.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof tr ? tr = this.raw(Lr, null, "beforeDecl") : tr && (tr = tr.replace(/\S/g, "")), tr
-         }
-         rawBeforeDecl(rr, Lr) {
- ... (10 more removed lines; see GitHub link above)
+           rU()
```

#### 62. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1199-L1209` → after: `L1018-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1018-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1018-L1041) · [Before (L1199-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1199-L1209)

```diff
-         rawBeforeRule(rr) {
-           let Lr;
-           return rr.walk((tr => {
-             if (tr.nodes && (tr.parent !== rr || rr.first !== tr) && "undefined" !== typeof tr.raws.before) return Lr = tr.raws.before, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
-           })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
-         }
-         rawColon(rr) {
-           let Lr;
-           return rr.walkDecls((rr => {
-             if ("undefined" !== typeof rr.raws.between) return Lr = rr.raws.between.replace(/[^\s:]/g, ""), !1
-           })), Lr
+         return mU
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
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1211-L1214` → after: `L1043-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1043-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1043-L1059) · [Before (L1211-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1211-L1214)

```diff
-         rawEmptyBody(rr) {
-           let Lr;
-           return rr.walk((rr => {
-             if (rr.nodes && 0 === rr.nodes.length && (Lr = rr.raws.after, "undefined" !== typeof Lr)) return !1
+         const {
+           match: TU,
+           type: pU
+         } = QU(nU);
+         if (TU) {
+           const UU = {
+             onCompleteObservable: new DU.e,
+             abort: () => () => {}
+           };
+           try {
+             const UU = RU ? AU(nU) : HU(nU);
+             oU(UU, void 0, pU)
+           } catch (kU) {
+             MU ? MU(void 0, kU) : hU.d.Error(kU.message || "Failed to parse the Data URL")
+           }
+           return PU.b.SetImmediate((() => {
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1217-L1226` → after: `L1062-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1062-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1062-L1168) · [Before (L1217-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1217-L1226)

```diff
-         rawIndent(rr) {
-           if (rr.raws.indent) return rr.raws.indent;
-           let Lr;
-           return rr.walk((tr => {
-             let pr = tr.parent;
-             if (pr && pr !== rr && pr.parent && pr.parent === rr && "undefined" !== typeof tr.raws.before) {
-               let rr = tr.raws.before.split("\n");
-               return Lr = rr[rr.length - 1], Lr = Lr.replace(/\S/g, ""), !1
-             }
-           })), Lr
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
+ ... (91 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1228-L1232` → after: `L1170-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1170-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1170-L1181) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1228-L1232)

```diff
-         rawSemicolon(rr) {
-           let Lr;
-           return rr.walk((rr => {
-             if (rr.nodes && rr.nodes.length && "decl" === rr.last.type && (Lr = rr.raws.semicolon, "undefined" !== typeof Lr)) return !1
-           })), Lr
+       },
+       GU = () => "undefined" !== typeof location && "file:" === location.protocol,
+       YU = UU => mU.test(UU),
+       QU = UU => {
+         const oU = mU.exec(UU);
+         if (null === oU || 0 === oU.length) return {
+           match: !1,
+           type: ""
+         };
+         return {
+           match: !0,
+           type: oU[0].replace("data:", "").replace(";base64,", "")
```

#### 66. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1234-L1237` → after: `L1183-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1183-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1183-L1210) · [Before (L1234-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1234-L1237)

```diff
-         rawValue(rr, Lr) {
-           let tr = rr[Lr],
-             pr = rr.raws[Lr];
-           return pr && pr.value === tr ? pr.raw : tr
+       };
+ 
+     function AU(UU) {
+       return (0, MU.d)(UU.split(",")[1])
+     }
+     const HU = UU => (0, MU.e)(UU.split(",")[1]);
+     let bU;
+     const xU = (UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU) => {
+       bU = {
+         DecodeBase64UrlToBinary: UU,
+         DecodeBase64UrlToString: oU,
+         DefaultRetryStrategy: yU.DefaultRetryStrategy,
+         BaseUrl: yU.BaseUrl,
+         CorsBehavior: yU.CorsBehavior,
+         PreprocessUrl: yU.PreprocessUrl,
+         IsBase64DataUrl: qU,
+ ... (12 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1239-L1240` → after: `L1212-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1212-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1212-L1217) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1239-L1240)

```diff
-         root(rr) {
-           this.body(rr), rr.raws.after && this.builder(rr.raws.after)
+       }), Object.defineProperty(bU, "BaseUrl", {
+         get: function() {
+           return yU.BaseUrl
+         },
+         set: function(UU) {
+           yU.BaseUrl = UU
```

#### 68. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1242-L1243` → after: `L1219-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1219-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1219-L1224) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1242-L1243)

```diff
-         rule(rr) {
-           this.block(rr, this.rawValue(rr, "selector")), rr.raws.ownSemicolon && this.builder(rr.raws.ownSemicolon, rr, "end")
+       }), Object.defineProperty(bU, "PreprocessUrl", {
+         get: function() {
+           return yU.PreprocessUrl
+         },
+         set: function(UU) {
+           yU.PreprocessUrl = UU
```

#### 69. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1245-L1247` → after: `L1226-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1226-L1231) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1245-L1247)

```diff
-         stringify(rr, Lr) {
-           if (!this[rr.type]) throw new Error("Unknown AST node type " + rr.type + ". Maybe you need to change PostCSS stringifier.");
-           this[rr.type](rr, Lr)
+       }), Object.defineProperty(bU, "CorsBehavior", {
+         get: function() {
+           return yU.CorsBehavior
+         },
+         set: function(UU) {
+           yU.CorsBehavior = UU
```

#### 70. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1249-L1250` → after: `L1233-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1233-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1233-L1238) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1249-L1250)

```diff
-       }
-       return gL = Lr, Lr.default = Lr, gL
+       })
+     };
+     let NU = !1;
+ 
+     function zU() {
+       NU || (NU = !0, xU(AU, HU, FU, YU, GU, aU, sU, rU, OU, eU), nU.b.loadFile = aU, nU.b.loadImage = sU, TU.l.loadFile = aU)
```

#### 71. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1255-L1256` → after: `L1251-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1251-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1251-L1285) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1255-L1256)

```diff
-       fL = 1;
-       let rr = ft();
+       const UU = new ArrayBuffer(4),
+         oU = new Float32Array(UU),
+         yU = new Uint32Array(UU),
+         RU = new Uint32Array(512),
+         DU = new Uint32Array(512);
+       for (let qU = 0; qU < 256; ++qU) {
+         const UU = qU - 127;
+         UU < -24 ? (RU[qU] = 0, RU[256 | qU] = 32768, DU[qU] = 24, DU[256 | qU] = 24) : UU < -14 ? (RU[qU] = 1024 >> -UU - 14, RU[256 | qU] = 1024 >> -UU - 14 | 32768, DU[qU] = -UU - 1, DU[256 | qU] = -UU - 1) : UU <= 15 ? (RU[qU] = UU + 15 << 10, RU[256 | qU] = UU + 15 << 10 | 3 … [truncated]
+       }
+       const VU = new Uint32Array(2048),
+         kU = new Uint32Array(64),
+         MU = new Uint32Array(64);
+       for (let qU = 1; qU < 1024; ++qU) {
+         let UU = qU << 13,
+           oU = 0;
+         for (; 0 === (8388608 & UU);) UU <<= 1, oU -= 8388608;
+ ... (19 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1258-L1261` → after: `L1287-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1287-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1287-L1292) · [Before (L1258-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1258-L1261)

```diff
-       function Lr(Lr, tr) {
-         new rr(tr).stringify(Lr)
-       }
-       return lL = Lr, Lr.default = Lr, lL
+     function VU(UU) {
+       const oU = RU();
+       oU.floatView[0] = UU;
+       const yU = oU.uint32View[0],
+         qU = yU >> 23 & 511;
+       return oU.baseTable[qU] + ((8388607 & yU) >> oU.shiftTable[qU])
```

#### 73. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1264-L1270` → after: `L1295-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1295-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1295-L1339) · [Before (L1264-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1264-L1270)

```diff
-     function Ht() {
-       if (HL) return uL;
-       HL = 1;
-       let {
-         isClean: rr,
-         my: Lr
-       } = lt(), tr = xL(), pr = ft(), sr = ut();
+     function kU(UU) {
+       const oU = RU();
+       return oU.uint32View[0] = oU.mantissaTable[oU.offsetTable[UU >> 10] + (1023 & UU)] + oU.exponentTable[UU >> 10], oU.floatView[0]
+     }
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
+ ... (29 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1272-L9962` → after: `L1341-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1341-L1345) · [Before (L1272-L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L1272-L9962)

```diff
-       function Kr(rr, Lr) {
-         let tr = new rr.constructor;
-         for (let pr in rr) {
-           if (!Object.prototype.hasOwnProperty.call(rr, pr)) continue;
-           if ("proxyCache" === pr) continue;
-           let sr = rr[pr],
-             Cr = typeof sr;
-           "parent" === pr && "object" === Cr ? Lr && (tr[pr] = Lr) : "source" === pr ? tr[pr] = sr : Array.isArray(sr) ? tr[pr] = sr.map((rr => Kr(rr, tr))) : ("object" === Cr && null !== sr && (sr = Kr(sr)), tr[pr] = sr)
-         }
-         return tr
-       }
-       class Cr {
-         constructor() {
-           let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[rr] = !1, this[Lr] = !0;
-           for (let rr in tr)
- ... (8675 more removed lines; see GitHub link above)
+     function DU(UU, oU, yU) {
+       try {
+         if (UU()) return oU(), !0
+       } catch (qU) {
+         return yU?.(qU), !0
```

#### 75. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9966-L9977` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1365-L1366) · [Before (L9966-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L9966-L9977)

```diff
-       constructor(rr) {
-         Kr(this, "mediaMap", new Map), Kr(this, "warn"), Kr(this, "service"), Kr(this, "speedService"), Kr(this, "emitter"), Kr(this, "getCurrentTime"), Kr(this, "metadataCallbackMap", new Map), this.warn = rr.warn, this.service = rr.service, this.speedService = rr.speedService,  … [truncated]
-           this.syncAllMediaElements()
-         }))
-       }
-       syncAllMediaElements() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((Lr, tr) => {
-           this.syncTargetWithState(tr), rr.pause && tr.pause()
-         }))
+       constructor() {
+         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
```

#### 76. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9979-L9980` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1368-L1369) · [Before (L9979-L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L9979-L9980)

```diff
-       start() {
-         this.syncAllMediaElements()
+       static get IsCustomRequestAvailable() {
+         return Object.keys(qU.CustomRequestHeaders).length > 0 || qU.CustomRequestModifiers.length > 0
```

#### 77. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9982-L9985` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1371-L1372) · [Before (L9982-L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L9982-L9985)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       static _CleanUrl(UU) {
+         return UU = (UU = UU.replace("file:http:", "http:")).replace("file:https:", "https:")
```

#### 78. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9987-L9999` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1374-L1375) · [Before (L9987-L9999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L9987-L9999)

```diff
-       seekTo(rr) {
-         let {
-           time: Lr,
-           target: tr,
-           mediaState: pr
-         } = rr;
-         if (pr.isPlaying) {
-           const rr = (Lr - pr.lastInteractionTimeOffset) / 1e3 * pr.playbackRate,
-             sr = "duration" in tr && tr.duration;
-           if (Number.isNaN(sr)) return void this.waitForMetadata(tr);
-           let Kr = pr.currentTimeAtLastInteraction + rr;
-           tr.loop && !1 !== sr && (Kr %= sr), tr.currentTime = Kr
-         } else tr.pause(), tr.currentTime = pr.currentTimeAtLastInteraction
+       static _ShouldSkipRequestModifications(UU) {
+         return qU.SkipRequestModificationForBabylonCDN && (UU.includes("preview.babylonjs.com") || UU.includes("cdn.babylonjs.com"))
```

#### 79. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10001-L10011` → after: `L1377-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1377-L1379) · [Before (L10001-L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10001-L10011)

```diff
-       waitForMetadata(rr) {
-         if (this.metadataCallbackMap.has(rr)) return;
-         if (!("addEventListener" in rr)) return;
-         const Lr = () => {
-           this.metadataCallbackMap.delete(rr);
-           const Lr = this.mediaMap.get(rr);
-           Lr && this.seekTo({
-             time: this.getCurrentTime(),
-             target: rr,
-             mediaState: Lr
-           })
+       static _CollectCustomizations(UU) {
+         const oU = {
+           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
```

#### 80. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10013-L10143` → after: `L1381-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1381-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1381-L1387) · [Before (L10013-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10013-L10143)

```diff
-         this.metadataCallbackMap.set(rr, Lr), rr.addEventListener("loadedmetadata", Lr, {
-           once: !0
-         })
-       }
-       getMediaStateFromMutation(rr) {
-         let {
-           target: Lr,
-           timeOffset: tr,
-           mutation: pr
-         } = rr;
-         const sr = this.mediaMap.get(Lr),
-           {
-             type: Kr,
-             playbackRate: Cr,
-             currentTime: br,
-             muted: kr,
- ... (115 more removed lines; see GitHub link above)
+         if (qU._ShouldSkipRequestModifications(UU)) return {
+           url: UU,
+           headers: oU
+         };
+         for (const RU in qU.CustomRequestHeaders) {
+           const UU = qU.CustomRequestHeaders[RU];
+           UU && (oU[RU] = UU)
```

#### 81. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10245-L10380` → after: `L1390-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1390-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1390-L1391) · [Before (L10245-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10245-L10380)

```diff
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
-           mouseTail: Sk,
-           useVirtualDom: !0,
- ... (120 more removed lines; see GitHub link above)
+           setRequestHeader: (UU, yU) => {
+             oU[UU] = yU
```

#### 82. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10382-L10405` → after: `L1393-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1393-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1393-L1397) · [Before (L10382-L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10382-L10405)

```diff
-         })), this.speedService.start(), this.speedService.subscribe((rr => {
-           this.emitter.emit(PC.StateChange, {
-             speed: rr
-           })
-         })), this.mediaManager = new sk({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
-           getCurrentTime: this.getCurrentTime.bind(this)
-         });
-         const Cr = this.service.state.context.events.find((rr => rr.type === iC.Meta)),
-           br = this.service.state.context.events.find((rr => rr.type === iC.FullSnapshot));
-         if (Cr) {
-           const {
-             width: rr,
- ... (8 more removed lines; see GitHub link above)
+         };
+         for (const RU of qU.CustomRequestModifiers) {
+           if (qU._ShouldSkipRequestModifications(UU)) break;
+           const oU = RU(yU, UU);
+           "string" === typeof oU && (UU = oU)
```

#### 83. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10435-L10437` → after: `L1400-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1400-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1400-L1401) · [Before (L10435-L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10435-L10437)

```diff
-           startTime: rr.timestamp,
-           endTime: Lr.timestamp,
-           totalTime: Lr.timestamp - rr.timestamp
+           url: UU,
+           headers: oU
```

#### 84. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10440-L10616` → after: `L1404-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1404-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1404-L1415) · [Before (L10440-L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10440-L10616)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
-       }
-       getTimeOffset() {
-         const {
-           baselineTime: rr,
-           events: Lr
-         } = this.service.state.context;
-         return rr - Lr[0].timestamp
-       }
-       getMirror() {
-         return this.mirror
-       }
-       play() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var Lr, tr;
- ... (161 more removed lines; see GitHub link above)
+       static async FetchAsync(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const yU = oU.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: RU,
+             headers: DU
+           } = qU._CollectCustomizations(qU._CleanUrl(UU), oU.headers ?? {});
+           return await fetch(RU, {
+             method: yU,
+             headers: DU,
+             body: oU.body ?? void 0
```

#### 85. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10620-L10849` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1442-L1443) · [Before (L10620-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10620-L10849)

```diff
-       waitForStylesheetLoad() {
-         var rr;
-         const Lr = null == (rr = this.iframe.contentDocument) ? void 0 : rr.head;
-         if (Lr) {
-           const rr = new Set;
-           let tr, pr = this.service.state;
-           const sr = () => {
-             pr = this.service.state
-           };
-           this.emitter.on(PC.Start, sr), this.emitter.on(PC.Pause, sr);
-           const Kr = () => {
-             this.emitter.off(PC.Start, sr), this.emitter.off(PC.Pause, sr)
-           };
-           Lr.querySelectorAll('link[rel="stylesheet"]').forEach((Lr => {
-             Lr.sheet || (rr.add(Lr), Lr.addEventListener("load", (() => {
-               rr.delete(Lr), 0 === rr.size && -1 !== tr && (pr.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(PC.LoadStylesheetEnd), tr && clearTimeout(tr), Kr())
- ... (214 more removed lines; see GitHub link above)
+       get requestURL() {
+         return this._requestURL
```

#### 86. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L10851-L11019` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1445-L1446) · [Before (L10851-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L10851-L11019)

```diff
-       applyMutation(rr, Lr) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && Lr && (this.usingVirtualDom = !0, oK(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const kr in this.legacy_missingNodeRetryMap) try {
-             const rr = this.legacy_missingNodeRetryMap[kr],
-               Lr = PK(rr.node, this.virtualDom, this.mirror);
-             Lr && (rr.node = Lr)
-           } catch (br) {
-             this.warn(br)
-           }
-         const tr = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         rr.removes = rr.removes.filter((Lr => !!tr.cKr(Lr.id) || (this.warnNodeNotFound(rr, Lr.id), !1))), rr.removes.forEach((Lr => {
-           var pr;
-           const sr = tr.cKr(Lr.id);
-           if (!sr) return;
-           let Kr = tr.cKr(Lr.parentId);
-           if (!Kr) return this.warnNodeNotFound(rr, Lr.parentId);
- ... (153 more removed lines; see GitHub link above)
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 87. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11021-L11042` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1448-L1449) · [Before (L11021-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11021-L11042)

```diff
-       applyScroll(rr, Lr) {
-         var tr, pr;
-         const sr = this.mirror.cKr(rr.id);
-         if (!sr) return this.debugNodeNotFound(rr, rr.id);
-         const Kr = this.mirror.getMeta(sr);
-         if (sr === this.iframe.contentDocument) null == (tr = this.iframe.contentWindow) || tr.scrollTo({
-           top: rr.y,
-           left: rr.x,
-           behavior: Lr ? "auto" : "smooth"
-         });
-         else if ((null == Kr ? void 0 : Kr.type) === oC.Document) null == (pr = sr.defaultView) || pr.scrollTo({
-           top: rr.y,
-           left: rr.x,
-           behavior: Lr ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       set onprogress(UU) {
+         this._xhr.onprogress = UU
```

#### 88. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11044-L11049` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1451-L1452) · [Before (L11044-L11049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11044-L11049)

```diff
-       applyInput(rr) {
-         const Lr = this.mirror.cKr(rr.id);
-         if (!Lr) return this.debugNodeNotFound(rr, rr.id);
-         try {
-           Lr.checked = rr.isChecked, Lr.value = rr.text
-         } catch (tr) {}
+       get readyState() {
+         return this._xhr.readyState
```

#### 89. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11051-L11077` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1454-L1455) · [Before (L11051-L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11051-L11077)

```diff
-       applySelection(rr) {
-         try {
-           const Lr = new Set,
-             tr = rr.Ye.map((rr => {
-               let {
-                 start: tr,
-                 startOffset: pr,
-                 end: sr,
-                 endOffset: Kr
-               } = rr;
-               const Cr = this.mirror.cKr(tr),
-                 br = this.mirror.cKr(sr);
-               if (!Cr || !br) return;
-               const kr = new Range;
-               kr.setStart(Cr, pr), kr.setEnd(br, Kr);
-               const Sr = Cr.ownerDocument,
- ... (11 more removed lines; see GitHub link above)
+       get status() {
+         return this._xhr.status
```

#### 90. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11079-L11082` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1457-L1458) · [Before (L11079-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11079-L11082)

```diff
-       applyStyleSheetMutation(rr) {
-         var Lr;
-         let tr = null;
-         rr.styleId ? tr = this.styleMirror.getStyle(rr.styleId) : rr.id && (tr = (null == (Lr = this.mirror.cKr(rr.id)) ? void 0 : Lr.sheet) || null), tr && (rr.source === nC.StyleSheetRule ? this.applyStyleSheetRule(rr, tr) : rr.source === nC.StyleDeclaration && this.applyStyleD … [truncated]
+       get statusText() {
+         return this._xhr.statusText
```

#### 91. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11084-L11121` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1460-L1461) · [Before (L11084-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11084-L11121)

```diff
-       applyStyleSheetRule(rr, Lr) {
-         var tr, pr, sr, Kr;
-         if (null == (tr = rr.adds) || tr.forEach((rr => {
-             let {
-               rule: tr,
-               index: pr
-             } = rr;
-             try {
-               if (Array.isArray(pr)) {
-                 const {
-                   positions: rr,
-                   index: sr
-                 } = lC(pr), Kr = cC(Lr.cssRules, rr);
-                 null == Kr || Kr.insertRule(tr, sr)
-               } else {
-                 const rr = void 0 === pr ? void 0 : Math.min(pr, Lr.cssRules.length);
- ... (22 more removed lines; see GitHub link above)
+       get response() {
+         return this._xhr.response
```

#### 92. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11123-L11131` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1463-L1464) · [Before (L11123-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11123-L11131)

```diff
-       applyStyleDeclaration(rr, Lr) {
-         if (rr.set) {
-           const tr = cC(Lr.rules, rr.index);
-           (null == tr ? void 0 : tr.style) && tr.style.setProperty(rr.set.property, rr.set.value, rr.set.priority)
-         }
-         if (rr.remove) {
-           const tr = cC(Lr.rules, rr.index);
-           (null == tr ? void 0 : tr.style) && tr.style.removeProperty(rr.remove.property)
-         }
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 93. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11133-L11153` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1466-L1467) · [Before (L11133-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11133-L11153)

```diff
-       applyAdoptedStyleSheet(rr) {
-         var Lr;
-         const tr = this.mirror.cKr(rr.id);
-         if (!tr) return;
-         null == (Lr = rr.styles) || Lr.forEach((rr => {
-           var Lr;
-           let pr = null,
-             sr = null;
-           if (gC(tr) ? sr = (null == (Lr = tr.ownerDocument) ? void 0 : Lr.defaultView) || null : "#document" === tr.nodeName && (sr = tr.defaultView), sr) try {
-             pr = new sr.CSSStyleSheet, this.styleMirror.add(pr, rr.styleId), this.applyStyleSheetRule({
-               source: nC.StyleSheetRule,
-               adds: rr.rules
-             }, pr)
-           } catch (Kr) {}
-         }));
-         let pr = 0;
- ... (5 more removed lines; see GitHub link above)
+       get responseText() {
+         return this._xhr.responseText
```

#### 94. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11155-L11173` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1469-L1470) · [Before (L11155-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11155-L11173)

```diff
-       legacy_resolveMissingNode(rr, Lr, tr, pr) {
-         const {
-           previousId: sr,
-           nextId: Kr
-         } = pr, Cr = sr && rr[sr], br = Kr && rr[Kr];
-         if (Cr) {
-           const {
-             node: pr,
-             mutation: sr
-           } = Cr;
-           Lr.insertBefore(pr, tr), delete rr[sr.node.id], delete this.legacy_missingNodeRetryMap[sr.node.id], (sr.previousId || sr.nextId) && this.legacy_resolveMissingNode(rr, Lr, pr, sr)
-         }
-         if (br) {
-           const {
-             node: pr,
-             mutation: sr
- ... (3 more removed lines; see GitHub link above)
+       get responseType() {
+         return this._xhr.responseType
```

#### 95. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11175-L11184` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1472-L1473) · [Before (L11175-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11175-L11184)

```diff
-       moveAndHover(rr, Lr, tr, pr, sr) {
-         const Kr = this.mirror.cKr(tr);
-         if (!Kr) return this.debugNodeNotFound(sr, tr);
-         const Cr = jC(Kr, this.iframe),
-           br = rr * Cr.absoluteScale + Cr.x,
-           kr = Lr * Cr.absoluteScale + Cr.y;
-         this.mouse.style.left = `${br}px`, this.mouse.style.top = `${kr}px`, pr || this.drawMouseTail({
-           x: br,
-           y: kr
-         }), this.hoverElements(Kr)
+       set responseType(UU) {
+         this._xhr.responseType = UU
```

#### 96. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11186-L11200` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1475-L1476) · [Before (L11186-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11186-L11200)

```diff
-       drawMouseTail(rr) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: Lr,
-           lineWidth: tr,
-           strokeStyle: pr,
-           duration: sr
-         } = !0 === this.config.mouseTail ? Sk : Object.assign({}, Sk, this.config.mouseTail), Kr = () => {
-           if (!this.mouseTail) return;
-           const rr = this.mouseTail.getContext("2d");
-           rr && this.tailPositions.length && (rr.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), rr.beginPath(), rr.lineWidth = tr, rr.lineCap = Lr, rr.strokeStyle = pr, rr.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Lr => r … [truncated]
-         };
-         this.tailPositions.push(rr), Kr(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((Lr => Lr !== rr)), Kr()
-         }), sr / this.speedService.state.context.timer.speed)
+       get timeout() {
+         return this._xhr.timeout
```

#### 97. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11202-L11208` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1478-L1479) · [Before (L11202-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11202-L11208)

```diff
-       hoverElements(rr) {
-         var Lr;
-         null == (Lr = this.lastHoveredRootNode || this.iframe.contentDocument) || Lr.querySelectorAll(".\\:hover").forEach((rr => {
-           rr.classList.remove(":hover")
-         })), this.lastHoveredRootNode = rr.getRootNode();
-         let tr = rr;
-         for (; tr;) tr.classList && tr.classList.add(":hover"), tr = tr.parentElement
+       set timeout(UU) {
+         this._xhr.timeout = UU
```

#### 98. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11210-L11211` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1481-L1482) · [Before (L11210-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11210-L11211)

```diff
-       isUserInteraction(rr) {
-         return rr.type === iC.IncrementalSnapshot && (rr.data.source > nC.Mutation && rr.data.source <= nC.Input)
+       addEventListener(UU, oU, yU) {
+         this._xhr.addEventListener(UU, oU, yU)
```

#### 99. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11213-L11218` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1484-L1485) · [Before (L11213-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11213-L11218)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(PC.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       removeEventListener(UU, oU, yU) {
+         this._xhr.removeEventListener(UU, oU, yU)
```

#### 100. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11220-L11221` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1487-L1488) · [Before (L11220-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11220-L11221)

```diff
-       warnNodeNotFound(rr, Lr) {
-         this.warn(`Node with id '${Lr}' not found. `, rr)
+       abort() {
+         this._xhr.abort()
```

#### 101. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11223-L11224` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1490-L1491) · [Before (L11223-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11223-L11224)

```diff
-       warnCanvasMutationFailed(rr, Lr) {
-         this.warn("Has error on canvas update", Lr, "canvas mutation:", rr)
+       send(UU) {
+         this._xhr.send(UU)
```

#### 102. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11226-L11227` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1493-L1499) · [Before (L11226-L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11226-L11227)

```diff
-       debugNodeNotFound(rr, Lr) {
-         this.debug(`Node with id '${Lr}' not found. `, rr)
+       open(UU, oU, yU) {
+         const {
+           url: RU,
+           headers: DU
+         } = qU._CollectCustomizations(oU, yU);
+         this._requestURL = qU._CleanUrl(RU), this._xhr.open(UU, this._requestURL, !0);
+         for (const qU in DU) this._xhr.setRequestHeader(qU, DU[qU])
```

#### 103. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11229-L11233` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1501-L1502) · [Before (L11229-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11229-L11233)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-           this.config.logger.warn(kk, ...Lr)
-         }
+       setRequestHeader(UU, oU) {
+         this._xhr.setRequestHeader(UU, oU)
```

#### 104. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11235-L11239` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1504-L1505) · [Before (L11235-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11235-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-           this.config.logger.log(kk, ...Lr)
-         }
+       getResponseHeader(UU) {
+         return this._xhr.getResponseHeader(UU)
```

#### 105. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11242-L11248` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/315.js#L1508) · [Before (L11242-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/315.js#L11242-L11248)

```diff
-     const {
-       addCustomEvent: yk
-     } = ib, {
-       freezePage: qk
-     } = ib, {
-       takeFullSnapshot: Bk
-     } = ib
+     qU.CustomRequestHeaders = {}, qU.CustomRequestModifiers = new Array, qU.SkipRequestModificationForBabylonCDN = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L5-L24` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/316.js#L4-L6) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/316.js#L5-L24)

```diff
-   43279: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       FirebaseError: () => pr.c,
-       SDK_VERSION: () => pr.e,
-       _DEFAULT_ENTRY_NAME: () => pr.h,
-       EKr: () => pr.j,
-       _addOrOverwriteComponent: () => pr.l,
-       _apps: () => pr.p,
-       _clearComponents: () => pr.s,
-       _components: () => pr.w,
-       _getProvider: () => pr.z,
-       _registerComponent: () => pr.D,
-       _removeServiceInstance: () => pr.G,
-       deleteApp: () => pr.I,
-       getApp: () => pr.Q,
-       getApps: () => pr.M,
- ... (4 more removed lines; see GitHub link above)
+   43488: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L26-L27` → after: `L8-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L8-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/316.js#L8-L613) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/316.js#L26-L27)

```diff
-     var pr = tr(43282);
-     (0, pr.X)("firebase", "9.23.0", "app")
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
+ ... (590 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L5)

```diff
-   43289: (rr, Lr, tr) => {
+   43807: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L7-L30)

```diff
-       C: () => ur,
-       G: () => Fr,
-       J: () => Nr,
-       K: () => Rr,
-       L: () => yr,
-       N: () => Or,
-       P: () => Br,
-       S: () => er,
-       W: () => fr,
-       _: () => vr,
-       ab: () => wr,
-       d: () => qr,
-       eb: () => ar,
-       h: () => cr,
-       ib: () => Zr,
-       j: () => gr,
- ... (8 more removed lines; see GitHub link above)
+       d: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L32-L255` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L8-L20) · [Before (L32-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L32-L255)

```diff
-     const pr = function(rr) {
-         const Lr = [];
-         let tr = 0;
-         for (let pr = 0; pr < rr.length; pr++) {
-           let sr = rr.charCodeAt(pr);
-           sr < 128 ? Lr[tr++] = sr : sr < 2048 ? (Lr[tr++] = sr >> 6 | 192, Lr[tr++] = 63 & sr | 128) : 55296 === (64512 & sr) && pr + 1 < rr.length && 56320 === (64512 & rr.charCodeAt(pr + 1)) ? (sr = 65536 + ((1023 & sr) << 10) + (1023 & rr.charCodeAt(++pr)), Lr[tr++] = sr >> 1 … [truncated]
-         }
-         return Lr
-       },
-       sr = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (208 more removed lines; see GitHub link above)
+     let qU = !1
+   },
+   43375: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(40003),
+       VU = yU(39975),
+       kU = yU(39996),
+       MU = yU(40832),
+       ZU = yU(43402);
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L257-L258` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L22-L23) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L257-L258)

```diff
-       constructor(rr, Lr, tr) {
-         this.service = rr, this.serviceName = Lr, this.errors = tr
+       get wrapU() {
+         return this._wrapU
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L260-L271` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L25-L26) · [Before (L260-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L260-L271)

```diff
-       create(rr) {
-         const Lr = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           tr = `${this.service}/${rr}`,
-           pr = this.errors[rr],
-           sr = pr ? function(rr, Lr) {
-             return rr.replace(lr, ((rr, tr) => {
-               const pr = Lr[tr];
-               return null != pr ? String(pr) : `<${tr}?>`
-             }))
-           }(pr, Lr) : "Error",
-           Kr = `${this.serviceName}: ${sr} (${tr}).`;
-         return new gr(tr, Kr, Lr)
+       set wrapU(UU) {
+         this._wrapU = UU
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L273-L292` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L28-L29) · [Before (L273-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L273-L292)

```diff
-     }
-     const lr = /\{\$([^}]+)}/g;
- 
-     function fr(rr) {
-       for (const Lr in rr)
-         if (Object.prototype.hasOwnProperty.call(rr, Lr)) return !1;
-       return !0
-     }
- 
-     function ur(rr, Lr) {
-       if (rr === Lr) return !0;
-       const tr = Object.keys(rr),
-         pr = Object.keys(Lr);
-       for (const sr of tr) {
-         if (!pr.includes(sr)) return !1;
-         const tr = rr[sr],
- ... (4 more removed lines; see GitHub link above)
+       get wrapV() {
+         return this._wrapV
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L294-L338` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L31-L32) · [Before (L294-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L294-L338)

```diff
-       for (const sr of pr)
-         if (!tr.includes(sr)) return !1;
-       return !0
-     }
- 
-     function Hr(rr) {
-       return null !== rr && "object" === typeof rr
-     }
- 
-     function Er(rr) {
-       const Lr = [];
-       for (const [tr, pr] of Object.entries(rr)) Array.isArray(pr) ? pr.forEach((rr => {
-         Lr.push(encodeURIComponent(tr) + "=" + encodeURIComponent(rr))
-       })) : Lr.push(encodeURIComponent(tr) + "=" + encodeURIComponent(pr));
-       return Lr.length ? "&" + Lr.join("&") : ""
-     }
- ... (29 more removed lines; see GitHub link above)
+       set wrapV(UU) {
+         this._wrapV = UU
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L340-L343` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L34-L35) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L340-L343)

```diff
-       next(rr) {
-         this.forEachObserver((Lr => {
-           Lr.next(rr)
-         }))
+       get coordinatesMode() {
+         return 0
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L345-L348` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L37-L38) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L345-L348)

```diff
-       error(rr) {
-         this.forEachObserver((Lr => {
-           Lr.error(rr)
-         })), this.close(rr)
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L350-L353` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L40-L41) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L350-L353)

```diff
-       complete() {
-         this.forEachObserver((rr => {
-           rr.complete()
-         })), this.close()
+       set isCube(UU) {
+         this._texture && (this._texture.isCube = UU)
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L355-L373` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L43-L44) · [Before (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L355-L373)

```diff
-       subscribe(rr, Lr, tr) {
-         let pr;
-         if (void 0 === rr && void 0 === Lr && void 0 === tr) throw new Error("Missing Observer.");
-         pr = function(rr, Lr) {
-           if ("object" !== typeof rr || null === rr) return !1;
-           for (const tr of Lr)
-             if (tr in rr && "function" === typeof rr[tr]) return !0;
-           return !1
-         }(rr, ["next", "error", "complete"]) ? rr : {
-           next: rr,
-           error: Lr,
-           complete: tr
-         }, void 0 === pr.next && (pr.next = Dr), void 0 === pr.error && (pr.error = Dr), void 0 === pr.complete && (pr.complete = Dr);
-         const sr = this.unsubscribeOne.bind(this, this.observers.length);
-         return this.finalized && this.task.then((() => {
-           try {
- ... (3 more removed lines; see GitHub link above)
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 12. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L375-L376` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L46-L47) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L375-L376)

```diff
-       unsubscribeOne(rr) {
-         void 0 !== this.observers && void 0 !== this.observers[rr] && (delete this.observers[rr], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       set is3D(UU) {
+         this._texture && (this._texture.is3D = UU)
```

#### 13. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L378-L380` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L49-L50) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L378-L380)

```diff
-       forEachObserver(rr) {
-         if (!this.finalized)
-           for (let Lr = 0; Lr < this.observers.length; Lr++) this.sendOne(Lr, rr)
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 14. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L382-L389` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L52-L53) · [Before (L382-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L382-L389)

```diff
-       sendOne(rr, Lr) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[rr]) try {
-             Lr(this.observers[rr])
-           } catch (tr) {
-             "undefined" !== typeof console && console.error && console.error(tr)
-           }
-         }))
+       set is2DArray(UU) {
+         this._texture && (this._texture.is2DArray = UU)
```

#### 15. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L391-L394` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L55-L56) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L391-L394)

```diff
-       close(rr) {
-         this.finalized || (this.finalized = !0, void 0 !== rr && (this.finalError = rr), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       getClassName() {
+         return "ThinTexture"
```

#### 16. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L396-L468` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L58-L59) · [Before (L396-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L396-L468)

```diff
-     }
- 
-     function Dr() {}
-     const Tr = 1e3,
-       Jr = 2,
-       Wr = 144e5,
-       Pr = .5;
- 
-     function or(rr) {
-       let Lr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jr;
-       const tr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tr) * Math.pow(Lr, rr),
-         pr = Math.round(Pr * tr * (Math.random() - .5) * 2);
-       return Math.min(Wr, tr + pr)
-     }
- 
-     function Or(rr) {
- ... (57 more removed lines; see GitHub link above)
+       static _IsRenderTargetWrapper(UU) {
+         return void 0 !== UU?.shareDepth
```

#### 17. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L541-L669` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L62) · [Before (L541-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L541-L669)

```diff
-         this.container = rr
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((rr => {
-           if (function(rr) {
-               const Lr = rr.getComponent();
-               return "VERSION" === (null === Lr || void 0 === Lr ? void 0 : Lr.type)
-             }(rr)) {
-             const Lr = rr.getImmediate();
-             return `${Lr.library}/${Lr.version}`
-           }
-           return null
-         })).filter((rr => rr)).join(" ")
-       }
-     }
-     const cr = "@firebase/app",
- ... (113 more removed lines; see GitHub link above)
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ZU.d.Zero(), this._cachedBaseSize = ZU.d.Zero(), this._initialSamplingMode = 2, this._texture = nU. … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L671-L672` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L64-L65) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(rr) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = rr
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 19. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L674-L675` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L67-L69) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 20. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L677-L678` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L71-L76) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+         }
+         return this._cachedSize
```

#### 21. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L680-L681` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L78-L79) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L683-L684` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L81-L82) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 23. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L686-L687` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L84-L86) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       updateSamplingMode(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(UU, this._texture, this._texture.generateMipMaps && oU)
```

#### 24. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L689-L690` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L88-L89) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L689-L690)

```diff
-       set isDeleted(rr) {
-         this._isDeleted = rr
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 25. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L692-L695` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L91-L92) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw SL.create("app-deleted", {
-           appName: this._name
-         })
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 26. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L698-L705` → after: `L95-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L95-L133) · [Before (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L698-L705)

```diff
-     const NL = "9.23.0";
- 
-     function yL(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         tr = rr;
-       if ("object" !== typeof Lr) {
-         Lr = {
-           name: Lr
+     var TU, hU = yU(43411),
+       PU = yU(43262);
+     let pU = (() => {
+       var UU;
+       let oU, yU, ZU, TU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU, bU, xU, NU = nU,
+         zU = [],
+         vU = [],
+         tU = [],
+         gU = [],
+         LU = [],
+         IU = [],
+         BU = [],
+         jU = [],
+         SU = [],
+         dU = [],
+         uU = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L707-L721` → after: `L135-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L135-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L135-L690) · [Before (L707-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L707-L721)

```diff
-       }
-       const sr = Object.assign({
-           name: zr,
-           automaticDataCollectionEnabled: !1
-         }, Lr),
-         Cr = sr.name;
-       if ("string" !== typeof Cr || !Cr) throw SL.create("bad-app-name", {
-         appName: String(Cr)
-       });
-       if (tr || (tr = (0, Kr.J)()), !tr) throw SL.create("no-options");
-       const br = rL.get(Cr);
-       if (br) {
-         if ((0, Kr.C)(tr, br.options) && (0, Kr.C)(sr, br.config)) return br;
-         throw SL.create("duplicate-app", {
-           appName: Cr
+         get hasAlpha() {
+           return this._hasAlpha
+         }
+         set getAlphaFromRGB(UU) {
+           this._getAlphaFromRGB !== UU && (this._getAlphaFromRGB = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
+         }
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
+         }
+         set coordinatesIndex(UU) {
+           this._coordinatesIndex !== UU && (this._coordinatesIndex = UU, this._scene && this._scene.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))))
+         }
+         get coordinatesIndex() {
+           return this._coordinatesIndex
+         }
+         set coordinatesMode(UU) {
+ ... (540 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L723-L762` → after: `L692-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L692-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L692-L711) · [Before (L723-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L723-L762)

```diff
-       }
-       const kr = new pr.e(Cr);
-       for (const pr of LL.values()) kr.Qm(pr);
-       const Sr = new RL(tr, sr, kr);
-       return rL.set(Cr, Sr), Sr
-     }
- 
-     function qL() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zr;
-       const Lr = rL.get(rr);
-       if (!Lr && rr === zr && (0, Kr.J)()) return yL();
-       if (!Lr) throw SL.create("no-app", {
-         appName: rr
-       });
-       return Lr
-     }
- ... (24 more removed lines; see GitHub link above)
+       })(), UU.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, UU
+     })();
+     (TU = pU.prototype).forceSphericalPolynomialsRecompute ?? (TU.forceSphericalPolynomialsRecompute = (0, PU.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(pU.prototype, "sphericalPolynomial") || Object.defineProperty(pU.prototype, "sph … [truncated]
+   },
+   43857: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => lU,
+       f: () => FU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(40003),
+       VU = yU(39975),
+       kU = yU(43375),
+       MU = yU(40021),
+       ZU = yU(43262),
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L765-L792` → after: `L714-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L714-L722) · [Before (L765-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L765-L792)

```diff
-       if (null !== rr && "function" !== typeof rr) throw SL.create("invalid-log-argument");
-       (0, sr.i)(rr, Lr)
-     }
- 
-     function vL(rr) {
-       (0, sr.g)(rr)
-     }
-     const wL = "firebase-heartbeat-store";
-     let xL = null;
- 
-     function jL() {
-       return xL || (xL = function(rr, Lr) {
-         let {
-           blocked: tr,
-           upgrade: pr,
-           blocking: sr,
- ... (12 more removed lines; see GitHub link above)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const qU = oU.width,
+         RU = oU.height;
+       if (UU instanceof Float32Array) {
+         let oU = UU.byteLength / UU.BYTES_PER_ELEMENT;
+         const yU = new Uint8Array(oU);
+         for (; --oU >= 0;) {
+           let qU = UU[oU];
+           qU < 0 ? qU = 0 : qU > 1 && (qU = 1), yU[oU] = 255 * qU
```

#### 30. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L794-L813` → after: `L724-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L724-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L724-L737) · [Before (L794-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L794-L813)

```diff
-       }).catch((rr => {
-         throw SL.create("idb-open", {
-           originalErrorMessage: rr.message
-         })
-       }))), xL
-     }
-     async function gL(rr, Lr) {
-       try {
-         const tr = (await jL()).transaction(wL, "readwrite"),
-           pr = tr.objectStore(wL);
-         await pr.put(Lr, cL(rr)), await tr.done
-       } catch (tr) {
-         if (tr instanceof Kr.j) fr.warn(tr.message);
-         else {
-           const rr = SL.create("idb-set", {
-             originalErrorMessage: null === tr || void 0 === tr ? void 0 : tr.message
- ... (4 more removed lines; see GitHub link above)
+         UU = yU
+       }
+       const DU = document.createElement("canvas");
+       DU.width = qU, DU.height = RU;
+       const VU = DU.getContext("2d");
+       if (!VU) return null;
+       const kU = VU.createImageData(qU, RU);
+       if (kU.data.set(UU), VU.putImageData(kU, 0, 0), yU) {
+         const UU = document.createElement("canvas");
+         UU.width = qU, UU.height = RU;
+         const oU = UU.getContext("2d");
+         return oU ? (oU.translate(0, RU), oU.scale(1, -1), oU.drawImage(DU, 0, 0), UU.toDataURL("image/png")) : null
+       }
+       return DU.toDataURL("image/png")
```

#### 31. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L817` → after: `L741-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L741-L746) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L817)

```diff
-       return `${rr.name}!${rr.options.appId}`
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const qU = UU.getInternalTexture();
+       if (!qU) return null;
+       const RU = UU._readPixelsSync(oU, yU);
+       return RU ? pU(RU, UU.getSize(), qU.invertY) : null
```

#### 32. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L819-L858` → after: `L748-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L748-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L748-L849) · [Before (L819-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L819-L858)

```diff
-     class lL {
-       constructor(rr) {
-         this.container = rr, this._heartbeatsCache = null;
-         const Lr = this.container.getProvider("app").getImmediate();
-         this.oa = new uL(Lr), this._heartbeatsCachePromise = this.oa.read().then((rr => (this._heartbeatsCache = rr, rr)))
-       }
-       async triggerHeartbeat() {
-         const rr = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           Lr = fL();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Lr && !this._heartbeatsCache.heartbeats.some((rr => rr.date === Lr))) return this._heartbeatsCache.heartbeats.push({
-           date: Lr,
-           agent: rr
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((rr => {
-           const Lr = new Date(rr.date).valueOf();
-           return Date.now() - Lr <= 2592e6
-         })), this.oa.overwrite(this._heartbeatsCache)
- ... (24 more removed lines; see GitHub link above)
+     async function CU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const qU = UU.getInternalTexture();
+       if (!qU) return null;
+       const RU = await UU.readPixels(oU, yU);
+       return RU ? pU(RU, UU.getSize(), qU.invertY) : null
+     }
+     var wU = yU(43807),
+       KU = yU(43411);
+     let FU = (() => {
+         var UU;
+         let oU, yU, pU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU = kU.c,
+           AU = [],
+           HU = [],
+           bU = [],
+ ... (86 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L860` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L851) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L860)

```diff
-               pr = pr.slice(1)
+               PU && (this._buffer = null)
```

#### 34. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L862-L864` → after: `L853-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L853-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L853-L888) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: tr,
-               unsentEntries: pr
+           }
+           updateURL(UU) {
+             let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               yU = arguments.length > 2 ? arguments[2] : void 0,
+               qU = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.iW().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = oU, this._forcedExtension = qU, this.delayLoadState = 4;
+             const RU = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               RU ? RU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), yU && yU()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const UU = this.iW();
+             if (!UU) return;
+             let oU = this.url;
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L866-L897` → after: `L890-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L890-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L890-L900) · [Before (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L866-L897)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           pr = (0, Kr.r)(JSON.stringify({
-             version: 2,
-             heartbeats: Lr
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = rr, tr.length > 0 ? (this._heartbeatsCache.heartbeats = tr, await this.oa.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.oa.overwrite(this._heartbeatsCache)), pr
-       }
-     }
- 
-     function fL() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class uL {
-       constructor(rr) {
-         this.app = rr, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (16 more removed lines; see GitHub link above)
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = VU.e.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = VU.e.Zero());
+             const yU = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case UU.PLANAR_MODE:
+                 VU.e.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 break;
+               case UU.PROJECTION_MODE: {
+                 VU.e.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const UU = oU.getProjectionMatrix();
+                 this._cachedReflectionProjectionMatrixId = UU.updateFlag, UU.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+                 break
```

#### 36. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L900-L901` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L905) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L900-L901)

```diff
-           }(this.app) || {
-             heartbeats: []
+             return yU && oU.markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 37. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L903-L924` → after: `L907-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L907-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L907-L1218) · [Before (L903-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L903-L924)

```diff
-         }
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(rr) {
-         var Lr;
-         if (await this._canUseIndexedDBPromise) {
-           const tr = await this.read();
-           return gL(this.app, {
-             lastSentHeartbeatDate: null !== (Lr = rr.lastSentHeartbeatDate) && void 0 !== Lr ? Lr : tr.lastSentHeartbeatDate,
-             heartbeats: rr.heartbeats
-           })
-         }
-       }
-       async add(rr) {
- ... (6 more removed lines; see GitHub link above)
+           clone() {
+             const oU = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return KU.c.Clone((() => new UU(this._texture ? this._texture.url : null, this.iW(), oU)), this)
+ ... (296 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L926-L928` → after: `L1220-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1220-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1220-L1228) · [Before (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L926-L928)

```diff
-         }
-       }
-     }
+         })(), UU.SerializeBuffers = !0, UU.ForceSerializeBuffers = !1, UU.OnTextureLoadErrorObservable = new DU.e, UU._SerializeInternalTextureUniqueId = !1, UU._CubeTextureParser = (UU, oU, yU) => {
+           throw (0, ZU.k)("CubeTexture")
+         }, UU._CreateMirror = (UU, oU, yU, qU) => {
+           throw (0, ZU.k)("MirrorTexture")
+         }, UU._CreateRenderTargetTexture = (UU, oU, yU, qU, RU) => {
+           throw (0, ZU.k)("RenderTargetTexture")
+         }, UU.NEAREST_SAMPLINGMODE = 1, UU.NEAREST_NEAREST_MIPLINEAR = 8, UU.BILINEAR_SAMPLINGMODE = 2, UU.LINEAR_LINEAR_MIPNEAREST = 11, UU.TRILINEAR_SAMPLINGMODE = 3, UU.LINEAR_LINEAR_MIPLINEAR = 3, UU.NEAREST_NEAREST_MIPNEAREST = 4, UU.NEAREST_LINEAR_MIPNEAREST = 5, UU.NEAREST … [truncated]
+       })(),
+       eU = !1;
```

#### 39. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L930-L934` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1230-L1231) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L930-L934)

```diff
-     function HL(rr) {
-       return (0, Kr.r)(JSON.stringify({
-         version: 2,
-         heartbeats: rr
-       })).length
+     function lU() {
+       eU || (eU = !0, (0, MU.e)("BABYLON.Texture", FU), KU.c._TextureParser = FU.Parse)
```

#### 40. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L939` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1234) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L939)

```diff
-   43286: (rr, Lr, tr) => {
+   43402: (UU, oU, yU) => {
```

#### 41. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L941-L942` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1236) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L941-L942)

```diff
-       e: () => br,
-       g: () => sr
+       d: () => qU
```

#### 42. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L965-L1031` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1240) · [Before (L965-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L965-L1031)

```diff
-         this.name = rr, this.container = Lr, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(rr) {
-         const Lr = this.normalizeInstanceIdentifier(rr);
-         if (!this.instancesDeferred.has(Lr)) {
-           const rr = new pr.d;
-           if (this.instancesDeferred.set(Lr, rr), this.isInitialized(Lr) || this.shouldAutoInitialize()) try {
-             const tr = this.getOrInitializeService({
-               instanceIdentifier: Lr
-             });
-             tr && rr.resolve(tr)
-           } catch (tr) {}
-         }
-         return this.instancesDeferred.get(Lr).promise
-       }
-       getImmediate(rr) {
- ... (51 more removed lines; see GitHub link above)
+         this.width = UU, this.height = oU
```

#### 43. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1033-L1086` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1242-L1243) · [Before (L1033-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1033-L1086)

```diff
-       isInitialized() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kr;
-         return this.instances.has(rr)
-       }
-       getOptions() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kr;
-         return this.instancesOptions.get(rr) || {}
-       }
-       initialize() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: Lr = {}
-         } = rr, tr = this.normalizeInstanceIdentifier(rr.instanceIdentifier);
-         if (this.isInitialized(tr)) throw Error(`${this.name}(${tr}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const pr = this.getOrInitializeService({
- ... (38 more removed lines; see GitHub link above)
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 44. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1088-L1090` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1245-L1246) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kr;
-         return this.component ? this.component.multipleInstances ? rr : Kr : rr
+       getClassName() {
+         return "Size"
```

#### 45. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1092-L1098` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1248-L1250) · [Before (L1092-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1092-L1098)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
-       }
-     }
-     class br {
-       constructor(rr) {
-         this.name = rr, this.providers = new Map
+       getHashCode() {
+         let UU = 0 | this.width;
+         return UU = 397 * UU ^ this.height, UU
```

#### 46. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1101-L1114` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1253) · [Before (L1101-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1101-L1114)

```diff
-         const Lr = this.getProvider(rr.name);
-         if (Lr.isComponentSet()) throw new Error(`Component ${rr.name} has already been registered with ${this.name}`);
-         Lr.setComponent(rr)
-       }
-       addOrOverwriteComponent(rr) {
-         this.getProvider(rr.name).isComponentSet() && this.providers.delete(rr.name), this.Qm(rr)
-       }
-       getProvider(rr) {
-         if (this.providers.has(rr)) return this.providers.get(rr);
-         const Lr = new Cr(rr, this);
-         return this.providers.set(rr, Lr), Lr
-       }
-       getProviders() {
-         return Array.from(this.providers.values())
+         this.width = UU.width, this.height = UU.height
```

#### 47. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1116-L1156` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1255-L1256) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1116-L1156)

```diff
-     }
-   },
-   43292: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => Sr,
-       g: () => Rr,
-       i: () => Nr
-     });
-     const pr = [];
-     var sr;
-     ! function(rr) {
-       rr[rr.DEBUG = 0] = "DEBUG", rr[rr.VERBOSE = 1] = "VERBOSE", rr[rr.INFO = 2] = "INFO", rr[rr.WARN = 3] = "WARN", rr[rr.ERROR = 4] = "ERROR", rr[rr.SILENT = 5] = "SILENT"
-     }(sr || (sr = {}));
-     const Kr = {
-         debug: sr.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       KqU(UU, oU) {
+         return this.width = UU, this.height = oU, this
```

#### 48. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1158-L1159` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1258-L1259) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       set(UU, oU) {
+         return this.KqU(UU, oU)
```

#### 49. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1161-L1163` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1261-L1262) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1161-L1163)

```diff
-       set logLevel(rr) {
-         if (!(rr in sr)) throw new TypeError(`Invalid value "${rr}" assigned to \`logLevel\``);
-         this._logLevel = rr
+       multiplyByFloats(UU, oU) {
+         return new qU(this.width * UU, this.height * oU)
```

#### 50. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1165-L1166` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1264-L1265) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1165-L1166)

```diff
-       setLogLevel(rr) {
-         this._logLevel = "string" === typeof rr ? Kr[rr] : rr
+       clone() {
+         return new qU(this.width, this.height)
```

#### 51. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1168-L1169` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1267-L1268) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       equals(UU) {
+         return !!UU && (this.width === UU.width && this.height === UU.height)
```

#### 52. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1171-L1173` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1270-L1271) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1171-L1173)

```diff
-       set logHandler(rr) {
-         if ("function" !== typeof rr) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = rr
+       get surface() {
+         return this.width * this.height
```

#### 53. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1175-L1176` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1273-L1274) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       static Zero() {
+         return new qU(0, 0)
```

#### 54. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1178-L1179` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1276-L1277) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1178-L1179)

```diff
-       set userLogHandler(rr) {
-         this._userLogHandler = rr
+       add(UU) {
+         return new qU(this.width + UU.width, this.height + UU.height)
```

#### 55. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1181-L1183` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1279-L1280) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1181-L1183)

```diff
-       debug() {
-         for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-         this._userLogHandler && this._userLogHandler(this, sr.DEBUG, ...Lr), this._logHandler(this, sr.DEBUG, ...Lr)
+       subtract(UU) {
+         return new qU(this.width - UU.width, this.height - UU.height)
```

#### 56. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1185-L1187` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1282-L1283) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1185-L1187)

```diff
-       log() {
-         for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-         this._userLogHandler && this._userLogHandler(this, sr.VERBOSE, ...Lr), this._logHandler(this, sr.VERBOSE, ...Lr)
+       scale(UU) {
+         return new qU(this.width * UU, this.height * UU)
```

#### 57. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L1189-L1231` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/317.js#L1285-L1288) · [Before (L1189-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/317.js#L1189-L1231)

```diff
-       info() {
-         for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-         this._userLogHandler && this._userLogHandler(this, sr.INFO, ...Lr), this._logHandler(this, sr.INFO, ...Lr)
-       }
-       warn() {
-         for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-         this._userLogHandler && this._userLogHandler(this, sr.WARN, ...Lr), this._logHandler(this, sr.WARN, ...Lr)
-       }
-       error() {
-         for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-         this._userLogHandler && this._userLogHandler(this, sr.ERROR, ...Lr), this._logHandler(this, sr.ERROR, ...Lr)
-       }
-     }
- 
-     function Rr(rr) {
-       pr.forEach((Lr => {
- ... (27 more removed lines; see GitHub link above)
+       static Lerp(UU, oU, yU) {
+         const RU = UU.width + (oU.width - UU.width) * yU,
+           DU = UU.height + (oU.height - UU.height) * yU;
+         return new qU(RU, DU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L5-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L4-L7) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L5-L18)

```diff
-   43300: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       getAnalytics: () => hL,
-       getGoogleAnalyticsClientId: () => VL,
-       initializeAnalytics: () => mL,
-       isSupported: () => GL,
-       logEvent: () => tt,
-       setAnalyticsCollectionEnabled: () => rt,
-       setConsent: () => pt,
-       setCurrentScreen: () => QL,
-       setDefaultEventParameters: () => Lt,
-       setUserId: () => zL,
-       setUserProperties: () => UL,
-       settings: () => XL
+   43621: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       d: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L20-L35` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L9-L24) · [Before (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L20-L35)

```diff
-     var pr = tr(43282),
-       sr = tr(43292),
-       Kr = tr(43289),
-       Cr = tr(43286);
-     let br, kr;
-     const Sr = new WeakMap,
-       Rr = new WeakMap,
-       Nr = new WeakMap,
-       yr = new WeakMap,
-       qr = new WeakMap;
-     let Br = {
-       get(rr, Lr, tr) {
-         if (rr instanceof IDBTransaction) {
-           if ("done" === Lr) return Rr.get(rr);
-           if ("objectStoreNames" === Lr) return rr.objectStoreNames || Nr.get(rr);
-           if ("store" === Lr) return tr.objectStoreNames[1] ? void 0 : tr.objectStore(tr.objectStoreNames[0])
+     var qU = yU(41680),
+       RU = yU(43411),
+       DU = yU(43587),
+       VU = {};
+     class kU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
+       }
+       add(UU) {
+         const oU = UU.getSimpleName();
+         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       }
+       remove(UU) {
+         for (const oU in this.attached) {
+           const yU = this.attached[oU];
+           if (yU === UU) return yU.detachControl(), yU.camera = null, delete this.attached[oU], void this.rebuildInputCheck()
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L55-L213` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L27-L31) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L55-L213)

```diff
-     }
- 
-     function er(rr) {
-       return "function" === typeof rr ? ar(rr) : (rr instanceof IDBTransaction && function(rr) {
-         if (Rr.has(rr)) return;
-         const Lr = new Promise(((Lr, tr) => {
-           const pr = () => {
-               rr.removeEventListener("complete", sr), rr.removeEventListener("error", Kr), rr.removeEventListener("abort", Kr)
-             },
-             sr = () => {
-               Lr(), pr()
-             },
-             Kr = () => {
-               tr(rr.error || new DOMException("AbortError", "AbortError")), pr()
-             };
-           rr.addEventListener("complete", sr), rr.addEventListener("error", Kr), rr.addEventListener("abort", Kr)
- ... (143 more removed lines; see GitHub link above)
+       removeByType(UU) {
+         for (const oU in this.attached) {
+           const yU = this.attached[oU];
+           yU.getClassName() === UU && (yU.detachControl(), yU.camera = null, delete this.attached[oU], this.rebuildInputCheck())
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L215-L271` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L33-L36) · [Before (L215-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L215-L271)

```diff
-     }
- 
-     function dr(rr) {
-       return `${rr.appName}!${rr.appId}`
-     }
-     const Ir = new Map;
- 
-     function Xr(rr, Lr) {
-       const tr = dr(rr);
-       Mr(tr, Lr),
-         function(rr, Lr) {
-           const tr = mr();
-           tr && tr.postMessage({
-             key: rr,
-             fid: Lr
-           });
- ... (41 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const oU = this.checkInputs;
+         return () => {
+           oU(), UU()
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L387-L396` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L39-L40) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L387-L396)

```diff
-     }
-     async function pL(rr) {
-       let Lr = await sL(rr.appConfig);
-       for (; 1 === Lr.registrationStatus;) await or(100), Lr = await sL(rr.appConfig);
-       if (0 === Lr.registrationStatus) {
-         const {
-           installationEntry: Lr,
-           registrationPromise: tr
-         } = await tL(rr);
-         return tr || Lr
+       attachInput(UU) {
+         this.attachedToElement && UU.attachControl(this.noPreventDefault)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L398-L432` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L42-L47) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L398-L432)

```diff
-       return Lr
-     }
- 
-     function sL(rr) {
-       return LL(rr, (rr => {
-         if (!rr) throw Fr.create("installation-not-found");
-         return KL(rr)
-       }))
-     }
- 
-     function KL(rr) {
-       return 1 === (Lr = rr).registrationStatus && Lr.registrationTime + fr < Date.now() ? {
-         fid: rr.fid,
-         registrationStatus: 0
-       } : rr;
-       var Lr
- ... (19 more removed lines; see GitHub link above)
+       attachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           UU = !DU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
+           for (const oU in this.attached) this.attached[oU].attachControl(UU)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L434-L447` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L49-L52) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L434-L447)

```diff
-       const br = {
-           installation: {
-             sdkVersion: ur,
-             appId: tr.appId
-           }
-         },
-         kr = {
-           method: "POST",
-           headers: Kr,
-           body: JSON.stringify(br)
-         },
-         Sr = await Pr((() => fetch(sr, kr)));
-       if (Sr.ok) {
-         return Dr(await Sr.json())
+       detachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const oU in this.attached) this.attached[oU].detachControl(), UU && (this.attached[oU].camera = null);
+         this.attachedToElement = !1
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L449-L497` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L54-L58) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L449-L497)

```diff
-       throw await Tr("Generate Auth Token", Sr)
-     }
-     async function bL(rr) {
-       let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const pr = await LL(rr.appConfig, (pr => {
-         if (!SL(pr)) throw Fr.create("not-registered");
-         const sr = pr.authToken;
-         if (!tr && function(rr) {
-             return 2 === rr.requestStatus && ! function(rr) {
-               const Lr = Date.now();
-               return Lr < rr.creationTime || rr.creationTime + rr.expiresIn < Lr + Er
-             }(rr)
-           }(sr)) return pr;
-         if (1 === sr.requestStatus) return Lr = async function(rr, Lr) {
-           let tr = await kL(rr.appConfig);
-           for (; 1 === tr.authToken.requestStatus;) await or(100), tr = await kL(rr.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const UU in this.attached) {
+           const oU = this.attached[UU];
+           oU.checkInputs && (this.checkInputs = this._addCheckInputs(oU.checkInputs.bind(oU)))
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L499-L509` → after: `L60-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L60-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L60-L83) · [Before (L499-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L499-L509)

```diff
-       }));
-       return Lr ? await Lr : pr.authToken
-     }
- 
-     function kL(rr) {
-       return LL(rr, (rr => {
-         if (!SL(rr)) throw Fr.create("not-registered");
-         const Lr = rr.authToken;
-         return 1 === (tr = Lr).requestStatus && tr.requestTime + fr < Date.now() ? Object.assign(Object.assign({}, rr), {
-           authToken: {
-             requestStatus: 0
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(UU) {
+         const oU = {};
+         for (const yU in this.attached) {
+           const UU = this.attached[yU],
+             qU = RU.c.Serialize(UU);
+           oU[UU.getClassName()] = qU
+         }
+         UU.inputsmgr = oU
+       }
+       parse(UU) {
+         const oU = UU.inputsmgr;
+         if (oU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L511-L549` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L85-L90) · [Before (L511-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L511-L549)

```diff
-         }) : rr;
-         var tr
-       }))
-     }
- 
-     function SL(rr) {
-       return void 0 !== rr && 2 === rr.registrationStatus
-     }
-     async function RL(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const tr = rr;
-       await async function(rr) {
-         const {
-           registrationPromise: Lr
-         } = await tL(rr);
-         Lr && await Lr
- ... (23 more removed lines; see GitHub link above)
+         } else
+           for (const yU in this.attached) {
+             const oU = VU[this.attached[yU].getClassName()];
+             if (oU) {
+               const qU = RU.c.Parse((() => new oU), UU, null);
+               this.remove(this.attached[yU]), this.add(qU)
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L551-L599` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L92) · [Before (L551-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L551-L599)

```diff
-           }(Lr);
-         return {
-           app: Lr,
-           appConfig: tr,
-           heartbeatServiceProvider: (0, pr.z)(Lr, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       BL = rr => {
-         const Lr = rr.getProvider("app").getImmediate(),
-           tr = (0, pr.z)(Lr, yL).getImmediate();
-         return {
-           getId: () => async function(rr) {
-             const Lr = rr,
-               {
-                 installationEntry: tr,
- ... (33 more removed lines; see GitHub link above)
+           }
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L604-L605` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L438-L441) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L604-L605)

```diff
-     function jL(rr) {
-       return Promise.all(rr.map((rr => rr.catch((rr => rr)))))
+     function lU(UU, oU, yU) {
+       let qU = "";
+       for (const RU of UU) qU += RU;
+       return new FU(qU, oU, null, yU, UU)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L609-L617` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L445-L450) · [Before (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L609-L617)

```diff
-       const tr = function(rr, Lr) {
-           let tr;
-           return window.trustedTypes && (tr = window.trustedTypes.createPolicy(rr, Lr)), tr
-         }("firebase-js-sdk-policy", {
-           createScriptURL: xL
-         }),
-         pr = document.createElement("script"),
-         sr = `${eL}?l=${rr}&id=${Lr}`;
-       pr.src = tr ? null === tr || void 0 === tr ? void 0 : tr.createScriptURL(sr) : sr, pr.async = !0, document.head.appendChild(pr)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         qU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const RU = oU.useDelayedTextureLoading;
+       oU.useDelayedTextureLoading = !1;
+       const DU = new FU(UU, oU, null, !1, null, null, null, void 0, !0, yU, qU);
+       return oU.useDelayedTextureLoading = RU, DU
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L620-L674` → after: `L453-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L453-L462) · [Before (L620-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L620-L674)

```diff
-     function cL(rr, Lr, tr, pr) {
-       return async function(sr) {
-         try {
-           for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
-           if ("event" === sr) {
-             const [pr, sr] = Cr;
-             await async function(rr, Lr, tr, pr, sr) {
-               try {
-                 let Kr = [];
-                 if (sr && sr.send_to) {
-                   let rr = sr.send_to;
-                   Array.isArray(rr) || (rr = [rr]);
-                   const pr = await jL(tr);
-                   for (const tr of rr) {
-                     const rr = pr.find((rr => rr.measurementId === tr)),
-                       sr = rr && Lr[rr.appId];
- ... (39 more removed lines; see GitHub link above)
+     function rU(UU, oU, yU) {
+       const qU = TU.c.Parse((() => {
+         let qU = !1;
+         return UU.prefiltered && (qU = UU.prefiltered), new FU(yU + (UU.url ?? UU.name), oU, UU.extensions, !1, UU.files || null, null, null, void 0, qU, UU.forcedExtension)
+       }), UU, oU);
+       if (UU.boundingBoxPosition && (qU.boundingBoxPosition = VU.q.FromArray(UU.boundingBoxPosition)), UU.boundingBoxSize && (qU.boundingBoxSize = VU.q.FromArray(UU.boundingBoxSize)), UU.animations)
+         for (let RU = 0; RU < UU.animations.length; RU++) {
+           const oU = UU.animations[RU],
+             yU = (0, ZU.b)("BABYLON.Animation");
+           yU && qU.animations.push(yU.Parse(oU))
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L676` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L464) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L676)

```diff
-       }
+       return qU
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L678-L682` → after: `L466-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L466-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L466-L511) · [Before (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L678-L682)

```diff
-     const lL = new class {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = rr, this.intervalMillis = Lr
+     eU || (eU = !0, FU.CreateFromImages = lU, FU.CreateFromPrefilteredData = sU, FU.Parse = rU, MU.f._CubeTextureParser = rU, (0, ZU.e)("BABYLON.CubeTexture", FU))
+   },
+   44540: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => ZU
+     });
+     var qU = yU(41680),
+       RU = yU(43857),
+       DU = yU(43315),
+       VU = yU(43237),
+       kU = yU(43224);
+     let MU = !1;
+     class ZU extends RU.f {
+       constructor(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           ZU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L684-L685` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L513-L514) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L684-L685)

```diff
-       getThrottleMetadata(rr) {
-         return this.throttleMetadata[rr]
+       getClassName() {
+         return "DynamicTexture"
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L687-L688` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L516-L517) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L687-L688)

```diff
-       setThrottleMetadata(rr, Lr) {
-         this.throttleMetadata[rr] = Lr
+       get canRescale() {
+         return !0
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L690-L691` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L519-L520) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L690-L691)

```diff
-       deleteThrottleMetadata(rr) {
-         delete this.throttleMetadata[rr]
+       _recreate(UU) {
+         this._canvas.width = UU.width, this._canvas.height = UU.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(UU.width, UU.height, this._generateMipMaps, this.samplingMode)
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L693-L715` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L522-L524) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L693-L715)

```diff
-     };
- 
-     function fL(rr) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": rr
-       })
-     }
-     async function uL(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lL,
-         tr = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: pr,
-         apiKey: sr,
-         measurementId: Kr
-       } = rr.options;
- ... (7 more removed lines; see GitHub link above)
+       scale(UU) {
+         const oU = this.getSize();
+         oU.width *= UU, oU.height *= UU, this._recreate(oU)
```

#### 21. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L717-L758` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L526-L528) · [Before (L717-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L717-L758)

```diff
-       const Cr = Lr.getThrottleMetadata(pr) || {
-           backoffCount: 0,
-           throttleEndTimeMillis: Date.now()
-         },
-         br = new EL;
-       return setTimeout((async () => {
-         br.abort()
-       }), void 0 !== tr ? tr : 6e4), HL({
-         appId: pr,
-         apiKey: sr,
-         measurementId: Kr
-       }, Cr, br, Lr)
-     }
-     async function HL(rr, Lr, tr) {
-       let {
-         throttleEndTimeMillis: pr,
- ... (26 more removed lines; see GitHub link above)
+       scaleTo(UU, oU) {
+         const yU = this.getSize();
+         yU.width = UU, yU.height = oU, this._recreate(yU)
```

#### 22. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L760-L795` → after: `L530-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L530-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L530-L551) · [Before (L760-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L760-L795)

```diff
-       try {
-         const Lr = await async function(rr) {
-           var Lr;
-           const {
-             appId: tr,
-             apiKey: pr
-           } = rr, sr = {
-             method: "GET",
-             headers: fL(pr)
-           }, Kr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", tr), Cr = await fetch(Kr, sr);
-           if (200 !== Cr.status && 304 !== Cr.status) {
-             let rr = "";
-             try {
-               const tr = await Cr.json();
-               (null === (Lr = tr.error) || void 0 === Lr ? void 0 : Lr.message) && (rr = tr.error.message)
-             } catch (br) {}
- ... (20 more removed lines; see GitHub link above)
+       getContext() {
+         return this._context
+       }
+       clear(UU) {
+         const oU = this.getSize();
+         UU && (this._context.fillStyle = UU), this._context.clearRect(0, 0, oU.width, oU.height)
+       }
+       update(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === UU || UU, oU, this._format || void 0, void 0, yU)
+       }
+       drawText(UU, oU, yU, qU, RU, DU, VU) {
+         let kU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const MU = this.getSize();
+         if (DU && (this._context.fillStyle = DU, this._context.fillRect(0, 0, MU.width, MU.height)), this._context.font = qU, null === oU || void 0 === oU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L797-L802` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L553) · [Before (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L797-L802)

```diff
-         const pr = 503 === Number(null === (br = null === Lr || void 0 === Lr ? void 0 : Lr.customData) || void 0 === br ? void 0 : br.httpStatus) ? (0, Kr.v)(sr, Cr.intervalMillis, 30) : (0, Kr.v)(sr, Cr.intervalMillis),
-           Nr = {
-             throttleEndTimeMillis: Date.now() + pr,
-             backoffCount: sr + 1
-           };
-         return Cr.setThrottleMetadata(kr, Nr), ZL.debug(`Calling attemptFetch again in ${pr} millis`), HL(rr, Nr, tr, Cr)
+         this._context.fillStyle = RU || "", this._context.fillText(UU, oU, yU), kU && this.update(VU)
```

#### 24. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L804-L807` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L555-L556) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L804-L807)

```diff
-     }
-     class EL {
-       constructor() {
-         this.listeners = []
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 25. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L809-L810` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L558-L563) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L809-L810)

```diff
-       addEventListener(rr) {
-         this.listeners.push(rr)
+       clone() {
+         const UU = this.iW();
+         if (!UU) return this;
+         const oU = this.getSize(),
+           yU = new ZU(this.name, oU, UU, this._generateMipMaps);
+         return yU.hasAlpha = this.hasAlpha, yU.level = this.level, yU.wrapU = this.wrapU, yU.wrapV = this.wrapV, yU
```

#### 26. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L812-L813` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L565-L569) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((rr => rr()))
+       serialize() {
+         const UU = this.iW();
+         UU && !UU.isReady() && qU.d.Warn("The scene must be ready before serializing the dynamic texture");
+         const oU = super.serialize();
+         return ZU._IsCanvasElement(this._canvas) && (oU.base64String = this._canvas.toDataURL()), oU.invertY = this._invertY, oU.samplingMode = this.samplingMode, oU
```

#### 27. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L815-L855` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L571-L572) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L815-L855)

```diff
-     }
-     let YL, FL;
- 
-     function iL(rr) {
-       FL = rr
-     }
- 
-     function nL(rr) {
-       YL = rr
-     }
-     async function DL(rr, Lr, tr, pr, sr, Cr, br) {
-       var kr;
-       const Sr = uL(rr);
-       Sr.then((Lr => {
-         tr[Lr.measurementId] = Lr.appId, rr.options.measurementId && Lr.measurementId !== rr.options.measurementId && ZL.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Lr.measurement … [truncated]
-       })).catch((rr => ZL.error(rr))), Lr.push(Sr);
- ... (25 more removed lines; see GitHub link above)
+       static _IsCanvasElement(UU) {
+         return void 0 !== UU.toDataURL
```

#### 28. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L857-L858` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L574-L575) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L857-L858)

```diff
-       _delete() {
-         return delete JL[this.app.options.appId], Promise.resolve()
+       _rebuild() {
+         this.update()
```

#### 29. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L861-L888` → after: `L578-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L578-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L578-L586) · [Before (L861-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L861-L888)

```diff
-     let JL = {},
-       WL = [];
-     const PL = {};
-     let oL, OL, AL = "dataLayer",
-       dL = "gtag",
-       IL = !1;
- 
-     function XL(rr) {
-       if (IL) throw wL.create("already-initialized");
-       rr.dataLayerName && (AL = rr.dataLayerName), rr.gtagName && (dL = rr.gtagName)
-     }
- 
-     function ML(rr, Lr, tr) {
-       ! function() {
-         const rr = [];
-         if ((0, Kr.S)() && rr.push("This is a browser extension environment."), (0, Kr.m)() || rr.push("Cookies are not available."), rr.length > 0) {
- ... (12 more removed lines; see GitHub link above)
+   },
+   44511: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
+     });
+     var qU = yU(43857);
+     class RU extends qU.f {
+       get depth() {
+         return this._depth
```

#### 30. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L890-L911` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L588-L595) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L890-L911)

```diff
-       if (null != JL[pr]) throw wL.create("already-exists", {
-         id: pr
-       });
-       if (!IL) {
-         ! function(rr) {
-           let Lr = [];
-           Array.isArray(window[rr]) ? Lr = window[rr] : window[rr] = Lr
-         }(AL);
-         const {
-           wrappedGtag: rr,
-           gtagCore: Lr
-         } = function(rr, Lr, tr, pr, sr) {
-           let Kr = function() {
-             for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-             window[pr].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       constructor(UU, oU, yU, RU, DU, VU) {
+         let kU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           ZU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : qU.f.TRILINEAR_SAMPLINGMODE,
+           nU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           TU = arguments.length > 10 ? arguments[10] : void 0,
+           hU = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, VU, !kU, MU), this.format = DU, this._texture = VU.Ep().createRawTexture2DArray(UU, oU, yU, RU, DU, kU, MU, ZU, null, nU, TU ?? 0, hU), this._depth = RU, this.is2DArray = !0
```

#### 31. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L913-L930` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L597-L598) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L913-L930)

```diff
-       JL[pr] = DL(rr, WL, PL, Lr, oL, AL, tr);
-       return new TL(rr)
-     }
- 
-     function hL() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.Q)();
-       rr = (0, Kr.N)(rr);
-       const Lr = (0, pr.z)(rr, aL);
-       return Lr.isInitialized() ? Lr.getImmediate() : mL(rr)
-     }
- 
-     function mL(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const tr = (0, pr.z)(rr, aL);
-       if (tr.isInitialized()) {
-         const rr = tr.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       update(UU) {
+         this.updateMipLevel(UU, 0)
```

#### 32. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L932-L943` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L600-L601) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L932-L943)

```diff
-       return tr.initialize({
-         options: Lr
-       })
-     }
-     async function GL() {
-       if ((0, Kr.S)()) return !1;
-       if (!(0, Kr.m)()) return !1;
-       if (!(0, Kr.ab)()) return !1;
-       try {
-         return await (0, Kr.pb)()
-       } catch (rr) {
-         return !1
+       updateMipLevel(UU, oU) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, UU, this._texture.format, this._texture.invertY, null, this._texture.type, oU)
```

#### 33. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L945-L1037` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L603-L604) · [Before (L945-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L945-L1037)

```diff
-     }
- 
-     function QL(rr, Lr, tr) {
-       rr = (0, Kr.N)(rr), async function(rr, Lr, tr, pr) {
-         if (pr && pr.global) return rr("set", {
-           screen_name: tr
-         }), Promise.resolve();
-         rr("config", await Lr, {
-           update: !0,
-           screen_name: tr
-         })
-       }(OL, JL[rr.app.options.appId], Lr, tr).catch((rr => ZL.error(rr)))
-     }
-     async function VL(rr) {
-       return rr = (0, Kr.N)(rr), async function(rr, Lr) {
-         const tr = await Lr;
- ... (77 more removed lines; see GitHub link above)
+       static CreateRGBATexture(UU, oU, yU, qU, DU) {
+         return new RU(UU, oU, yU, qU, 5, DU, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L1039` → after: `L606-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L606-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/318.js#L606-L620) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/318.js#L1039)

```diff
-     }), "PRIVATE")), (0, pr.X)(st, Kt), (0, pr.X)(st, Kt, "esm2017")
+     }
+   },
+   44503: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU.c
+     });
+     var qU = yU(43732);
+     (0, qU.e)()
+   },
+   43468: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU.i
+     });
+     var qU = yU(43476);
+     (0, qU.e)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L5-L98` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L4-L76) · [Before (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L5-L98)

```diff
-     43306: (rr, Lr, tr) => {
-         tr.r(Lr), tr.d(Lr, {
-           ActionCodeOperation: () => yr,
-           ActionCodeURL: () => VL,
-           AuthCredential: () => PL,
-           AuthErrorCodes: () => Zr,
-           EmailAuthCredential: () => ML,
-           EmailAuthProvider: () => UL,
-           FacebookAuthProvider: () => pt,
-           FactorId: () => kr,
-           GithubAuthProvider: () => Kt,
-           GoogleAuthProvider: () => st,
-           OAuthCredential: () => mL,
-           OAuthProvider: () => tt,
-           OperationType: () => Nr,
-           PhoneAuthCredential: () => QL,
- ... (78 more removed lines; see GitHub link above)
+   43575: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => JU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(43584),
+       kU = yU(43621),
+       MU = yU(43562),
+       ZU = yU(43483);
+     let nU = (() => {
+       var UU;
+       let oU, yU, VU, kU, nU, TU, hU, PU, pU, mU, CU, wU = [],
+         KU = [],
+         FU = [],
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L102-L109` → after: `L79-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L79-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L79-L104) · [Before (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L102-L109)

```diff
-         Object.create;
-         Object.create;
-         "function" === typeof SuppressedError && SuppressedError;
-         var Cr = tr(43292),
-           br = tr(43286);
-         const kr = {
-             PHONE: "phone",
-             TOTP: "totp"
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const UU = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * UU
+         }
+       }, (() => {
+         const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], VU = [(0, RU.L)()], kU = [(0, RU.L)()], nU = [(0, RU.L)()], TU = [(0, RU.L)()], hU = [(0, RU.L)()], PU = [(0, RU.L)()], pU = [(0, RU.L)()], mU = [(0, RU.L)()], CU = [(0, RU.L)()], (0, qU.g)(null, null, oU, {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L111-L117` → after: `L106-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L106-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L106-L117) · [Before (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L111-L117)

```diff
-           Sr = {
-             FACEBOOK: "facebook.com",
-             GITHUB: "github.com",
-             GOOGLE: "google.com",
-             PASSWORD: "password",
-             PHONE: "phone",
-             TWITTER: "twitter.com"
+           metadata: DU
+         }, wU, KU), (0, qU.g)(null, null, yU, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysUpward" in UU,
+             get: UU => UU.keysUpward,
+             set: (UU, oU) => {
+               UU.keysUpward = oU
+             }
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L119-L126` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L119-L130) · [Before (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L119-L126)

```diff
-           Rr = {
-             EMAIL_LINK: "emailLink",
-             EMAIL_PASSWORD: "password",
-             FACEBOOK: "facebook.com",
-             GITHUB: "github.com",
-             GOOGLE: "google.com",
-             PHONE: "phone",
-             TWITTER: "twitter.com"
+           metadata: DU
+         }, FU, eU), (0, qU.g)(null, null, VU, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDown" in UU,
+             get: UU => UU.keysDown,
+             set: (UU, oU) => {
+               UU.keysDown = oU
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L128-L131` → after: `L132-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L132-L143) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L128-L131)

```diff
-           Nr = {
-             LINK: "link",
-             REAUTHENTICATE: "reauthenticate",
-             SIGN_IN: "signIn"
+           metadata: DU
+         }, lU, sU), (0, qU.g)(null, null, kU, {
+           kind: "field",
+           name: "keysDownward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDownward" in UU,
+             get: UU => UU.keysDownward,
+             set: (UU, oU) => {
+               UU.keysDownward = oU
+             }
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L253` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L145-L155) · [Before (L133-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L133-L253)

```diff
-           yr = {
-             EMAIL_SIGNIN: "EMAIL_SIGNIN",
-             PASSWORD_RESET: "PASSWORD_RESET",
-             RECOVER_EMAIL: "RECOVER_EMAIL",
-             REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
-             VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
-             VERIFY_EMAIL: "VERIFY_EMAIL"
-           };
- 
-         function qr() {
-           return {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const Br = function() {
-             return {
- ... (105 more removed lines; see GitHub link above)
+           metadata: DU
+         }, rU, aU), (0, qU.g)(null, null, nU, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysLeft" in UU,
+             get: UU => UU.keysLeft,
+             set: (UU, oU) => {
+               UU.keysLeft = oU
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L256-L363` → after: `L158-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L158-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L158-L169) · [Before (L256-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L256-L363)

```diff
-           ar = qr,
-           er = new pr.h("auth", "Firebase", {
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }),
-           Zr = {
-             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
-             ARGUMENT_ERROR: "auth/argument-error",
-             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
-             APP_NOT_INSTALLED: "auth/app-not-installed",
-             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
-             CODE_EXPIRED: "auth/code-expired",
-             CORDOVA_NOT_READY: "auth/cordova-not-ready",
-             CORS_UNSUPPORTED: "auth/cors-unsupported",
-             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
-             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
-             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
- ... (92 more removed lines; see GitHub link above)
+           metadata: DU
+         }, OU, JU), (0, qU.g)(null, null, TU, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysRight" in UU,
+             get: UU => UU.keysRight,
+             set: (UU, oU) => {
+               UU.keysRight = oU
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L365-L512` → after: `L171-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L171-L182) · [Before (L365-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L365-L512)

```diff
-           vr = new Cr.c("@firebase/auth");
- 
-         function wr(rr) {
-           if (vr.logLevel <= Cr.b.ERROR) {
-             for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
-             vr.error(`Auth (${sr.e}): ${rr}`, ...tr)
-           }
-         }
- 
-         function xr(rr) {
-           for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
-           throw lr(rr, ...tr)
-         }
- 
-         function jr(rr) {
-           for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
- ... (132 more removed lines; see GitHub link above)
+           metadata: DU
+         }, GU, YU), (0, qU.g)(null, null, hU, {
+           kind: "field",
+           name: "rotationSpeed",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "rotationSpeed" in UU,
+             get: UU => UU.rotationSpeed,
+             set: (UU, oU) => {
+               UU.rotationSpeed = oU
+             }
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L514-L557` → after: `L184-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L184-L194) · [Before (L514-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L514-L557)

```diff
-           Jr = new ir(3e4, 6e4);
- 
-         function Wr(rr, Lr) {
-           return rr.tenantId && !Lr.tenantId ? Object.assign(Object.assign({}, Lr), {
-             tenantId: rr.tenantId
-           }) : Lr
-         }
-         async function Pr(rr, Lr, tr, sr) {
-           return or(rr, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
-             let Kr = {},
-               Cr = {};
-             sr && ("GET" === Lr ? Cr = sr : Kr = {
-               body: JSON.stringify(sr)
-             });
-             const br = (0, pr.mb)(Object.assign({
-                 key: rr.config.apiKey
- ... (28 more removed lines; see GitHub link above)
+           metadata: DU
+         }, QU, AU), (0, qU.g)(null, null, PU, {
+           kind: "field",
+           name: "keysRotateLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysRotateLeft" in UU,
+             get: UU => UU.keysRotateLeft,
+             set: (UU, oU) => {
+               UU.keysRotateLeft = oU
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L559-L673` → after: `L196-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L196-L207) · [Before (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L559-L673)

```diff
-           } catch (Kr) {
-             if (Kr instanceof pr.j) throw Kr;
-             xr(rr, "network-request-failed", {
-               message: String(Kr)
-             })
-           }
-         }
-         async function Or(rr, Lr, tr, pr) {
-           let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-           const Kr = await Pr(rr, Lr, tr, pr, sr);
-           return "mfaPendingCredential" in Kr && xr(rr, "multi-factor-auth-required", {
-             _serverResponse: Kr
-           }), Kr
-         }
- 
-         function Ar(rr, Lr, tr, pr) {
- ... (99 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, HU, bU), (0, qU.g)(null, null, pU, {
+           kind: "field",
+           name: "keysRotateRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysRotateRight" in UU,
+             get: UU => UU.keysRotateRight,
+             set: (UU, oU) => {
+               UU.keysRotateRight = oU
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L675-L688` → after: `L209-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L209-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L209-L220) · [Before (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L675-L688)

```diff
-           }
-           schedule() {
-             let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             if (!this.isRunning) return;
-             const Lr = this.getInterval(rr);
-             this.timerId = setTimeout((async () => {
-               await this.iteration()
-             }), Lr)
-           }
-           async iteration() {
-             try {
-               await this.user.getIdToken(!0)
-             } catch (rr) {
-               return void("auth/network-request-failed" === (null === rr || void 0 === rr ? void 0 : rr.code) && this.schedule(!0))
+           },
+           metadata: DU
+         }, xU, NU), (0, qU.g)(null, null, mU, {
+           kind: "field",
+           name: "keysRotateUp",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysRotateUp" in UU,
+             get: UU => UU.keysRotateUp,
+             set: (UU, oU) => {
+               UU.keysRotateUp = oU
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L690-L706` → after: `L222-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L222-L233) · [Before (L690-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L690-L706)

```diff
-             this.schedule()
-           }
-         }
-         class zr {
-           constructor(rr, Lr) {
-             this.createdAt = rr, this.lastLoginAt = Lr, this._initializeTime()
-           }
-           _initializeTime() {
-             this.lastSignInTime = Xr(this.lastLoginAt), this.creationTime = Xr(this.createdAt)
-           }
-           _copy(rr) {
-             this.createdAt = rr.createdAt, this.lastLoginAt = rr.lastLoginAt, this._initializeTime()
-           }
-           toJSON() {
-             return {
-               createdAt: this.createdAt,
- ... (1 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, zU, vU), (0, qU.g)(null, null, CU, {
+           kind: "field",
+           name: "keysRotateDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysRotateDown" in UU,
+             get: UU => UU.keysRotateDown,
+             set: (UU, oU) => {
+               UU.keysRotateDown = oU
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L708-L732` → after: `L235-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L235-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L235-L304) · [Before (L708-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L708-L732)

```diff
-           }
-         }
-         async function Ur(rr) {
-           var Lr;
-           const tr = rr.auth,
-             pr = await rr.getIdToken(),
-             sr = await Qr(rr, async function(rr, Lr) {
-               return Pr(rr, "POST", "/v1/accounts:lookup", Lr)
-             }(tr, {
-               idToken: pr
-             }));
-           fr(null === sr || void 0 === sr ? void 0 : sr.users.length, tr, "internal-error");
-           const Cr = sr.users[0];
-           rr._notifyReloadListener(Cr);
-           const br = (null === (Lr = Cr.providerUserInfo) || void 0 === Lr ? void 0 : Lr.length) ? Cr.providerUserInfo.map((rr => {
-             var {
- ... (9 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, tU, gU), DU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: DU
+         })
+       })(), UU
+     })();
+     kU.b.FreeCameraKeyboardMoveInput = nU;
+     var TU = yU(40003),
+       hU = yU(43555);
+     let PU = (() => {
+       var UU;
+       let oU, yU, DU = [],
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L734-L832` → after: `L306-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L306-L319) · [Before (L734-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L734-L832)

```diff
-           })) : [];
-           const kr = (Sr = rr.providerData, Rr = br, [...Sr.filter((rr => !Rr.some((Lr => Lr.providerId === rr.providerId)))), ...Rr]);
-           var Sr, Rr;
-           const Nr = rr.isAnonymous,
-             yr = !(rr.email && Cr.passwordHash) && !(null === kr || void 0 === kr ? void 0 : kr.length),
-             qr = !!Nr && yr,
-             Br = {
-               uid: Cr.localId,
-               displayName: Cr.displayName || null,
-               photoURL: Cr.photoUrl || null,
-               email: Cr.email || null,
-               emailVerified: Cr.emailVerified || !1,
-               phoneNumber: Cr.phoneNumber || null,
-               tenantId: Cr.tenantId || null,
-               providerData: kr,
-               metadata: new zr(Cr.createdAt, Cr.lastLoginAt),
- ... (83 more removed lines; see GitHub link above)
+           }), this._onMouseMove = yU => {
+             if (!oU.isPointerLock) return;
+             const qU = this.camera._calculateHandednessMultiplier();
+             this._applyPointerRotation(yU.movementX * qU, yU.movementY * qU), this._previousPosition = null, UU || yU.preventDefault()
+           }, this._observer = this.camera.iW()._inputManager._addCameraPointerObserver(this._pointerInput, hU.b.POINTERDOWN | hU.b.POINTERUP | hU.b.POINTERMOVE), yU && (this._contextMenuBind = UU => this.onContextMenu(UU), yU.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+         }
+         onContextMenu(UU) {
+           UU.preventDefault()
+         }
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.iW()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const UU = this.camera.Ep().getInputElement();
+               UU && UU.removeEventListener("contextmenu", this._contextMenuBind)
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L834-L1131` → after: `L321-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L321-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L321-L537) · [Before (L834-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L834-L1131)

```diff
-           }
-           _assign(rr) {
-             this.accessToken = rr.accessToken, this.refreshToken = rr.refreshToken, this.expirationTime = rr.expirationTime
-           }
-           _clone() {
-             return Object.assign(new LL, this.toJSON())
-           }
-           _performRefresh() {
-             return ur("not implemented")
-           }
-         }
- 
-         function tL(rr, Lr) {
-           fr("string" === typeof rr || "undefined" === typeof rr, "internal-error", {
-             appName: Lr
-           })
- ... (282 more removed lines; see GitHub link above)
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
+           }
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const ZU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], (0, qU.g)(null, null, oU, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+ ... (201 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1133-L1134` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L539-L540) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1133-L1134)

```diff
-             case "Browser":
-               Lr = RL((0, pr.P)());
+             case CU.MoveRelative:
+               qU = this._moveRelative;
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1136-L1137` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L542-L543) · [Before (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1136-L1137)

```diff
-             case "Worker":
-               Lr = `${RL((0,pr.P)())}-${rr}`;
+             case CU.RotateRelative:
+               qU = this._rotateRelative;
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1139-L1182` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L545-L546) · [Before (L1139-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1139-L1182)

```diff
-             default:
-               Lr = rr
-           }
-           const Kr = tr.length ? tr.join(",") : "FirebaseCore-web";
-           return `${Lr}/JsCore/${sr.e}/${Kr}`
-         }
-         async function jL(rr, Lr) {
-           return Pr(rr, "GET", "/v2/recaptchaConfig", Wr(rr, Lr))
-         }
- 
-         function gL(rr) {
-           return void 0 !== rr && void 0 !== rr.getResponse
-         }
- 
-         function cL(rr) {
-           return void 0 !== rr && void 0 !== rr.enterprise
- ... (28 more removed lines; see GitHub link above)
+             case CU.MoveScene:
+               qU = this._moveScene
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1184-L1198` → after: `L548-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L548-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L548-L569) · [Before (L1184-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1184-L1198)

```diff
-           async verify() {
-             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function tr(Lr, tr, pr) {
-               const sr = window.grecaptcha;
-               cL(sr) ? sr.enterprise.ready((() => {
-                 sr.enterprise.execute(Lr, {
-                   action: rr
-                 }).then((rr => {
-                   tr(rr)
-                 })).catch((() => {
-                   tr("NO_RECAPTCHA")
-                 }))
-               })) : pr(Error("No reCAPTCHA enterprise script loaded."))
+           switch (yU) {
+             case 0:
+               qU.set(UU, 0, 0);
+               break;
+             case 1:
+               qU.set(0, UU, 0);
+               break;
+             case 2:
+               qU.set(0, 0, UU)
+           }
+         }
+       }, (() => {
+         const DU = "function" === typeof Symbol && Symbol.metadata ? Object.create(PU[Symbol.metadata] ?? null) : void 0;
+         oU = [(0, RU.L)()], yU = [(0, RU.L)()], VU = [(0, RU.L)()], kU = [(0, RU.L)()], MU = [(0, RU.L)()], ZU = [(0, RU.L)()], nU = [(0, RU.L)()], TU = [(0, RU.L)()], hU = [(0, RU.L)()], (0, qU.g)(UU, null, oU, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1200-L1271` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L571-L581) · [Before (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1200-L1271)

```diff
-             return new Promise(((rr, pr) => {
-               (async function(rr) {
-                 if (!Lr) {
-                   if (null == rr.tenantId && null != rr._agentRecaptchaConfig) return rr._agentRecaptchaConfig.siteKey;
-                   if (null != rr.tenantId && void 0 !== rr._tenantRecaptchaConfigs[rr.tenantId]) return rr._tenantRecaptchaConfigs[rr.tenantId].siteKey
-                 }
-                 return new Promise((async (Lr, tr) => {
-                   jL(rr, {
-                     clientType: "CLIENT_TYPE_WEB",
-                     version: "RECAPTCHA_ENTERPRISE"
-                   }).then((pr => {
-                     if (void 0 !== pr.recaptchaKey) {
-                       const tr = new lL(pr);
-                       return null == rr.tenantId ? rr._agentRecaptchaConfig = tr : rr._tenantRecaptchaConfigs[rr.tenantId] = tr, Lr(tr.siteKey)
-                     }
-                     tr(new Error("recaptcha Enterprise site key undefined"))
- ... (56 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, yU, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYMoveRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelYMoveRelative = oU
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1273-L1286` → after: `L583-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L583-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L583-L593) · [Before (L1273-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1273-L1286)

```diff
-           }
-           async runMiddleware(rr) {
-             if (this.auth.currentUser === rr) return;
-             const Lr = [];
-             try {
-               for (const tr of this.queue) await tr(rr), tr.onAbort && Lr.push(tr.onAbort)
-             } catch (tr) {
-               Lr.reverse();
-               for (const rr of Lr) try {
-                 rr()
-               } catch (pr) {}
-               throw this.auth._errorFactory.create("login-blocked", {
-                 originalMessage: null === tr || void 0 === tr ? void 0 : tr.message
-               })
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, VU, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZMoveRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelZMoveRelative = oU
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1288-L1322` → after: `L595-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L595-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L595-L605) · [Before (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1288-L1322)

```diff
-           }
-         }
-         class FL {
-           constructor(rr, Lr, tr, pr) {
-             this.app = rr, this.heartbeatServiceProvider = Lr, this.appCheckServiceProvider = tr, this.config = pr, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new nL(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = rr.name, this.clientVersion = pr.sdkClientVersion
-           }
-           _initializeWithPersistence(rr, Lr) {
-             return Lr && (this._popupRedirectResolver = KL(Lr)), this._initializationPromise = this.queue((async () => {
-               var tr, pr;
-               if (!this._deleted && (this.persistenceManager = await SL.create(this, rr), !this._deleted)) {
-                 if (null === (tr = this._popupRedirectResolver) || void 0 === tr ? void 0 : tr._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (sr) {}
-                 await this.initializeCurrentUser(Lr), this.lastNotifiedUid = (null === (pr = this.currentUser) || void 0 === pr ? void 0 : pr.uid) || null, this._deleted || (this._isInitialized = !0)
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, kU, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXRotateRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelXRotateRelative = oU
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1324-L1331` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L607-L617) · [Before (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1324-L1331)

```diff
-             if (!pr) return this.directlySetCurrentUser(null);
-             if (!pr._redirectEventId) {
-               if (sr) try {
-                 await this.beforeStateQueue.runMiddleware(pr)
-               } catch (Kr) {
-                 pr = tr, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Kr)))
-               }
-               return pr ? this.reloadAndSetCurrentUserOrClear(pr) : this.directlySetCurrentUser(null)
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, MU, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYRotateRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelYRotateRelative = oU
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L1333-L1340` → after: `L619-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/319.js#L619-L629) · [Before (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/319.js#L1333-L1340)

```diff
-             return fr(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === pr._redirectEventId ? this.directlySetCurrentUser(pr) : this.reloadAndSetCurrentUserOrClear(pr … [truncated]
-           }
-           async tryRedirectSignIn(rr) {
-             let Lr = null;
-             try {
-               Lr = await this._popupRedirectResolver._completeRedirectFn(this, rr, !0)
-             } catch (tr) {
-               await this._setRedirectUser(null)
+           },
+           metadata: DU
+         }, null, pU), (0, qU.g)(UU, null, ZU, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZRotateRelative" in UU,
+             set: (UU, oU) => {
+               UU.wheelZRotateRelative = oU
```
