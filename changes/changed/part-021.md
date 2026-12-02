# Changed — Bundle Modifications Report (Part 021 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `21 / 79` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (486 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 416. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3640-L3683` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4095) · [Before (L3640-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3640-L3683)

```diff
-           this._processFinalCode = rr.processFinalCode ?? null, this._processCodeAfterIncludes = rr.processCodeAfterIncludes ?? void 0, ar = rr.extraInitializationsAsync, Zr = rr.existingPipelineContext
-         } else this._engine = Kr, this.defines = null == br ? "" : br, this._uniformsNames = tr.concat(sr), this._samplerList = sr ? sr.slice() : [], this._attributesNames = Lr, this._uniformBuffersNamesList = [], this._shaderLanguage = Br, this.onError = Nr, this.onCompiled = Rr … [truncated]
-         "WEBGL2" === this._engine.shaderPlatformName && (Zr = (0, Cr.l)(er, this._engine._gl) ?? Zr), this._attributeLocationByName = {}, this.uniqueId = kr._UniqueIdSeed++, Zr ? (this._pipelineContext = Zr, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
-           const Lr = rr?.message ?? String(rr),
-             tr = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Lr}`);
-           rr && "string" === typeof rr.stack && (tr.stack = `${tr.message}\nCaused by: ${rr.stack}`), this._processCompilationErrors(tr)
-         })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
-           this._onReleaseEffectsObserver = null, this.fn || this.dispose(!0)
-         }))
-       }
-       async _processShaderCodeAsync() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           pr = arguments.length > 3 ? arguments[3] : void 0;
-         pr && await pr(), this._processingContext = tr || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
- ... (28 more removed lines; see GitHub link above)
+           UU.useRampGradients = oU.useRampGradients
```

#### 417. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3685-L3780` → after: `L4097-L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4097-L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4097-L4105) · [Before (L3685-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3685-L3780)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.fn || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       zB() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(rr) {
-         return this._attributes[rr]
-       }
- ... (80 more removed lines; see GitHub link above)
+         const DU = oU.getColorRemapGradients();
+         if (DU) {
+           UU.colorRemapGradients = [];
+           for (const oU of DU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.colorRemapGradients.push(yU)
```

#### 418. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3783-L3798` → after: `L4108-L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4108-L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4108-L4116) · [Before (L3783-L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3783-L3798)

```diff
-       }
-       _rebuildProgram(rr, Lr, tr, pr) {
-         this._isReady = !1, this._vertexSourceCodeOverride = rr, this._fragmentSourceCodeOverride = Lr, this.onError = (rr, Lr) => {
-           pr && pr(Lr)
-         }, this.onCompiled = () => {
-           const rr = this.zB().scenes;
-           if (rr)
-             for (let Lr = 0; Lr < rr.length; Lr++) rr[Lr].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(tr)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(rr) {
-         if (this._pipelineContext = rr, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let Lr = 0; Lr < this._attributesNames.length; Lr++) {
-             const rr = this._attributesNames[Lr];
-             this._attributeLocationByName[rr] = this._attributes[Lr]
+         const VU = oU.getAlphaRemapGradients();
+         if (VU) {
+           UU.alphaRemapGradients = [];
+           for (const oU of VU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.alphaRemapGradients.push(yU)
```

#### 419. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3831-L3840` → after: `L4119-L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4119-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4119-L4127) · [Before (L3831-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3831-L3840)

```diff
-       }
-       _getShaderCodeAndErrorLine(rr, Lr, tr) {
-         const pr = tr ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let sr = null;
-         if (Lr && rr) {
-           const Kr = Lr.match(pr);
-           if (Kr && 2 === Kr.length) {
-             const Lr = parseInt(Kr[1]),
-               pr = rr.split("\n", -1);
-             pr.length >= Lr && (sr = `Offending line [${Lr}] in ${tr?"fragment":"vertex"} code: ${pr[Lr-1]}`)
+         const kU = oU.getSizeGradients();
+         if (kU) {
+           UU.sizeGradients = [];
+           for (const oU of kU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.sizeGradients.push(yU)
```

#### 420. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3843-L3853` → after: `L4130-L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4130-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4130-L4139) · [Before (L3843-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3843-L3853)

```diff
-         return [rr, sr]
-       }
-       _processCompilationErrors(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof rr?.stack ? rr.stack : rr?.message ?? String(rr);
-         const tr = this._attributesNames,
-           pr = this._fallbacks;
-         if (sr.b.Error("Unable to compile effect:"), sr.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sr.b.Error(`Attributes: ${tr.join(" ")}`), sr.b.Error("Defines:\n" + this.defines), kr.LogShaderCodeOnCompilationError) {
-           let rr, Lr = null,
-             tr = null;
-           this._pipelineContext?._getVertexShaderCode() && ([rr, Lr] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), rr && (sr.b.Error("Vertex code:"), sr.b.Error(rr))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
+         const MU = oU.getAngularSpeedGradients();
+         if (MU) {
+           UU.angularSpeedGradients = [];
+           for (const oU of MU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.angularSpeedGradients.push(yU)
+           }
```

#### 421. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3855-L3879` → after: `L4141-L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4141-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4141-L4149) · [Before (L3855-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3855-L3879)

```diff
-         sr.b.Error("Error: " + this._compilationError);
-         const Kr = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
-             errors: this._compilationError
-           })
-         };
-         Lr && (this._pipelineContext = Lr, this._isReady = !0, Kr()), pr ? (this._pipelineContext = null, pr.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sr.b.Error("Trying next fallback."), this.defines = pr.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
-       }
-       get isSupported() {
-         return "" === this._compilationError
-       }
-       _bindTexture(rr, Lr) {
-         this._engine._bindTexture(this._samplers[rr], Lr, rr)
-       }
-       setTexture(rr, Lr) {
- ... (9 more removed lines; see GitHub link above)
+         const ZU = oU.getVelocityGradients();
+         if (ZU) {
+           UU.velocityGradients = [];
+           for (const oU of ZU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.velocityGradients.push(yU)
```

#### 422. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3884-L3945` → after: `L4152-L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4152-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4152-L4208) · [Before (L3884-L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3884-L3945)

```diff
-         this._engine.setTextureArray(this._samplers[rr], this._uniforms[rr], Lr, rr)
-       }
-       bindUniformBuffer(rr, Lr) {
-         const tr = this._uniformBuffersNames[Lr];
-         void 0 === tr || kr._BaseCache[tr] === rr && this._engine._features.useUBOBindingCache || (kr._BaseCache[tr] = rr, this._engine.bindUniformBufferBase(rr, tr, Lr))
-       }
-       bindUniformBlock(rr, Lr) {
-         this._engine.bindUniformBlock(this._pipelineContext, rr, Lr)
-       }
-       setInt(rr, Lr) {
-         return this._pipelineContext.setInt(rr, Lr), this
-       }
-       setInt2(rr, Lr, tr) {
-         return this._pipelineContext.setInt2(rr, Lr, tr), this
-       }
-       setInt3(rr, Lr, tr, pr) {
- ... (46 more removed lines; see GitHub link above)
+         const nU = oU.getDragGradients();
+         if (nU) {
+           UU.dragGradients = [];
+           for (const oU of nU) {
+             const yU = {
+               gradient: oU.gradient,
+               factor1: oU.factor1
+             };
+             void 0 !== oU.factor2 ? yU.factor2 = oU.factor2 : yU.factor2 = oU.factor1, UU.dragGradients.push(yU)
+           }
+         }
+         const TU = oU.getEmitRateGradients();
+         if (TU) {
+           UU.emitRateGradients = [];
+           for (const oU of TU) {
+             const yU = {
+ ... (41 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3947-L3948` → after: `L4210-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4210-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4210-L4227) · [Before (L3947-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3947-L3948)

```diff
-       setFloatArray3(rr, Lr) {
-         return this._pipelineContext.setArray3(rr, Lr), this
+       clone(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const qU = {
+           ...this._customWrappers
+         };
+         let RU = null;
+         const DU = this._engine;
+         if ((0, zU.c)(DU.createEffectForParticles) && null != this.customShader) {
+           RU = this.customShader;
+           const UU = RU.shaderOptions.defines.length > 0 ? RU.shaderOptions.defines.join("\n") : "",
+             oU = DU.createEffectForParticles(RU.shaderPath.fragmentElement, RU.shaderOptions.uniforms, RU.shaderOptions.samplers, UU);
+           qU[0] ? qU[0].effect = oU : this.setCustomEffect(oU, 0)
+         }
+         const VU = this.serialize(yU),
+           kU = !1 === yU && this.particleTexture ? this.particleTexture.clone() : null;
+         kU && (VU.textureName = void 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 424. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3950-L3951` → after: `L4229-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4229-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4229-L4255) · [Before (L3950-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3950-L3951)

```diff
-       setFloatArray4(rr, Lr) {
-         return this._pipelineContext.setArray4(rr, Lr), this
+     }
+     Xo.BILLBOARDMODE_Y = 2, Xo.BILLBOARDMODE_ALL = 7, Xo.BILLBOARDMODE_STRETCHED = 8, Xo.BILLBOARDMODE_STRETCHED_LOCAL = 9;
+     let Eo = !1;
+     Eo || (Eo = !0, zo._ParseParticleSystem = Xo.Parse)
+   },
+   56077: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       SkyMaterial: () => FU,
+       _MaxColorValueForRenderTarget: () => KU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(43411),
+       VU = yU(39972),
+       kU = yU(43662),
+       MU = yU(43713),
+ ... (11 more added lines; see GitHub link above)
```

#### 425. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L3953-L3954` → after: `L4257-L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4257-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4257-L4266) · [Before (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L3953-L3954)

```diff
-       setArray(rr, Lr) {
-         return this._pipelineContext.setArray(rr, Lr), this
+     }
+ 
+     function KU(UU) {
+       switch (UU) {
+         case ZU.d.TEXTURETYPE_HALF_FLOAT:
+           return 65504;
+         case ZU.d.TEXTURETYPE_FLOAT:
+           return 3e38;
+         default:
+           return 1
```

#### 426. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4236` → after: `L4271-L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4271-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4271-L4278) · [Before (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4236)

```diff
-       let Lr, tr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er = [],
+       let oU, kU, ZU, hU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU = MU.b,
+         HU = [],
+         bU = [],
+         xU = [],
+         NU = [],
+         zU = [],
+         vU = [],
+         tU = [],
```

#### 427. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4260-L4280` → after: `L4302-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4302-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4302-L4304) · [Before (L4260-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4260-L4280)

```diff
-       return rr = class {
-         constructor() {
-           this._dirty = !0, this._tempColor = new Cr.f(0, 0, 0, 0), this._globalCurve = new Cr.f(0, 0, 0, 0), this._highlightsCurve = new Cr.f(0, 0, 0, 0), this._midtonesCurve = new Cr.f(0, 0, 0, 0), this._shadowsCurve = new Cr.f(0, 0, 0, 0), this._positiveCurve = new Cr.f(0, 0,  … [truncated]
-         }
-         get globalHue() {
-           return this._globalHue
-         }
-         set globalHue(rr) {
-           this._globalHue = rr, this._dirty = !0
-         }
-         get globalDensity() {
-           return this._globalDensity
-         }
-         set globalDensity(rr) {
-           this._globalDensity = rr, this._dirty = !0
-         }
- ... (5 more removed lines; see GitHub link above)
+       return UU = class extends AU {
+         constructor(UU, oU) {
+           super(UU, oU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, qU.j)(this, HU, 1), this.turbidity = ((0, qU.j)(this, bU), (0, qU.j)(this, xU, 10)), this.rayleigh = ((0, qU.j)(this, NU), (0, qU.j)(this, zU, 2)), this.mieCoeff … [truncated]
```

#### 428. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4282-L4283` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4306-L4307) · [Before (L4282-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4282-L4283)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         needAlphaBlending() {
+           return this.alpha < 1
```

#### 429. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4285-L4343` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4309-L4310) · [Before (L4285-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4285-L4343)

```diff
-         set globalExposure(rr) {
-           this._globalExposure = rr, this._dirty = !0
-         }
-         get highlightsHue() {
-           return this._highlightsHue
-         }
-         set highlightsHue(rr) {
-           this._highlightsHue = rr, this._dirty = !0
-         }
-         get highlightsDensity() {
-           return this._highlightsDensity
-         }
-         set highlightsDensity(rr) {
-           this._highlightsDensity = rr, this._dirty = !0
-         }
-         get highlightsSaturation() {
- ... (43 more removed lines; see GitHub link above)
+         needAlphaTesting() {
+           return !1
```

#### 430. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4345-L4346` → after: `L4312-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4312-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4312-L4368) · [Before (L4345-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4345-L4346)

```diff
-         set shadowsDensity(rr) {
-           this._shadowsDensity = rr, this._dirty = !0
+         getAlphaTestTexture() {
+           return null
+         }
+         isReadyForSubMesh(oU, yU) {
+           const qU = yU._drawWrapper;
+           if (this.isFrozen && qU.effect && qU._wasPreviouslyReady) return !0;
+           yU.materialDefines || (yU.materialDefines = new wU);
+           const RU = yU.materialDefines,
+             DU = this.iW();
+           if (this._isReadyForSubMesh(yU)) return !0;
+           if ((0, CU.bb)(oU, DU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, RU, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, CU.Q)(oU, RU, !0, !1), RU.IMAGEPROCESSINGPOSTPROCESS !== DU.imageProcessingConfiguration.applyByPostProcess && RU.mar … [truncated]
+             RU.markAsProcessed(), DU.resetCachedMaterial();
+             const oU = new pU.e;
+             RU.FOG && oU.addFallback(1, "FOG"), RU.IMAGEPROCESSINGPOSTPROCESS = DU.imageProcessingConfiguration.applyByPostProcess, RU.DITHER = this.dithering, RU.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
+             const qU = [nU.d.PositionKind];
+             RU.VERTEXCOLOR && qU.push(nU.d.ColorKind);
+ ... (41 more added lines; see GitHub link above)
```

#### 431. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4348-L4349` → after: `L4370-L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4370-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4370-L4371) · [Before (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4348-L4349)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getAnimatables() {
+           return []
```

#### 432. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4351-L4352` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4373-L4374) · [Before (L4351-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4351-L4352)

```diff
-         set shadowsSaturation(rr) {
-           this._shadowsSaturation = rr, this._dirty = !0
+         dispose(UU) {
+           super.dispose(UU)
```

#### 433. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4354-L4355` → after: `L4376-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4376-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4376-L4377) · [Before (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4354-L4355)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+         clone(oU) {
+           return DU.c.Clone((() => new UU(oU, this.iW())), this)
```

#### 434. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4357-L4358` → after: `L4379-L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4379-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4379-L4381) · [Before (L4357-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4357-L4358)

```diff
-         set shadowsExposure(rr) {
-           this._shadowsExposure = rr, this._dirty = !0
+         serialize() {
+           const UU = super.serialize();
+           return UU.customType = "BABYLON.SkyMaterial", UU
```

#### 435. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4361-L4406` → after: `L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4384) · [Before (L4361-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4361-L4406)

```diff
-           return "ColorCurves"
-         }
-         _getColorGradingDataToRef(Lr, tr, pr, sr, Kr) {
-           null != Lr && (Lr = rr._Clamp(Lr, 0, 360), tr = rr._Clamp(tr, -100, 100), pr = rr._Clamp(pr, -100, 100), sr = rr._Clamp(sr, -100, 100), tr = rr._ApplyColorGradingSliderNonlinear(tr), tr *= .5, sr = rr._ApplyColorGradingSliderNonlinear(sr), tr < 0 && (tr *= -1, Lr = (Lr  … [truncated]
-         }
-         static _ApplyColorGradingSliderNonlinear(rr) {
-           rr /= 100;
-           let Lr = Math.abs(rr);
-           return Lr = Math.pow(Lr, 2), rr < 0 && (Lr *= -1), Lr *= 100, Lr
-         }
-         static _FromHSBToRef(Lr, tr, pr, sr) {
-           let Kr = rr._Clamp(Lr, 0, 360);
-           const Cr = rr._Clamp(tr / 100, 0, 1),
-             br = rr._Clamp(pr / 100, 0, 1);
-           if (0 === Cr) sr.r = br, sr.g = br, sr.b = br;
-           else {
- ... (30 more removed lines; see GitHub link above)
+           return "SkyMaterial"
```

#### 436. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4408-L4418` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4386-L4387) · [Before (L4408-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4408-L4418)

```diff
-         clone() {
-           return jr.e.Clone((() => new rr), this)
-         }
-         serialize() {
-           return jr.e.Serialize(this)
-         }
-         _bind(rr) {
-           let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
+         static Parse(oU, yU, qU) {
+           return DU.c.Parse((() => new UU(oU.name, yU)), oU, yU, qU)
```

#### 437. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4421-L4422` → after: `L4390-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4390-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4390-L4430) · [Before (L4421-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4421-L4422)

```diff
-         const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
+         const yU = "function" === typeof Symbol && Symbol.metadata ? Object.create(AU[Symbol.metadata] ?? null) : void 0;
+         oU = [(0, RU.L)()], kU = [(0, RU.L)()], ZU = [(0, RU.L)()], hU = [(0, RU.L)()], FU = [(0, RU.L)()], eU = [(0, RU.L)()], lU = [(0, RU.L)()], sU = [(0, RU.L)()], rU = [(0, RU.J)()], aU = [(0, RU.L)()], OU = [(0, RU.J)()], JU = [(0, RU.J)()], GU = [(0, RU.L)()], YU = [(0, RU … [truncated]
+           kind: "field",
+           name: "luminance",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "luminance" in UU,
+             get: UU => UU.luminance,
+             set: (UU, oU) => {
+               UU.luminance = oU
+             }
+           },
+           metadata: yU
+         }, HU, bU), (0, qU.g)(null, null, kU, {
+           kind: "field",
+ ... (25 more added lines; see GitHub link above)
```

#### 438. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4424` → after: `L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4432) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4424)

```diff
-           name: "_globalHue",
+           name: "mieCoefficient",
```

#### 439. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4428-L4429` → after: `L4436-L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4436-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4436-L4437) · [Before (L4428-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4428-L4429)

```diff
-             has: rr => "_globalHue" in rr,
-             get: rr => rr._globalHue,
+             has: UU => "mieCoefficient" in UU,
+             get: UU => UU.mieCoefficient,
```

#### 440. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4431` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4439) · [Before (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4431)

```diff
-               rr._globalHue = Lr
+               UU.mieCoefficient = oU
```

#### 441. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4435` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4443) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4435)

```diff
-         }, er, Zr), (0, pr.h)(null, null, tr, {
+         }, tU, gU), (0, qU.g)(null, null, FU, {
```

#### 442. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4437` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4445) · [Before (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4437)

```diff
-           name: "_globalDensity",
+           name: "mieDirectionalG",
```

#### 443. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4441-L4442` → after: `L4449-L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4449-L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4449-L4450) · [Before (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4441-L4442)

```diff
-             has: rr => "_globalDensity" in rr,
-             get: rr => rr._globalDensity,
+             has: UU => "mieDirectionalG" in UU,
+             get: UU => UU.mieDirectionalG,
```

#### 444. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4444` → after: `L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4452) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4444)

```diff
-               rr._globalDensity = Lr
+               UU.mieDirectionalG = oU
```

#### 445. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4448` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4456) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4448)

```diff
-         }, vr, wr), (0, pr.h)(null, null, Kr, {
+         }, LU, IU), (0, qU.g)(null, null, eU, {
```

#### 446. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4450` → after: `L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4458) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4450)

```diff
-           name: "_globalSaturation",
+           name: "distance",
```

#### 447. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4454-L4455` → after: `L4462-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4462-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4462-L4463) · [Before (L4454-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4454-L4455)

```diff
-             has: rr => "_globalSaturation" in rr,
-             get: rr => rr._globalSaturation,
+             has: UU => "distance" in UU,
+             get: UU => UU.distance,
```

#### 448. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4457` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4465) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4457)

```diff
-               rr._globalSaturation = Lr
+               UU.distance = oU
```

#### 449. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4461` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4469) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4461)

```diff
-         }, xr, cr), (0, pr.h)(null, null, br, {
+         }, BU, jU), (0, qU.g)(null, null, lU, {
```

#### 450. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4463` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4471) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4463)

```diff
-           name: "_globalExposure",
+           name: "inclination",
```

#### 451. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4467-L4468` → after: `L4475-L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4475-L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4475-L4476) · [Before (L4467-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4467-L4468)

```diff
-             has: rr => "_globalExposure" in rr,
-             get: rr => rr._globalExposure,
+             has: UU => "inclination" in UU,
+             get: UU => UU.inclination,
```

#### 452. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4470` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4478) · [Before (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4470)

```diff
-               rr._globalExposure = Lr
+               UU.inclination = oU
```

#### 453. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4474` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4482) · [Before (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4474)

```diff
-         }, lr, fr), (0, pr.h)(null, null, kr, {
+         }, SU, dU), (0, qU.g)(null, null, sU, {
```

#### 454. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4476` → after: `L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4484) · [Before (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4476)

```diff
-           name: "_highlightsHue",
+           name: "azimuth",
```

#### 455. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4480-L4481` → after: `L4488-L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4488-L4489) · [Before (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4480-L4481)

```diff
-             has: rr => "_highlightsHue" in rr,
-             get: rr => rr._highlightsHue,
+             has: UU => "azimuth" in UU,
+             get: UU => UU.azimuth,
```

#### 456. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4483` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4491) · [Before (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4483)

```diff
-               rr._highlightsHue = Lr
+               UU.azimuth = oU
```

#### 457. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4487` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4495) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4487)

```diff
-         }, ur, Hr), (0, pr.h)(null, null, Sr, {
+         }, uU, XU), (0, qU.g)(null, null, rU, {
```

#### 458. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4489` → after: `L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4497) · [Before (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4489)

```diff
-           name: "_highlightsDensity",
+           name: "sunPosition",
```

#### 459. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4493-L4494` → after: `L4501-L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4501-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4501-L4502) · [Before (L4493-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4493-L4494)

```diff
-             has: rr => "_highlightsDensity" in rr,
-             get: rr => rr._highlightsDensity,
+             has: UU => "sunPosition" in UU,
+             get: UU => UU.sunPosition,
```

#### 460. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4496` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4504) · [Before (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4496)

```diff
-               rr._highlightsDensity = Lr
+               UU.sunPosition = oU
```

#### 461. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4500` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4508) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4500)

```diff
-         }, Er, Yr), (0, pr.h)(null, null, Rr, {
+         }, EU, WU), (0, qU.g)(null, null, aU, {
```

#### 462. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4502` → after: `L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4510) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4502)

```diff
-           name: "_highlightsSaturation",
+           name: "useSunPosition",
```

#### 463. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4506-L4507` → after: `L4514-L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4514-L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4514-L4515) · [Before (L4506-L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4506-L4507)

```diff
-             has: rr => "_highlightsSaturation" in rr,
-             get: rr => rr._highlightsSaturation,
+             has: UU => "useSunPosition" in UU,
+             get: UU => UU.useSunPosition,
```

#### 464. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4509` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4517) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4509)

```diff
-               rr._highlightsSaturation = Lr
+               UU.useSunPosition = oU
```

#### 465. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4513` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4521) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4513)

```diff
-         }, Fr, ir), (0, pr.h)(null, null, Nr, {
+         }, cU, iU), (0, qU.g)(null, null, OU, {
```

#### 466. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4515` → after: `L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4523) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4515)

```diff
-           name: "_highlightsExposure",
+           name: "cameraOffset",
```

#### 467. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4519-L4520` → after: `L4527-L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4527-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4527-L4528) · [Before (L4519-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4519-L4520)

```diff
-             has: rr => "_highlightsExposure" in rr,
-             get: rr => rr._highlightsExposure,
+             has: UU => "cameraOffset" in UU,
+             get: UU => UU.cameraOffset,
```

#### 468. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4522` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4530) · [Before (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4522)

```diff
-               rr._highlightsExposure = Lr
+               UU.cameraOffset = oU
```

#### 469. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4526` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4534) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4526)

```diff
-         }, nr, Dr), (0, pr.h)(null, null, yr, {
+         }, fU, Uo), (0, qU.g)(null, null, JU, {
```

#### 470. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4528` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4536) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4528)

```diff
-           name: "_midtonesHue",
+           name: "up",
```

#### 471. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4532-L4533` → after: `L4540-L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4540-L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4540-L4541) · [Before (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4532-L4533)

```diff
-             has: rr => "_midtonesHue" in rr,
-             get: rr => rr._midtonesHue,
+             has: UU => "up" in UU,
+             get: UU => UU.up,
```

#### 472. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4535` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4543) · [Before (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4535)

```diff
-               rr._midtonesHue = Lr
+               UU.up = oU
```

#### 473. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4539` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4547) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4539)

```diff
-         }, Tr, Jr), (0, pr.h)(null, null, qr, {
+         }, oo, yo), (0, qU.g)(null, null, GU, {
```

#### 474. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4541` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4549) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4541)

```diff
-           name: "_midtonesDensity",
+           name: "dithering",
```

#### 475. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4545-L4546` → after: `L4553-L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4553-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4553-L4554) · [Before (L4545-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4545-L4546)

```diff
-             has: rr => "_midtonesDensity" in rr,
-             get: rr => rr._midtonesDensity,
+             has: UU => "dithering" in UU,
+             get: UU => UU.dithering,
```

#### 476. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4548` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4556) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4548)

```diff
-               rr._midtonesDensity = Lr
+               UU.dithering = oU
```

#### 477. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4552` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4560) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4552)

```diff
-         }, Wr, Pr), (0, pr.h)(null, null, Br, {
+         }, qo, Ro), (0, qU.g)(null, null, YU, {
```

#### 478. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4554` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4562) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4554)

```diff
-           name: "_midtonesSaturation",
+           name: "rawHdrOutput",
```

#### 479. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4558-L4559` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4566-L4567) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4558-L4559)

```diff
-             has: rr => "_midtonesSaturation" in rr,
-             get: rr => rr._midtonesSaturation,
+             has: UU => "rawHdrOutput" in UU,
+             get: UU => UU.rawHdrOutput,
```

#### 480. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4561` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4569) · [Before (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4561)

```diff
-               rr._midtonesSaturation = Lr
+               UU.rawHdrOutput = oU
```

#### 481. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4565` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4573) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4565)

```diff
-         }, or, Or), (0, pr.h)(null, null, ar, {
+         }, Do, Vo), (0, qU.g)(null, null, QU, {
```

#### 482. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4567` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4575) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4567)

```diff
-           name: "_midtonesExposure",
+           name: "cloudiness",
```

#### 483. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4571-L4572` → after: `L4579-L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4579-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4579-L4580) · [Before (L4571-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4571-L4572)

```diff
-             has: rr => "_midtonesExposure" in rr,
-             get: rr => rr._midtonesExposure,
+             has: UU => "cloudiness" in UU,
+             get: UU => UU.cloudiness,
```

#### 484. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4574` → after: `L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4582) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4574)

```diff
-               rr._midtonesExposure = Lr
+               UU.cloudiness = oU
```

#### 485. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4584` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4592) · [Before (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4584)

```diff
-       })(), rr.PrepareUniforms = gr.b, rr
+       })(), UU._ShaderLoader = new PU.e((() => [yU.e(680).then((() => yU(66836))), yU.e(673).then((() => yU(66840)))]), (() => [yU.e(697).then((() => yU(66849))), yU.e(691).then((() => yU(66857)))])), UU
```

#### 486. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4586-L9692` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4594) · [Before (L4586-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4586-L9692)

```diff
- 
-     function lr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
-         pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
-       rr._bind(Lr, tr, pr, sr)
-     }
-     var fr = tr(42704),
-       ur = tr(42897),
-       Hr = tr(39332);
-     let Er = (() => {
-         var rr;
-         let Lr, tr, Sr, qr, Br, ar, Zr, gr, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr = [],
-           Qr = [],
-           Vr = [],
-           zr = [],
- ... (5091 more removed lines; see GitHub link above)
+     (0, hU.e)("BABYLON.SkyMaterial", FU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302, 687];
+ export const ids = [302];
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   42634: (rr, Lr, tr) => {
+   44455: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L6)

```diff
-       b: () => pr
+       c: () => VU,
+       e: () => nU,
+       g: () => ZU
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L19` → after: `L10-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L10-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L10-L294) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L8-L19)

```diff
-     class pr {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
-       }
-     }
-     pr.ShadersRepository = "src/Shaders/", pr.ShadersStore = {}, pr.IncludesShadersStore = {}, pr.ShadersRepositoryWGSL = "src/ShadersWGSL/", pr.ShadersStoreWGSL = {}, pr.IncludesShadersStoreWGSL = {}
+     var qU, RU = yU(40012),
+       DU = yU(39975);
+     ! function(UU) {
+       UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
+     }(qU || (qU = {}));
+     class VU {
+       static Interpolate(UU, oU, yU, qU, RU) {
+         if (0 === UU) return 0;
+         const DU = 1 - 3 * qU + 3 * oU,
+           VU = 3 * qU - 6 * oU,
+           kU = 3 * oU;
+         let MU = UU;
+         for (let ZU = 0; ZU < 5; ZU++) {
+           const oU = MU * MU;
+           MU -= (DU * (oU * MU) + VU * oU + kU * MU - UU) * (1 / (3 * DU * oU + 2 * VU * MU + kU)), MU = Math.min(1, Math.max(0, MU))
+         }
+ ... (269 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L21-L23` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L296-L298) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L21-L23)

```diff
-   65512: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       postprocessVertexShader: () => Cr
+   41678: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L25-L32` → after: `L300-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L300-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/302.js#L300-L408) · [Before (L25-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/302.js#L25-L32)

```diff
-     var pr = tr(42634);
-     const sr = "postprocessVertexShader",
-       Kr = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
+     class DU {
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L15` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L4-L17) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L4-L15)

```diff
-   42830: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => yr,
-       g: () => Nr,
-       k: () => kr,
-       n: () => qr,
-       o: () => Sr,
-       s: () => br,
-       v: () => Rr
-     });
-     var pr = tr(41029),
-       sr = tr(42839);
+   41808: (UU, oU, yU) => {
+     var qU = {
+       "./cape_cow_cream.png": 30059,
+       "./cape_cow_normal.png": 30063,
+       "./cape_creator_level1.png": 30069,
+       "./cape_creator_level2.png": 30075,
+       "./cape_creator_level3.png": 30080,
+       "./cape_none.png": 30085,
+       "./cape_pig.png": 30087,
+       "./cape_sheep.png": 30091,
+       "./cape_super.png": 30097,
+       "./cape_super_inverted.png": 30102,
+       "./cape_youtuber.png": 30108
+     };
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L17-L45` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L19-L21) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L17-L45)

```diff
-     function Kr(rr, Lr, tr, pr) {
-       switch (Lr) {
-         case 5120: {
-           let Lr = rr.getInt8(tr);
-           return pr && (Lr = Math.max(Lr / 127, -1)), Lr
-         }
-         case 5121: {
-           let Lr = rr.getUint8(tr);
-           return pr && (Lr /= 255), Lr
-         }
-         case 5122: {
-           let Lr = rr.getInt16(tr, !0);
-           return pr && (Lr = Math.max(Lr / 32767, -1)), Lr
-         }
-         case 5123: {
-           let Lr = rr.getUint16(tr, !0);
- ... (13 more removed lines; see GitHub link above)
+     function RU(UU) {
+       var oU = DU(UU);
+       return yU(oU)
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L48-L75` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L24-L27) · [Before (L48-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L48-L75)

```diff
-     function Cr(rr, Lr, tr, pr, Kr) {
-       switch (Lr) {
-         case 5120:
-           pr && (Kr = Math.round(127 * Kr)), rr.setInt8(tr, Kr);
-           break;
-         case 5121:
-           pr && (Kr = Math.round(255 * Kr)), rr.setUint8(tr, Kr);
-           break;
-         case 5122:
-           pr && (Kr = Math.round(32767 * Kr)), rr.setInt16(tr, Kr, !0);
-           break;
-         case 5123:
-           pr && (Kr = Math.round(65535 * Kr)), rr.setUint16(tr, Kr, !0);
-           break;
-         case 5131:
-           rr.setUint16(tr, (0, sr.i)(Kr), !0);
- ... (12 more removed lines; see GitHub link above)
+     function DU(UU) {
+       if (!yU.o(qU, UU)) {
+         var oU = new Error("Cannot find module '" + UU + "'");
+         throw oU.code = "MODULE_NOT_FOUND", oU
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L80-L93` → after: `L41-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L41-L59) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L80-L93)

```diff
-       switch (rr) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${rr}'`)
+       const oU = UU.particles;
+       return {
+         opts: {
+           texture: oU.texture,
+           capacity: oU.capacity,
+           minLifeTime: oU.minLifeTime,
+           maxLifeTime: oU.maxLifeTime,
+           minSize: oU.minSize,
+           maxSize: oU.maxSize,
+           minEmitPower: oU.minEmitPower,
+           maxEmitPower: oU.maxEmitPower,
+           emitRate: oU.emitRate,
+           gravity: qU(oU.gravity),
+           dir1: qU(oU.dir1),
+           dir2: qU(oU.dir2),
+           colorGradients: oU.colorGradients,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L96-L116` → after: `L62-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L62-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L62-L217) · [Before (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L96-L116)

```diff
- 
-     function kr(rr, Lr, tr, pr, sr, kr, Sr, Rr) {
-       const Nr = new Array(pr),
-         yr = new Array(pr);
-       if (rr instanceof Array) {
-         let sr = Lr / 4;
-         const Kr = tr / 4;
-         for (let Lr = 0; Lr < kr; Lr += pr) {
-           for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] = yr[Lr] = rr[sr + Lr];
-           Rr(yr, Lr);
-           for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] !== yr[Lr] && (rr[sr + Lr] = yr[Lr]);
-           sr += Kr
-         }
-       } else {
-         const qr = ArrayBuffer.isView(rr) ? new DataView(rr.buffer, rr.byteOffset, rr.byteLength) : new DataView(rr),
-           Br = br(sr);
- ... (5 more removed lines; see GitHub link above)
+     yU.d(oU, {
+       c: () => RU
+     })
+   },
+   42159: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       h: () => qU
+     });
+     const qU = 130,
+       RU = {
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+ ... (140 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L121-L133` → after: `L240-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L240-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L240-L279) · [Before (L121-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L121-L133)

```diff
-     function Sr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
-       const Nr = Lr * br(tr),
-         yr = Sr * Lr;
-       if (5126 !== tr || Kr !== Nr) {
-         const pr = new Float32Array(yr);
-         return kr(rr, sr, Kr, Lr, tr, yr, Cr, ((rr, tr) => {
-           for (let sr = 0; sr < Lr; sr++) pr[tr + sr] = rr[sr]
-         })), pr
-       }
-       if (!(rr instanceof Array || rr instanceof Float32Array) || 0 !== sr || rr.length !== yr) {
-         if (rr instanceof Array) {
-           const Lr = sr / 4;
-           return rr.slice(Lr, Lr + yr)
+     function ZU(UU) {
+       var oU;
+       return null !== (oU = (0, qU.e)(kU, UU)) && void 0 !== oU ? oU : null
+     }
+   },
+   42153: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       e: () => ZU,
+       h: () => MU,
+       i: () => TU
+     });
+     var qU = yU(236),
+       RU = yU(3444),
+       DU = yU(42159);
+     const VU = ["hat", "head"];
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L137` → after: `L281-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L281-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L281-L293) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L135-L137)

```diff
-         if (ArrayBuffer.isView(rr)) {
-           const Lr = rr.byteOffset + sr;
-           return 0 !== (3 & Lr) && (pr.b.Warn("Float array must be aligned to 4-bytes border"), Rr = !0), Rr ? new Float32Array(rr.buffer.slice(Lr, Lr + yr * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(rr.buffer, Lr, yr)
+         this.lastFeet[0] = yU[0], this.lastFeet[1] = yU[1], this.lastFeet[2] = yU[2], this.stillS = this.speed > .3 ? 0 : this.stillS + DU;
+         const nU = this.stillS >= .6 ? "perched" : "flying";
+         "flying" === nU && "perched" === VU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += DU, VU.mode = nU;
+         const hU = Math.sin(qU),
+           PU = Math.cos(qU);
+         "perched" === nU ? (TU(ZU, yU, RU.perchOffset, hU, PU), ZU[1] += UU.headTopY - yU[1]) : (TU(ZU, yU, RU.followOffset, hU, PU), ZU[1] += MU(RU, UU.timeS));
+         const {
+           pos: pU
+         } = VU, mU = Math.hypot(ZU[0] - pU[0], ZU[1] - pU[1], ZU[2] - pU[2]);
+         if (!this.started || mU > 8 || "perched" === nU && (this.perchLocked || mU < .05)) this.perchLocked = this.started && "perched" === nU, pU[0] = ZU[0], pU[1] = ZU[1], pU[2] = ZU[2], kU[0] = kU[1] = kU[2] = 0;
+         else {
+           const UU = RU.followStiffness;
+           for (let oU = 0; oU < 3; oU++) kU[oU] += (UU * UU * (ZU[oU] - pU[oU]) - 2 * UU * kU[oU]) * DU, pU[oU] += kU[oU] * DU
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L139` → after: `L295-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L295-L297) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L139)

```diff
-         return new Float32Array(rr, sr, yr)
+         const CU = qU + RU.yawOffset;
+         var wU;
+         return this.started ? VU.yaw += ((wU = CU - VU.yaw) - 2 * Math.PI * Math.round(wU / (2 * Math.PI))) * Math.min(8 * DU, 1) : VU.yaw = CU, this.started = !0, VU.seated = "perched" === nU && this.perchLocked, VU.clip = null === (oU = RU.clips) || void 0 === oU ? void 0 : oU[ … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L141-L180` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L299-L300) · [Before (L141-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L141-L180)

```diff
-       return Rr ? rr.slice() : rr
-     }
- 
-     function Rr(rr, Lr, tr, sr, Kr, Cr, Sr) {
-       const Rr = br(tr),
-         Nr = function(rr) {
-           switch (rr) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
- ... (24 more removed lines; see GitHub link above)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L182-L193` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L302-L303) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L182-L193)

```diff
-       let qr, Br = sr;
-       ArrayBuffer.isView(rr) ? (qr = rr.buffer, Br += rr.byteOffset) : qr = rr;
-       if (Br + (Cr - 1) * Kr + Lr * Rr > qr.byteLength) throw new Error("Last accessed byte is out of bounds.");
-       const ar = Lr * Rr;
-       if (Kr < ar) throw new Error("Byte stride cannot be smaller than the component's byte size.");
-       if (Kr !== ar) {
-         const rr = new Nr(yr),
-           tr = new Uint8Array(qr, Br),
-           pr = new Uint8Array(rr.buffer),
-           sr = Lr * Rr;
-         for (let Lr = 0, br = 0, kr = 0; Lr < Cr; Lr++, br += Kr, kr += sr) pr.set(tr.subarray(br, br + sr), kr);
-         return rr
+       WU(UU) {
+         return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L198-L216` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L307-L308) · [Before (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L198-L216)

```diff
-     function Nr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
-       const Nr = Lr * br(tr),
-         yr = Sr * Lr;
-       if (Rr.length !== yr) throw new Error("Output length is not valid");
-       if (5126 === tr && Kr === Nr)
-         if (rr instanceof Array) {
-           const Lr = sr / 4;
-           Rr.set(rr, Lr)
-         } else if (ArrayBuffer.isView(rr)) {
-         const Lr = rr.byteOffset + sr;
-         if (0 !== (3 & Lr)) return pr.b.Warn("Float array must be aligned to 4-bytes border"), void Rr.set(new Float32Array(rr.buffer.slice(Lr, Lr + yr * Float32Array.BYTES_PER_ELEMENT)));
-         const tr = new Float32Array(rr.buffer, Lr, yr);
-         Rr.set(tr)
-       } else {
-         const Lr = new Float32Array(rr, sr, yr);
-         Rr.set(Lr)
- ... (3 more removed lines; see GitHub link above)
+     function MU(UU, oU) {
+       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * oU)
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L220-L225` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L312-L317) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L220-L225)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(rr)) {
-         for (let sr = 0; sr < Lr; sr++)
-           if (rr[tr + sr] - pr > 65535) return !0;
-         return !1
+       let yU = DU.h;
+       for (const kU of VU) {
+         const VU = UU[kU];
+         if (void 0 === VU) continue;
+         const MU = (0, qU.e)(DU.d[kU], VU);
+         void 0 !== MU && MU > yU && !nU((0, qU.e)(RU.g[kU], VU), oU) && (yU = MU)
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L227` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L319) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L227)

```diff
-       return 4 === rr.BYTES_PER_ELEMENT
+       return (yU - DU.h) / 64
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L230-L234` → after: `L322-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L322-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L322-L333) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L230-L234)

```diff
-     function qr(rr) {
-       const Lr = rr.buffer;
-       if (Lr instanceof ArrayBuffer) return rr;
-       const tr = new ArrayBuffer(rr.byteLength);
-       return new Uint8Array(tr).set(new Uint8Array(Lr, rr.byteOffset, rr.byteLength)), tr
+     function nU(UU, oU) {
+       var yU;
+       const qU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== yU ? yU : [];
+       return qU.length > 0 && qU.every((UU => {
+         var yU, qU;
+         return null !== (yU = null === (qU = UU.hideOnArmourPartsEquip) || void 0 === qU ? void 0 : qU.some(oU)) && void 0 !== yU && yU
+       }))
+     }
+ 
+     function TU(UU, oU, yU, qU, RU) {
+       const [DU, VU, kU] = yU;
+       UU[0] = oU[0] + DU * RU + kU * qU, UU[1] = oU[1] + VU, UU[2] = oU[2] - DU * qU + kU * RU
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L237` → after: `L336-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L336-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L336-L351) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L237)

```diff
-   42670: (rr, Lr, tr) => {
+   42131: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
+     });
+     var qU = yU(39972),
+       RU = yU(40778);
+ 
+     function DU(UU, oU) {
+       var yU;
+       UU.blendMode = oU.blendMode, UU.minLifeTime = oU.minLifeTime, UU.maxLifeTime = oU.maxLifeTime, UU.minSize = oU.minSize, UU.maxSize = oU.maxSize, UU.minEmitPower = oU.minEmitPower, UU.maxEmitPower = oU.maxEmitPower;
+       const DU = null !== (yU = oU.gravity) && void 0 !== yU ? yU : [0, 0, 0];
+       UU.gravity = new qU.cp(DU[0], DU[1], DU[2]);
+       for (const qU of oU.colorGradients) UU.addColorGradient(qU.timeFraction, (0, RU.h)(qU.minColor), qU.maxColor ? (0, RU.h)(qU.maxColor) : void 0)
+     }
+   },
+   41731: (UU, oU, yU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L242-L243` → after: `L355-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L355-L358) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L242-L243)

```diff
-       e: () => ir,
-       i: () => nr
+       j: () => sU,
+       n: () => OU,
+       o: () => JU,
+       p: () => FU
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L245-L275` → after: `L360-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L360-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L360-L383) · [Before (L245-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L245-L275)

```diff
-     class pr {
-       constructor() {
-         this.children = []
-       }
-       isValid(rr) {
-         return !0
-       }
-       process(rr, Lr, tr) {
-         let pr = "";
-         if (this.line) {
-           let tr = this.line;
-           const sr = Lr.processor;
-           if (sr) {
-             sr.lineProcessor && (tr = sr.lineProcessor(tr, Lr.isFragment, Lr.processingContext));
-             const pr = Lr.processor?.attributeKeywordName ?? "attribute",
-               Kr = Lr.isFragment && Lr.processor?.varyingFragmentKeywordName ? Lr.processor?.varyingFragmentKeywordName : !Lr.isFragment && Lr.processor?.varyingVertexKeywordName ? Lr.processor?.varyingVertexKeywordName : "varying";
- ... (15 more removed lines; see GitHub link above)
+     var qU = yU(390),
+       RU = yU(41749),
+       DU = yU(4427),
+       VU = yU(4434),
+       kU = yU(41733),
+       MU = yU(41740),
+       ZU = yU(21),
+       nU = yU(116),
+       TU = yU(4594),
+       hU = yU(99),
+       PU = yU(138),
+       pU = yU(38),
+       mU = yU(364),
+       CU = yU(5448),
+       wU = yU(128);
+     const KU = {
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L277-L299` → after: `L385-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L385-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L385-L399) · [Before (L277-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L277-L299)

```diff
-     class sr {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(rr) {
-         this._lines.length = 0;
-         for (const Lr of rr) {
-           if (!Lr || "\r" === Lr) continue;
-           if ("#" === Lr[0]) {
-             this._lines.push(Lr);
- ... (7 more removed lines; see GitHub link above)
+     async function eU(UU, oU) {
+       (0, DU.r)(null);
+       const yU = (0, VU.m)((0, VU.i)(oU.useWebGpu, !0));
+       (0, hU.setWebGpuRequested)("lite" === yU.requested && (0, hU.getWebGpuSupported)());
+       const kU = (0, VU.d)(yU.source);
+       null !== kU && console.info(`Renderer: ${yU.requested} from ${kU}`), null !== yU.fallbackReason && console.warn(`Renderer: ${yU.fallbackReason}`);
+       let nU = yU.fallbackReason;
+       if ("webgl2" !== yU.choice) {
+         const kU = await async function(UU, oU, yU, VU) {
+           const kU = await (0, hU.probeWebGpuAdapter)();
+           if ("usable" !== kU) return (0, hU.setWebGpuFallbackReason)(kU), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (yU && !0 !== pU.k.getItem(qU.kc)) {
+             if (!0 === pU.k.getItem(wU.$)) return (0, hU.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), wU.i;
+             if (!oU.packForcesWebGpu && !0 === pU.k.getItem(wU.R)) return (0, hU.setWebGpuFallbackReason)(wU.d), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), wU.h;
+             if (await (0, mU.p)(), (0, mU.f)()) return (0, hU.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), mU.b
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L301-L309` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L401-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L401-L422) · [Before (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L301-L309)

```diff
-           const tr = rr.indexOf(";");
-           if (-1 === tr) this._lines.push(rr);
-           else if (tr === rr.length - 1) rr.length > 1 && this._lines.push(rr);
-           else {
-             const rr = Lr.split(";");
-             for (let Lr = 0; Lr < rr.length; Lr++) {
-               let tr = rr[Lr];
-               tr && (tr = tr.trim(), tr && this._lines.push(tr + (Lr !== rr.length - 1 ? ";" : "")))
-             }
+           let nU = "load_failed";
+           try {
+             const {
+               create: yU
+             } = await (0, DU.k)(VU).load();
+             nU = "start_failed";
+             const qU = ZU.e.antiAliasingOnWebGpuAdapter((0, PU.h)()),
+               RU = (0, MU.f)(UU),
+               kU = (0, MU.c)(RU, {
+                 size: UU => (0, TU.j)(RU, UU)
+               });
+             return await yU(UU, {
+               OE: qU,
+               sceneDepth: oU.sceneDepth,
+               sunShadow: oU.sunShadow,
+               bufferSize: kU
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L311-L320` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L424-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L424-L435) · [Before (L311-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L311-L320)

```diff
-         }
-       }
-     }
-     class Kr extends pr {
-       process(rr, Lr, tr) {
-         for (let pr = 0; pr < this.children.length; pr++) {
-           const sr = this.children[pr];
-           if (sr.isValid(rr)) return sr.process(rr, Lr, tr)
-         }
-         return ""
+         }(UU, oU, "setting" === yU.source, yU.choice);
+         if ("lite" === yU.choice && pU.k.setItem(wU.H, "string" === typeof kU), "string" !== typeof kU) return ZU.e.followGameGpu((0, PU.h)(), kU.sampleCount > 1), (0, hU.setWebGpuFallbackReason)("none"), (0, VU.q)(yU), (0, DU.r)(kU), {
+           lite: kU
+         };
+         nU = (0, VU.b)(yU.choice, [kU]), UU.replaceWith(UU.cloneNode(!1))
+       } else "lite" === yU.requested ? (0, hU.setWebGpuFallbackReason)("load_failed") : "default" === yU.source && oU.webGpuDefaultOffReason ? (0, hU.setWebGpuFallbackReason)(oU.webGpuDefaultOffReason) : (0, hU.setWebGpuFallbackReason)("not_requested");
+       return (0, VU.q)({
+         ...yU,
+         choice: "webgl2",
+         fallbackReason: nU
+       }), ZU.e.followGameGpu(null), {
+         lite: null
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L323-L326` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L438-L440) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L323-L326)

```diff
-     class Cr extends pr {
-       isValid(rr) {
-         return this.testExpression.isTrue(rr)
-       }
+ 
+     function lU() {
+       return Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(55991)))
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L328-L380` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L442-L443) · [Before (L328-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L328-L380)

```diff
-     class br {
-       isTrue(rr) {
-         return !0
-       }
-       static postfixToInfix(rr) {
-         const Lr = [];
-         for (const tr of rr)
-           if (void 0 === br._OperatorPriority[tr]) Lr.push(tr);
-           else {
-             const rr = Lr[Lr.length - 1],
-               pr = Lr[Lr.length - 2];
-             Lr.length -= 2, Lr.push(`(${pr}${tr}${rr})`)
-           } return Lr[Lr.length - 1]
-       }
-       static infixToPostfix(rr) {
-         const Lr = br._InfixToPostfixCache.get(rr);
- ... (37 more removed lines; see GitHub link above)
+     async function sU() {
+       return (await lU()).createSceneParticleSystem
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L382-L396` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L445-L450) · [Before (L382-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L382-L396)

```diff
-     br.InfixToPostfixCacheLimitSize = 5e4, br.InfixToPostfixCacheCleanupSize = 25e3, br._InfixToPostfixCache = new Map, br._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, br._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class kr extends br {
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = rr, this.not = Lr
-       }
-       isTrue(rr) {
-         let Lr = void 0 !== rr[this.define];
-         return this.not && (Lr = !Lr), Lr
-       }
+     async function rU() {
+       Promise.all([yU.e(315), yU.e(654)]).then((() => yU(56073))).then((UU => {
+         UU.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [UU, oU] = await Promise.all([lU(), Promise.all([yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(338), yU.e(324), yU.e(318), yU.e(319), yU.e(301), yU.e(0)]).then((() => yU(56077))), Promise.all([yU.e(315), yU.e(3 … [truncated]
+       return (0, kU.d)(oU.SkyMaterial), UU.default
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L398-L401` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L452-L454) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L398-L401)

```diff
-     class Sr extends br {
-       isTrue(rr) {
-         return this.leftOperand.isTrue(rr) || this.rightOperand.isTrue(rr)
-       }
+ 
+     function aU(UU) {
+       return "lite" === (0, VU.m)((0, VU.i)(UU, !1)).choice && (0, hU.getWebGpuSupported)() && !pU.k.getItem(wU.H)
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L403-L406` → after: `L456-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L456-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L456-L460) · [Before (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L403-L406)

```diff
-     class Rr extends br {
-       isTrue(rr) {
-         return this.leftOperand.isTrue(rr) && this.rightOperand.isTrue(rr)
-       }
+ 
+     function OU(UU) {
+       aU(UU) || rU().catch((UU => {
+         console.warn("Failed to prefetch noa's Babylon backend.", UU)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L408-L440` → after: `L462-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L462-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L462-L468) · [Before (L408-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L408-L440)

```diff
-     class Nr extends br {
-       constructor(rr, Lr, tr) {
-         super(), this.define = rr, this.operand = Lr, this.testValue = tr
-       }
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
-       }
-       isTrue(rr) {
-         let Lr = !1;
-         const tr = parseInt(void 0 != rr[this.define] ? rr[this.define] : this.define),
-           pr = parseInt(void 0 != rr[this.testValue] ? rr[this.testValue] : this.testValue);
-         if (isNaN(tr) || isNaN(pr)) return !1;
-         switch (this.operand) {
-           case ">":
-             Lr = tr > pr;
-             break;
- ... (17 more removed lines; see GitHub link above)
+ 
+     function JU(UU) {
+       (0, CU.f)((() => {
+         aU(UU) ? (0, DU.h)().load().catch((UU => {
+           console.warn("Failed to prefetch the Lite renderer.", UU)
+         })) : OU(UU)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L442-L451` → after: `L470-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L470-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L470-L478) · [Before (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L442-L451)

```diff
-     var yr = tr(42666),
-       qr = tr(42664);
-     const Br = /defined\s*?\((.+?)\)/g,
-       ar = /defined\s*?\[(.+?)\]/g,
-       er = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       Zr = /__decl__/,
-       vr = /light\{X\}.(\w*)/g,
-       wr = /\{X\}/g,
-       xr = [],
-       jr = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+   },
+   41740: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       f: () => VU
+     });
+     var qU = yU(21),
+       RU = yU(36362),
+       DU = yU(4594);
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L454` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L481-L482) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L454)

```diff
-       rr.processor && rr.processor.initializeShaders && rr.processor.initializeShaders(rr.processingContext)
+       var oU;
+       return null !== (oU = UU.parentElement) && void 0 !== oU ? oU : UU
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L457-L479` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L485-L489) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L457-L479)

```diff
-     function cr(rr, Lr, tr, pr) {
-       Lr.processor?.preProcessShaderCode && (rr = Lr.processor.preProcessShaderCode(rr, Lr.isFragment)), ir(rr, Lr, (rr => {
-         Lr.processCodeAfterIncludes && (rr = Lr.processCodeAfterIncludes(Lr.isFragment ? "fragment" : "vertex", rr, Lr.defines));
-         const sr = function(rr, Lr, tr) {
-           let pr = function(rr, Lr) {
-             if (Lr.processor?.noPrecision) return rr;
-             const tr = Lr.shouldUseHighPrecisionShader; - 1 === rr.indexOf("precision highp float") ? rr = tr ? "precision highp float;\n" + rr : "precision mediump float;\n" + rr : tr || (rr = rr.replace("precision highp float", "precision mediump float"));
-             return rr
-           }(rr, Lr);
-           if (!Lr.processor) return pr;
-           if (0 === Lr.processor.shaderLanguage && -1 !== pr.indexOf("#version 3") && (pr = pr.replace("#version 300 es", ""), !Lr.processor.parseGLES3)) return pr;
-           const sr = Lr.defines,
-             Kr = Fr(Lr, tr);
-           Lr.processor.preProcessor && (pr = Lr.processor.preProcessor(pr, sr, Kr, Lr.isFragment, Lr.processingContext));
-           const Cr = {};
-           pr = Yr(pr, Kr, Lr, Cr), Lr.processor.postProcessor && (pr = Lr.processor.postProcessor(pr, sr, Lr.isFragment, Lr.processingContext, tr ? {
- ... (7 more removed lines; see GitHub link above)
+     function kU(UU, oU) {
+       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || RU.d.isHeld()) return null;
+       const yU = (0, DU.l)(),
+         [VU, kU] = oU.size(yU);
+       return (0, DU.n)(VU, kU, yU, qU.e.get("clientEscMenuOptions").pixelScale)
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L482-L486` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L499-L501) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L482-L486)

```diff
-     function lr(rr, Lr, tr) {
-       return tr.processor && tr.processor.finalizeShaders ? tr.processor.finalizeShaders(rr, Lr, tr.processingContext) : {
-         vertexCode: rr,
-         fragmentCode: Lr
-       }
+     function RU(UU) {
+       let oU = 0;
+       return UU > 5 && (oU = .12 * Math.min(UU - 5, 15), UU > 20 && (oU += .01 * (UU - 20))), 1.4 + oU
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L490-L500` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L522) · [Before (L490-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L490-L500)

```diff
-       const Lr = /defined\((.+)\)/.exec(rr);
-       if (Lr && Lr.length) return new kr(Lr[1].trim(), "!" === rr[0]);
-       const tr = ["==", "!=", ">=", "<=", "<", ">"];
-       let pr = "",
-         sr = 0;
-       for (pr of tr)
-         if (sr = rr.indexOf(pr), sr > -1) break;
-       if (-1 === sr) return new kr(rr);
-       const Kr = rr.substring(0, sr).trim(),
-         Cr = rr.substring(sr + pr.length).trim();
-       return new Nr(Kr, pr, Cr)
+       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L504-L522` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L526) · [Before (L504-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L504-L522)

```diff
-       const tr = new Cr,
-         pr = rr.substring(0, Lr);
-       let sr = rr.substring(Lr);
-       return sr = sr.substring(0, (sr.indexOf("//") + 1 || sr.length + 1) - 1).trim(), tr.testExpression = "#ifdef" === pr ? new kr(sr) : "#ifndef" === pr ? new kr(sr, !0) : function(rr) {
-         rr = rr.replace(Br, "defined[$1]");
-         const Lr = br.infixToPostfix(rr),
-           tr = [];
-         for (const sr of Lr)
-           if ("||" !== sr && "&&" !== sr) tr.push(sr);
-           else if (tr.length >= 2) {
-           let rr = tr[tr.length - 1],
-             Lr = tr[tr.length - 2];
-           tr.length -= 2;
-           const pr = "&&" == sr ? new Rr : new Sr;
-           "string" === typeof rr && (rr = rr.replace(ar, "defined($1)")), "string" === typeof Lr && (Lr = Lr.replace(ar, "defined($1)")), pr.leftOperand = "string" === typeof Lr ? fr(Lr) : Lr, pr.rightOperand = "string" === typeof rr ? fr(rr) : rr, tr.push(pr)
-         }
- ... (3 more removed lines; see GitHub link above)
+       return null !== UU && void 0 !== UU ? UU : oU
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L538` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L529-L530) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L525-L538)

```diff
-     function Hr(rr, Lr, tr, sr) {
-       let Kr;
-       for (; Er(rr, tr, sr);) {
-         Kr = rr.currentLine;
-         const Cr = Kr.substring(0, 5).toLowerCase();
-         if ("#else" === Cr) {
-           const tr = new pr;
-           return Lr.children.push(tr), void Er(rr, tr, sr)
-         }
-         if ("#elif" === Cr) {
-           const rr = ur(Kr, 5);
-           Lr.children.push(rr), tr = rr
-         }
-       }
+     function nU(UU, oU, yU) {
+       return oU && !yU ? Math.max(1, UU / kU) : 1
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L541-L575` → after: `L534-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L534-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L534-L563) · [Before (L541-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L541-L575)

```diff
-     function Er(rr, Lr, tr) {
-       for (; rr.canRead;) {
-         rr.lineIndex++;
-         const sr = rr.currentLine;
-         if (sr.indexOf("#") >= 0) {
-           const pr = jr.exec(sr);
-           if (pr && pr.length) {
-             switch (pr[0]) {
-               case "#ifdef": {
-                 const pr = new Kr;
-                 Lr.children.push(pr);
-                 const Cr = ur(sr, 6);
-                 pr.children.push(Cr), Hr(rr, pr, Cr, tr);
-                 break
-               }
-               case "#else":
- ... (19 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU, RU) {
+       const DU = UU.YG.zRU(yU),
+         VU = DU.offset;
+       VU[0] = VU[1] = VU[2] = 0;
+       const kU = UU.YG.zRU(oU);
+       if (RU || !kU || !DU.mesh.isEnabled() || !DU.mesh.isVisible) return 1;
+       const MU = UU.YG.iUU(yU).poU,
+         ZU = UU.camera.moU(),
+         nU = UU.camera.aoU(),
+         hU = ZU[0] - MU[0],
+         PU = ZU[1] - MU[1],
+         pU = ZU[2] - MU[2];
+       if (-(nU[0] * hU + nU[1] * PU + nU[2] * pU) <= 0 || Math.hypot(hU, PU, pU) < .1) return 1;
+       const mU = UU.bT.iW().getFrameId();
+       let CU = TU.get(kU);
+       if (CU || (CU = {
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L577-L584` → after: `L565-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L565-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L565-L578) · [Before (L577-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L577-L584)

```diff
-         }
-         const Cr = new pr;
-         if (Cr.line = sr, Lr.children.push(Cr), "#" === sr[0] && "d" === sr[1]) {
-           const rr = sr.replace(";", "").split(" ");
-           Cr.additionalDefineKey = rr[1], 3 === rr.length && (Cr.additionalDefineValue = rr[2])
-         }
-       }
-       return !1
+         } if (!CU.valid) return 1;
+       const wU = function(UU, oU, yU, qU, RU) {
+         const DU = oU[0] - UU[0],
+           VU = oU[1] - UU[1],
+           kU = oU[2] - UU[2],
+           MU = Math.hypot(DU, VU, kU),
+           ZU = -(RU[0] * DU + RU[1] * VU + RU[2] * kU);
+         if (MU < .1 || ZU <= 0) return 0;
+         const nU = (Math.abs(RU[0]) * (qU.x - yU.x) + Math.abs(RU[1]) * (qU.y - yU.y) + Math.abs(RU[2]) * (qU.z - yU.z)) / 2,
+           TU = -(RU[0] * ((yU.x + qU.x) / 2 - UU[0]) + RU[1] * ((yU.y + qU.y) / 2 - UU[1]) + RU[2] * ((yU.z + qU.z) / 2 - UU[2]));
+         return Math.max(0, Math.min((TU + nU + .01) / ZU, 2 * nU / ZU, 1 - .1 / ZU))
+       }(MU, ZU, CU.minimum, CU.maximum, UU.camera.aoU());
+       for (let qU = 0; qU < 3; qU++) VU[qU] = (ZU[qU] - MU[qU]) * wU;
+       return 1 - wU
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L587-L590` → after: `L581-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L581-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L581-L610) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L587-L590)

```diff
-     function Yr(rr, Lr, tr, Kr) {
-       const Cr = new pr,
-         br = new sr;
-       return br.lineIndex = -1, br.lines = rr.split("\n"), Er(br, Cr, Kr), Cr.process(Lr, tr, Kr)
+     function PU(UU, oU) {
+       const {
+         mesh: yU,
+         offset: qU
+       } = UU.YG.zRU(oU), DU = UU.YG.iUU(oU).poU, VU = DU[0] + qU[0], kU = DU[1] + qU[1], MU = DU[2] + qU[2];
+       (0, RU.q)(yU, VU, kU, MU)
+     }
+   },
+   41806: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => hU
+     });
+     var qU = yU(40098),
+       RU = yU(40218),
+       DU = yU(40202),
+       VU = yU(40111),
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L594-L600` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L614-L617) · [Before (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L594-L600)

```diff
-       const tr = rr.defines,
-         pr = {};
-       for (const sr of tr) {
-         const rr = sr.replace("#define", "").replace(";", "").trim().split(" ");
-         pr[rr[0]] = rr.length > 1 ? rr[1] : ""
-       }
-       return 0 === rr.processor?.shaderLanguage && (pr.GL_ES = "true"), pr.__VERSION__ = rr.version, pr[rr.platformName] = "true", (0, qr.j)(pr, Lr?.isNDCHalfZRange, Lr?.GKr, Lr?.useExactSrgbConversions), pr
+       let yU = (0, kU.Hb)(UU, "skele" + (oU - 1));
+       for (let RU = oU - 2; RU >= 0; RU--) yU = (0, kU.vb)(UU, `boneIdx == ${RU}`, (0, kU.Hb)(UU, `skele${RU}`), yU);
+       const qU = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,kU.F)(UU,"int","boneIdx",(0,kU.Cb)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,kU.F)(UU,"vec3","bone",yU)}\n\t\t\t\t${(0,kU.F)(UU,"vec2","pivot",(0,kU.p)(UU,"vec2","0.0",`${(0,kU.Ob)(UU,"position")}.z`))}\n\t\t\t\t${(0,kU.bb)(UU)?`posit … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L603-L634` → after: `L620-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L620-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L620-L660) · [Before (L603-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L603-L634)

```diff
-     function ir(rr, Lr, tr) {
-       let pr;
-       for (xr.length = 0; null !== (pr = er.exec(rr));) xr.push(pr);
-       let sr = [rr],
-         Kr = !1;
-       for (const br of xr) {
-         let rr = br[1];
-         if (-1 !== rr.indexOf("__decl__") && (rr = rr.replace(Zr, ""), Lr.supportsUniformBuffers && (rr = rr.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), rr += "Declaration"), !Lr.includesShadersStore[rr]) {
-           const pr = Lr.shadersRepository + "ShadersInclude/" + rr + ".fx";
-           return void nr.loadFile(pr, (pr => {
-             Lr.includesShadersStore[rr] = pr, ir(sr.join(""), Lr, tr)
-           }))
-         } {
-           let tr = Lr.includesShadersStore[rr];
-           if (br[2]) {
-             const rr = br[3].split(",");
- ... (16 more removed lines; see GitHub link above)
+     function nU(UU) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,kU.p)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     }
+     const TU = {
+         x: 0,
+         y: 0,
+         z: 0,
+         nT(UU, oU) {
+           return this.x = UU[oU], this.y = UU[oU + 1], this.z = UU[oU + 2], this
+         }
+       },
+       hU = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (UU, oU) => ({
+ ... (25 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L636-L640` → after: `L662-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L662-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L662-L703) · [Before (L636-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L636-L640)

```diff
-           const pr = [];
-           for (const rr of sr) {
-             const Lr = rr.split(br[0]);
-             for (let rr = 0; rr < Lr.length - 1; rr++) pr.push(Lr[rr]), pr.push(tr);
-             pr.push(Lr[Lr.length - 1])
+         }
+       };
+     (0, VU.m)(hU)
+   },
+   41689: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU,
+       h: () => TU
+     });
+     var qU = yU(40098),
+       RU = yU(40202),
+       DU = yU(40100),
+       VU = yU(40111);
+     const kU = "bloxdTextLodBias",
+       MU = [{
+         name: kU,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L644-L647` → after: `L706-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L706-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L706-L721) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L644-L647)

```diff
-       }
-       xr.length = 0;
-       const Cr = sr.join("");
-       Kr ? ir(Cr.toString(), Lr, tr) : tr(Cr)
+       };
+     (0, VU.m)(TU)
+   },
+   41733: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => ZU,
+       d: () => kU,
+       f: () => MU
+     });
+     var qU = yU(40242),
+       RU = yU(40134);
+     const DU = new Set;
+     let VU = null;
+ 
+     function kU(UU) {
+       VU = UU
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L649-L652` → after: `L723-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L723-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L723-L737) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L649-L652)

```diff
-     const nr = {
-       loadFile: (rr, Lr, tr, pr, sr, Kr) => {
-         throw (0, yr.k)("FileTools")
-       }
+ 
+     function MU(UU) {
+       if (!VU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new VU("sky", UU)
+     }
+ 
+     function ZU(UU, oU, yU) {
+       if (!(0, qU.d)(UU)) return void UU.material.forceCompilation(UU, oU);
+       const VU = () => {
+         if (UU.FQ()) return void DU.delete(UU);
+         const qU = (0, RU.fb)(UU.material);
+         if (![null === qU || void 0 === qU ? void 0 : qU.diffuseTexture, null === qU || void 0 === qU ? void 0 : qU.opacityTexture, null === qU || void 0 === qU ? void 0 : qU.emissiveTexture, null === qU || void 0 === qU ? void 0 : qU.reflectionTexture].every((UU => !UU || yU.pre … [truncated]
+         DU.delete(UU), oU()
+       };
+       VU()
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L655` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L740) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L655)

```diff
-   42664: (rr, Lr, tr) => {
+   41855: (UU, oU, yU) => {
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L658` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L743-L744) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L658)

```diff
-       f: () => Kr,
+       d: () => Uo,
+       h: () => dU,
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L661` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L748-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L748-L752) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L661)

```diff
-       r: () => kr
+       p: () => SU,
+       r: () => iU,
+       u: () => uU,
+       x: () => Do,
+       y: () => Po
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L663-L664` → after: `L754-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L754-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L754-L784) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L663-L664)

```diff
-     var pr = tr(42666);
-     const sr = {};
+     var qU = yU(1440),
+       RU = yU(1510),
+       DU = yU(390),
+       VU = yU(718),
+       kU = yU(2516),
+       MU = yU(1727),
+       ZU = yU(5848),
+       nU = yU(5864),
+       TU = yU(2794),
+       hU = yU(40157),
+       PU = yU(40151),
+       pU = yU(40824),
+       mU = yU(40418),
+       CU = yU(40281),
+       wU = yU(40077),
+       KU = yU(41862),
+ ... (15 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L666-L673` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L786-L789) · [Before (L666-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L666-L673)

```diff
-     function Kr(rr, Lr) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lr ? Lr + "\n" : "") + rr
-     }
- 
-     function Cr(rr, Lr, tr, Kr, Cr, br, kr) {
-       const Sr = kr || sr.loadFile;
-       if (!Sr) throw (0, pr.k)("FileTools");
-       return Sr(rr, Lr, tr, Kr, Cr, br)
+     function NU(UU, oU, yU, qU, RU, DU, VU, kU) {
+       for (const MU of [-1, 1])
+         for (const DU of [-1, 1]) zU(UU, oU, yU + kU * MU, qU + kU * DU, RU, VU);
+       zU(UU, oU, yU, qU, RU, DU)
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L676-L681` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L792-L793) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L676-L681)

```diff
-     function br(rr, Lr, tr, pr) {
-       if (rr) return Lr ? rr.IS_NDC_HALF_ZRANGE = "" : delete rr.IS_NDC_HALF_ZRANGE, tr ? rr.USE_REVERSE_DEPTHBUFFER = "" : delete rr.USE_REVERSE_DEPTHBUFFER, void(pr ? rr.USE_EXACT_SRGB_CONVERSIONS = "" : delete rr.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let rr = "";
-         return Lr && (rr += "#define IS_NDC_HALF_ZRANGE"), tr && (rr && (rr += "\n"), rr += "#define USE_REVERSE_DEPTHBUFFER"), pr && (rr && (rr += "\n"), rr += "#define USE_EXACT_SRGB_CONVERSIONS"), rr
-       }
+     function zU(UU, oU, yU, qU, RU, DU) {
+       UU.save(), UU.translate(yU, qU), UU.scale(RU, RU), UU.fillStyle = DU, UU.fill(oU), UU.restore()
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L685-L723` → after: `L817-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L817-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L817-L842) · [Before (L685-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L685-L723)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         pr = arguments.length > 3 ? arguments[3] : void 0;
-       switch (rr) {
-         case 3: {
-           const rr = new Int8Array(Lr);
-           return pr && rr.set(new Int8Array(pr)), rr
-         }
-         case 0: {
-           const rr = new Uint8Array(Lr);
-           return pr && rr.set(new Uint8Array(pr)), rr
-         }
-         case 4: {
-           const rr = "number" !== typeof Lr ? new Int16Array(Lr) : new Int16Array(tr ? Lr / 2 : Lr);
-           return pr && rr.set(new Int16Array(pr)), rr
-         }
-         case 5:
- ... (23 more removed lines; see GitHub link above)
+       return UU.flatMap((UU => {
+         var yU;
+         if ("object" === typeof UU && "chatTag" in UU) return [UU];
+         if (XU(UU)) return [UU];
+         if ((0, DU.Gb)(UU)) return [{
+           str: ""
+         }];
+         if ((0, DU.Db)(UU)) {
+           const yU = (0, AU.d)(UU.action);
+           if (yU) {
+             var VU;
+             const qU = UU.style;
+             return [{
+               icon: (0, AU.f)(yU),
+               style: {
+                 fontSize: null !== (VU = null === qU || void 0 === qU ? void 0 : qU.fontSize) && void 0 !== VU ? VU : `${oU}px`,
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L725-L727` → after: `L844-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L844-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L844-L867) · [Before (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L725-L727)

```diff
-       }
-       const sr = new Uint8Array(Lr);
-       return pr && sr.set(new Uint8Array(pr)), sr
+         let kU;
+         return kU = "string" !== typeof UU && "str" in UU ? UU : {
+             str: UU
+           }, null !== (yU = kU.style) && void 0 !== yU && yU.fontSize ? kU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : kU.style ? kU.style.fontSize = `${oU}px` : kU.style = {
+             fontSize: `${oU}px`
+           },
+           function(UU) {
+             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
+             const oU = RU.e.get().getCurrentLanguageCode(),
+               yU = (0, qU.q)(UU.str.params, OU.c.shown),
+               DU = (0, qU.y)(oU, UU.str.translationKey, yU);
+             if (DU.every((UU => "string" === typeof UU))) return [UU];
+             return DU.map((oU => "string" === typeof oU ? {
+               str: oU,
+               style: UU.style
+             } : {
+ ... (8 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L740` → after: `L871-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L871-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L871-L875) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !pr[rr]) return pr[rr] = !0, `${rr} needs to be imported before as it contains a side-effect required by your code.`
+       const oU = Object.keys(UU).length;
+       return {
+         width: IU.EFFECT_ICON_SIZE * oU,
+         height: oU > 0 ? IU.EFFECT_ICON_SIZE : 0
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L746-L754` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L878-L879) · [Before (L746-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L746-L754)

```diff
-     function kr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const pr = function() {
-         if ((tr || Cr) && 0 === br) {
-           const tr = `${rr}.${Lr}`;
-           Kr[tr] || (Kr[tr] = !0, console.warn(`[Babylon.js] ${tr}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
-       };
-       return pr.__isSideEffectStub = !0, pr
+     function uU(UU) {
+       return UU && void 0 !== UU.str
```

#### 52. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L758` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L883) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L758)

```diff
-       return !!rr && !rr.__isSideEffectStub
+       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
```

#### 53. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L761-L774` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L886-L887) · [Before (L761-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L761-L774)

```diff
-     function Rr(rr, Lr) {
-       return {
-         get() {},
-         set(rr) {
-           Object.defineProperty(this, Lr, {
-             value: rr,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
-           })
-         },
-         configurable: !0,
-         enumerable: !0
-       }
+     function EU(UU) {
+       return UU && "object" === typeof UU && "mainRGB" in UU
```

#### 54. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L776-L779` → after: `L889-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L889-L893) · [Before (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L776-L779)

```diff
-   },
-   42648: (rr, Lr, tr) => {
-     function pr() {
-       return "undefined" !== typeof window
+ 
+     function WU(UU) {
+       var oU, yU;
+       const qU = null !== (oU = uU(UU) ? null === (yU = UU.style) || void 0 === yU ? void 0 : yU.fontSize : void 0) && void 0 !== oU ? oU : `${IU.DEFAULT_FONT_SIZE}px`;
+       return BU.text(Number(qU.replace("px", "")))
```

#### 55. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L782-L783` → after: `L896-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L896-L899) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L782-L783)

```diff
-     function sr() {
-       return "undefined" !== typeof navigator
+     function cU(UU) {
+       var oU;
+       const yU = null !== (oU = Object.hasOwn(tU.c, UU) ? tU.c[UU] : null) && void 0 !== oU ? oU : (0, MU.b)(UU, (0, MU.f)(UU));
+       return yU || console.warn(`Unknown rank icon "${UU}" \u2014 not in the bundled Font Awesome subset.`), yU
```

#### 56. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L786-L787` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L902-L903) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L786-L787)

```diff
-     function Kr() {
-       return "undefined" !== typeof document
+     function iU(UU) {
+       return EU(UU) ? "" : fU(UU)
```

#### 57. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L791-L794` → after: `L907-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L907-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L907-L914) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L791-L794)

```diff
-       let Lr = "",
-         tr = rr.firstChild;
-       for (; tr;) 3 === tr.nodeType && (Lr += tr.textContent), tr = tr.nextSibling;
-       return Lr
+       if (!uU(UU)) return "";
+       if ("string" === typeof UU.str) return UU.str;
+       if ("translationKey" in UU.str) {
+         const oU = RU.e.get().getCurrentLanguageCode(),
+           yU = (0, qU.q)(UU.str.params, OU.c.shown);
+         return (0, qU.B)(oU, UU.str.translationKey, yU)
+       }
+       return "entityName" in UU.str ? (0, aU.h)(UU.str.entityName, OU.c.shown) : ""
```

#### 58. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L796-L822` → after: `L916-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L916-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L916-L938) · [Before (L796-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L796-L822)

```diff
-     tr.d(Lr, {
-       e: () => Cr,
-       h: () => Kr,
-       j: () => sr,
-       n: () => pr
-     })
-   },
-   42818: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr,
-       i: () => sr,
-       k: () => Kr
-     });
-     class pr extends Error {}
-     pr._setPrototypeOf = Object.setPrototypeOf || ((rr, Lr) => (rr.__proto__ = Lr, rr));
-     const sr = {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Uo(UU, oU) {
+       if ((0, rU.P)(UU) || 0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let yU = 0;
+       for (const VU of UU) {
+         const UU = To(VU);
+         yU = Math.max(yU, UU)
+       }
+       const qU = yU + IU.VERTICAL_PADDING,
+         RU = [];
+       let DU = 0;
+       DU += qo(void 0, UU[0]);
+ ... (7 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L824-L855` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L940-L943) · [Before (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L824-L855)

```diff
-     }
-   },
-   42811: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Fr,
-       g: () => wr,
-       k: () => ur,
-       m: () => Er,
-       q: () => lr,
-       u: () => gr,
-       y: () => cr,
-       B: () => Jr,
-       C: () => fr,
-       F: () => xr
-     });
-     var pr = tr(42813),
- ... (16 more removed lines; see GitHub link above)
+       return {
+         width: DU,
+         height: qU,
+         sizeCache: RU
```

#### 60. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L858-L861` → after: `L946-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L946-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L946-L973) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L858-L861)

```diff
-     class Zr extends br.k {
-       constructor(rr, Lr) {
-         super(rr, br.i.RequestFileError), this.request = Lr, this.name = "RequestFileError", br.e._setPrototypeOf(this, Zr.prototype)
-       }
+ 
+     function oo(UU, oU) {
+       if (XU(UU)) return To(UU);
+       if (EU(UU)) return UU.icon === VU.h ? kU.b + IU.HORIZONTAL_PADDING : function(UU) {
+         const oU = cU(UU);
+         if (!oU) return jU;
+         const [yU, qU] = oU.icon;
+         return jU * (yU / qU)
+       }(UU.icon) + IU.HORIZONTAL_PADDING;
+       const yU = WU(UU);
+       return function(UU, oU, yU) {
+         return yU.font = oU, yU.measureText(UU).width
+       }(fU(UU), yU, oU)
+     }
+ 
+     function yo(UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L863-L865` → after: `L975-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L975-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L975-L983) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L863-L865)

```diff
-     class vr extends br.k {
-       constructor(rr, Lr) {
-         super(rr, br.i.ReadFileError), this.file = Lr, this.name = "ReadFileError", br.e._setPrototypeOf(this, vr.prototype)
+     const Vo = () => 0;
+ 
+     function ko(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vo;
+       oU += qo(void 0, UU[0]);
+       for (let VU = 0; VU < UU.length; VU++) {
+         const kU = UU[VU],
+           MU = Mo(kU, oU, yU, qU, RU, void 0, DU);
+         oU += 0 === MU ? 0 : MU + qo(kU, UU[VU + 1])
```

#### 62. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L868-L925` → after: `L986-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L986-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L986-L999) · [Before (L868-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L868-L925)

```diff
-     const wr = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (tr, pr, sr) => 0 !== pr.status || sr >= rr || -1 !== tr.indexOf("file:") ? -1 : Math.pow(2, sr) * Lr
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: rr => rr,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: rr => rr,
-         CleanUrl: rr => rr = rr.replace(/#/gm, "%23")
-       },
-       xr = (rr, Lr) => {
- ... (42 more removed lines; see GitHub link above)
+ 
+     function Mo(UU, oU, yU, qU, RU, MU) {
+       var PU;
+       let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vo;
+       if (XU(UU)) {
+         const qU = To(UU);
+         return function(UU, oU, yU, qU, RU) {
+           var VU;
+           let kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vo;
+           const MU = (0, hU.j)(RU);
+           yU += IU.VERTICAL_PADDING / 2;
+           const PU = kU(),
+             pU = (0, AU.k)(UU.icon),
+             mU = (0, vU.e)(UU.icon);
```

#### 63. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L927-L928` → after: `L1001-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1001-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1001-L1012) · [Before (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L927-L928)

```diff
-             const pr = Kr || rr.toString();
-             tr(`Error while trying to load image: ${0===pr.indexOf("http")||pr.length<=128?pr:pr.slice(0,128)+"..."}`, Lr)
+             var CU;
+             const RU = null !== (CU = (0, DU._b)(UU.style)) && void 0 !== CU ? CU : "white";
+             return void
+             function(UU, oU, yU, qU, RU, DU, VU) {
+               let {
+                 width: kU,
+                 height: MU,
+                 path: ZU
+               } = oU;
+               const nU = RU / Math.max(kU, MU);
+               NU(UU, new Path2D(ZU), yU + (RU - kU * nU) / 2, qU + (RU - MU * nU) / 2, nU, DU, "black", VU)
+             }(MU, mU, oU, yU, qU, RU, IU.TEXT_SHADOW_WIDTH)
```

#### 64. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L930-L955` → after: `L1014-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1014-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1014-L1019) · [Before (L930-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L930-L955)

```diff
-         };
-         if (Nr?._features.forceBitmapOverHTMLImageElement) return lr(Kr, (pr => {
-           Nr.createImageBitmap(new Blob([pr], {
-             type: br
-           }), {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             ...Rr
-           }).then((rr => {
-             Lr(rr), yr && URL.revokeObjectURL(Kr)
-           })).catch((Lr => {
-             tr && tr("Error while trying to load image: " + rr, Lr)
-           }))
-         }), void 0, sr || void 0, !0, ((rr, Lr) => {
-           qr(Lr)
-         })), null;
- ... (10 more removed lines; see GitHub link above)
+           const wU = UU => {
+             if (PU === kU())
+               if (MU.imageSmoothingEnabled = pU, pU && UU.width > UU.height) {
+                 const RU = qU * UU.height / UU.width;
+                 MU.drawImage(UU, oU, yU + (qU - RU) / 2, qU, RU)
+               } else MU.drawImage(UU, oU, yU, qU, qU)
```

#### 65. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L957-L967` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1021-L1024) · [Before (L957-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L957-L967)

```diff
-         er.push({
-           target: ar,
-           name: "load",
-           handler: () => {
-             Zr(), Lr(ar), yr && ar.src && URL.revokeObjectURL(ar.src)
-           }
-         }), er.push({
-           target: ar,
-           name: "error",
-           handler: rr => {
-             Zr(), qr(rr), yr && ar.src && URL.revokeObjectURL(ar.src)
+           if (LU[UU.icon]) return void wU(LU[UU.icon]);
+           if (gU[UU.icon]) {
+             const oU = gU[UU.icon];
+             if (oU.complete) return void wU(oU)
```

#### 66. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L969-L1007` → after: `L1026-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1026-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1026-L1053) · [Before (L969-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L969-L1007)

```diff
-         }), er.push({
-           target: document,
-           name: "securitypolicyviolation",
-           handler: rr => {
-             if (rr.blockedURI !== ar.src || "jN" === rr.disposition) return;
-             Zr();
-             const Lr = new Error(`CSP violation of policy ${rr.effectiveDirective} ${rr.blockedURI}. Current policy is ${rr.originalPolicy}`);
-             Sr.c.UseFallbackTexture = !1, qr(Lr), yr && ar.src && URL.revokeObjectURL(ar.src), ar.src = ""
-           }
-         }), (() => {
-           for (const rr of er) rr.target.addEventListener(rr.name, rr.handler)
-         })();
-         const vr = "blob:" === Kr.substring(0, 5),
-           gr = "data:" === Kr.substring(0, 5),
-           cr = () => {
-             vr || gr || !pr.e.IsCustomRequestAvailable ? ar.src = Kr : lr(Kr, ((rr, Lr, tr) => {
- ... (23 more removed lines; see GitHub link above)
+           const KU = (0, HU.k)(UU.icon, qU);
+           if (KU) return void wU(KU);
+           const FU = function(UU) {
+               const oU = (0, AU.i)(UU);
+               if (null !== oU) return {
+                 url: oU,
+                 type: "padGlyph"
+               };
+               if (ZU.e.includes(UU)) return {
+                 url: GU.d.getTexture(UU, JU.m.ICON).url,
+                 type: "ingameIcon"
+               };
+               {
+                 var yU;
+                 const oU = null === (yU = TU.h.itemsClient[UU]) || void 0 === yU ? void 0 : yU.type;
+                 return no.includes(oU) ? (console.error(new Error(`Invalid icon type ${oU} is not supported in nametags`).stack), {
+ ... (12 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1013-L1014` → after: `L1056-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1056-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1056-L1064) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1013-L1014)

```diff
-               return ar
-             }
+             }(UU.icon),
+             lU = FU.tint;
+           let sU = FU.url;
+           if ((0, bU.b)(null === (VU = TU.h.itemsClient[UU.icon]) || void 0 === VU ? void 0 : VU.type)) {
+             const oU = UU.icon;
+             if (!TU.h.itemsClient[oU].itemTexture) return void(0, HU.h)(oU, qU).then((UU => {
+               wU(UU), (0, eU.i)(RU)
+             }), (() => {}));
+             sU = (0, xU.g)(oU)
```

#### 68. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1016-L1056` → after: `L1066-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1066-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1066-L1082) · [Before (L1016-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1016-L1056)

```diff
-           cr()
-         }
-         return ar
-       },
-       cr = (rr, Lr, tr, pr, sr) => {
-         const Cr = new FileReader,
-           br = {
-             onCompleteObservable: new Kr.c,
-             abort: () => Cr.abort()
-           };
-         return Cr.onloadend = () => br.onCompleteObservable.notifyObservers(br), sr && (Cr.onerror = () => {
-           sr(new vr(`Unable to read ${rr.name}`, rr))
-         }), Cr.onload = rr => {
-           Lr(rr.target.result)
-         }, tr && (Cr.onprogress = tr), pr ? Cr.readAsArrayBuffer(rr) : Cr.readAsText(rr), br
-       },
- ... (25 more removed lines; see GitHub link above)
+           if (!sU) return;
+           const rU = new Image;
+           pU && (rU.crossOrigin = "anonymous");
+           if (rU.src = sU, lU) return void(rU.onload = () => {
+             const oU = function(UU, oU) {
+               let [yU, qU, RU] = oU;
+               const DU = document.createElement("canvas");
+               DU.width = UU.naturalWidth, DU.height = UU.naturalHeight;
+               const VU = DU.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return VU.drawImage(UU, 0, 0), VU.globalCompositeOperation = "multiply", VU.fillStyle = `rgb(${yU}, ${qU}, ${RU})`, VU.fillRect(0, 0, DU.width, DU.height), VU.globalCompositeOperation = "destination-in", VU.drawImage(UU, 0, 0), DU
+             }(rU, lU);
+             LU[UU.icon] = oU, wU(oU), (0, eU.i)(RU)
+           });
+           gU[UU.icon] = rU, rU.onload = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1058-L1183` → after: `L1084-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1084-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1084-L1130) · [Before (L1058-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1058-L1183)

```diff
-           return qr.c.SetImmediate((() => {
-             rr.onCompleteObservable.notifyObservers(rr)
-           })), rr
-         }
-         return fr(Rr, ((rr, tr) => {
-           Lr(rr, tr?.responseURL, tr?.getResponseHeader("content-type"))
-         }), tr, pr, sr, kr ? rr => {
-           kr(rr.request, new er(rr.message, rr.request))
-         } : void 0, Sr)
-       },
-       fr = (rr, Lr, tr, Cr, br, kr, Rr) => {
-         null !== Cr && (Cr ?? (Cr = Sr.c.LastCreatedScene?.offlineProvider)), rr = wr.CleanUrl(rr), rr = wr.PreprocessUrl(rr);
-         const Nr = wr.BaseUrl + rr;
-         let qr = !1;
-         const Br = {
-             onCompleteObservable: new Kr.c,
- ... (110 more removed lines; see GitHub link above)
+         }(UU, oU, yU, qU, RU, pU), qU
+       }
+       const mU = (0, hU.j)(RU);
+       if (EU(UU)) {
+         const RU = null !== MU && void 0 !== MU ? MU : oo(UU, mU);
+         return function(UU, oU, yU, qU, RU, DU) {
+           var MU, ZU;
+           if (UU.icon === VU.h) {
+             const UU = DU;
+             return void(0, kU.g)(UU, oU, yU, qU, RU, ((oU, yU, qU, RU, DU, VU) => {
+               NU(UU, oU, yU, qU, RU, DU, VU, IU.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           DU.fillStyle = UU.mainRGB, DU.fillRect(oU, yU, qU, RU);
+           const nU = cU(UU.icon);
+           if (!nU) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1186` → after: `L1133-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1133-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1133-L1138) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1186)

```diff
-       return (0, kr.c)(rr.split(",")[1])
+       if (uU(UU) || XU(UU)) {
+         var oU, yU;
+         const qU = null !== (oU = null === (yU = UU.style) || void 0 === yU ? void 0 : yU.fontSize) && void 0 !== oU ? oU : `${IU.DEFAULT_FONT_SIZE}px`;
+         return Number(qU.replace("px", "")) || IU.DEFAULT_FONT_SIZE
+       }
+       return IU.DEFAULT_FONT_SIZE
```

#### 71. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1188-L1221` → after: `L1140-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1140-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1140-L1169) · [Before (L1188-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1188-L1221)

```diff
-     const ir = rr => (0, kr.e)(rr.split(",")[1]);
-     let nr;
-     const Dr = (rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) => {
-       nr = {
-         DecodeBase64UrlToBinary: rr,
-         DecodeBase64UrlToString: Lr,
-         DefaultRetryStrategy: tr.DefaultRetryStrategy,
-         BaseUrl: tr.BaseUrl,
-         CorsBehavior: tr.CorsBehavior,
-         PreprocessUrl: tr.PreprocessUrl,
-         IsBase64DataUrl: pr,
-         IsFileURL: sr,
-         LoadFile: Kr,
-         LoadImage: Cr,
-         ReadFile: br,
-         RequestFile: kr,
- ... (18 more removed lines; see GitHub link above)
+ 
+     function ho(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const VU = UU.bT.iW(),
+         kU = (0, eU.e)(UU, `${yU}Tex`, qU, RU, {
+           mipped: PU.h.nearestLinearMipLinear,
+           unmipped: PU.h.nearestLinearMipNearest
+         }),
+         MU = (0, pU.m)(UU.bT, yU, (0, mU.g)({
+           width: 1,
+           height: 1
+         }));
+       MU.metadata = new UU.bT.nC, MU.metadata[CU.B] = !0, MU.billboardMode = wU.c.BILLBOARDMODE_ALL, MU.renderingGroupId = KU.b;
+       const ZU = UU.YG.add([0, 0, 0], 1, 1, MU, [0, 0, 0]);
+ ... (14 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1223-L1228` → after: `L1171-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1171-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1171-L1177) · [Before (L1223-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1223-L1228)

```diff
-         set: function(rr) {
-           tr.PreprocessUrl = rr
-         }
-       }), Object.defineProperty(nr, "CorsBehavior", {
-         get: function() {
-           return tr.CorsBehavior
+         features: oU => {
+           (0, eU.d)(oU, "planes"), nU = (0, sU.e)(oU, UU.bT, DU ? {
+             x: 1,
+             y: 1,
+             z: 1,
+             w: 1
+           } : void 0)
```

#### 73. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1230-L1235` → after: `L1179-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1179-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1179-L1190) · [Before (L1230-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1230-L1235)

```diff
-         set: function(rr) {
-           tr.CorsBehavior = rr
-         }
-       })
-     };
-     let Tr = !1;
+         unrendered: !0,
+         freeze: !0
+       });
+       return MU.material = TU, DU ? UU.YG.zRU(ZU).HnU = !1 : (0, FU.e)(MU), MU.fW.add((() => {
+         TU.dispose(!1, !0)
+       })), {
+         planeEId: ZU,
+         plane: MU,
+         texture: kU,
+         lightState: nU
+       }
+     }
```

#### 74. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1237-L1238` → after: `L1192-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1192-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1192-L1196) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1237-L1238)

```diff
-     function Jr() {
-       Tr || (Tr = !0, Dr(Fr, ir, wr, Er, Hr, lr, gr, cr, fr, xr), Rr.c.loadFile = lr, Rr.c.loadImage = gr, Nr.i.loadFile = lr)
+     function Po(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const RU = (0, KU.n)(oU, yU, qU);
+       return UU.renderingGroupId = RU ? KU.b : KU.g, RU
```

#### 75. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1241` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1199) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1241)

```diff
-   42839: (rr, Lr, tr) => {
+   41684: (UU, oU, yU) => {
```

#### 76. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1243` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1201) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1243)

```diff
-       c: () => br,
+       d: () => ZU,
```

#### 77. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1247` → after: `L1206-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1206-L1208) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1247)

```diff
-     let pr = null;
+     var qU = yU(40157),
+       RU = yU(40134),
+       DU = yU(41689);
```

#### 78. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1249-L1283` → after: `L1210-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1210-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1210-L1221) · [Before (L1249-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1249-L1283)

```diff
-     function sr() {
-       if (pr) return pr;
-       const rr = new ArrayBuffer(4),
-         Lr = new Float32Array(rr),
-         tr = new Uint32Array(rr),
-         sr = new Uint32Array(512),
-         Kr = new Uint32Array(512);
-       for (let pr = 0; pr < 256; ++pr) {
-         const rr = pr - 127;
-         rr < -24 ? (sr[pr] = 0, sr[256 | pr] = 32768, Kr[pr] = 24, Kr[256 | pr] = 24) : rr < -14 ? (sr[pr] = 1024 >> -rr - 14, sr[256 | pr] = 1024 >> -rr - 14 | 32768, Kr[pr] = -rr - 1, Kr[256 | pr] = -rr - 1) : rr <= 15 ? (sr[pr] = rr + 15 << 10, sr[256 | pr] = rr + 15 << 10 | 3 … [truncated]
-       }
-       const Cr = new Uint32Array(2048),
-         br = new Uint32Array(64),
-         kr = new Uint32Array(64);
-       for (let pr = 1; pr < 1024; ++pr) {
-         let rr = pr << 13,
- ... (19 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU, RU, DU) {
+       const VU = function(UU) {
+           return !UU.bT.engine.needPOTTextures
+         }(UU),
+         kU = VU ? DU.mipped : DU.unmipped;
+       return (0, qU.k)(UU.bT.iW(), oU, {
+         width: yU,
+         height: RU,
+         mipmaps: VU,
+         samplingMode: kU,
+         hasAlpha: !0
+       })
```

#### 79. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1288-L1292` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1225) · [Before (L1288-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1288-L1292)

```diff
-       const Lr = sr();
-       Lr.floatView[0] = rr;
-       const tr = Lr.uint32View[0],
-         pr = tr >> 23 & 511;
-       return Lr.baseTable[pr] + ((8388607 & tr) >> Lr.shiftTable[pr])
+       (0, qU.U)(UU, !0, !UU.sampler.noMipmap)
```

#### 80. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1296-L1337` → after: `L1229-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1229-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1229-L1235) · [Before (L1296-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1296-L1337)

```diff
-       const Lr = sr();
-       return Lr.uint32View[0] = Lr.mantissaTable[Lr.offsetTable[rr >> 10] + (1023 & rr)] + Lr.exponentTable[rr >> 10], Lr.floatView[0]
-     }
-   },
-   42826: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr,
-       e: () => sr,
-       i: () => pr
-     });
-     const pr = rr => {
-         const Lr = ArrayBuffer.isView(rr) ? new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength) : new Uint8Array(rr);
-         return "function" === typeof Lr.toBase64 ? Lr.toBase64() : function(rr) {
-           const Lr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let tr, pr, sr, Kr, Cr, br, kr, Sr = "",
-             Rr = 0;
- ... (26 more removed lines; see GitHub link above)
+       return {
+         diffuseTexture: UU,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: RU.m.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: RU.b.premultiplied,
+         forceDepthWrite: !0
```

#### 81. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1341-L1357` → after: `L1239-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1239-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1239-L1242) · [Before (L1341-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1341-L1357)

```diff
-     function Kr(rr, Lr, tr) {
-       try {
-         if (rr()) return Lr(), !0
-       } catch (pr) {
-         return tr?.(pr), !0
-       }
-       return !1
-     }
-     const Cr = function(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         Cr = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Kr(rr, Lr, tr)) return null;
-       const br = setInterval((() => {
-         Kr(rr, Lr, tr) ? clearInterval(br) : (sr -= pr, sr < 0 && (clearInterval(br), tr?.(new Error("Operation timed out after maximum retries. " + (Cr || "")), !0)))
-       }), pr);
- ... (1 more removed lines; see GitHub link above)
+     function ZU(UU, oU) {
+       UU.diffuseTexture.sampler.noMipmap || (0, RU.o)(UU, DU.h, {
+         lodBias: DU.e[oU]
+       })
```

#### 82. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1360` → after: `L1245-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1245-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1245-L1254) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1360)

```diff
-   42813: (rr, Lr, tr) => {
+   41749: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return "object" === typeof UU && null !== UU ? Object.assign(UU, {
+         startStep: oU
+       }) : UU
+     }
+ 
+     function RU(UU) {
+       return "object" === typeof UU && null !== UU && "startStep" in UU ? UU.startStep : null
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1363-L1508` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/303.js#L1258) · [Before (L1363-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/303.js#L1363-L1508)

```diff
-     });
-     class pr {
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(pr.CustomRequestHeaders).length > 0 || pr.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(rr) {
-         return rr = (rr = rr.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(rr) {
-         return pr.SkipRequestModificationForBabylonCDN && (rr.includes("preview.babylonjs.com") || rr.includes("cdn.babylonjs.com"))
-       }
-       static _CollectCustomizations(rr) {
-         const Lr = {
- ... (130 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L26` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L4-L6) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L4-L26)

```diff
-   42875: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr
-     });
-     var pr = tr(41029),
-       sr = tr(39332);
-     class Kr {
-       static Instantiate(rr) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[rr]) return this.RegisteredExternalClasses[rr];
-         const Lr = (0, sr.d)(rr);
-         if (Lr) return Lr;
-         pr.b.Warn(rr + " not found, you may have missed an import.");
-         const tr = rr.split(".");
-         let Kr = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let pr = 0, sr = tr.length; pr < sr; pr++) Kr = Kr[tr[pr]];
-         return "function" !== typeof Kr ? null : Kr
- ... (7 more removed lines; see GitHub link above)
+   42715: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => Ly
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L28-L42` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L8-L23) · [Before (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L28-L42)

```diff
-     var pr = tr(42648);
-     class sr {
-       static get Now() {
-         return (0, pr.n)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   42704: (rr, Lr, tr) => {
-     function pr(rr) {
-       let Lr = 1;
-       do {
-         Lr *= 2
-       } while (Lr < rr);
-       return Lr === rr
-     }
+     var qU = yU(224);
+     const RU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var DU = yU(68),
+       VU = yU(3796),
+       kU = yU(1350),
+       MU = yU.n(kU),
+       ZU = yU(21),
+       nU = yU(1744),
+       TU = yU(38),
+       hU = yU(1440),
+       PU = yU(39430),
+       pU = yU(1793),
+       mU = yU(28);
+     var CU = yU(41471),
+       wU = yU(41463);
+     const KU = 2 * Math.PI * 17;
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L45-L51` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L26-L36) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L45-L51)

```diff
-       return rr * (1 - tr) + Lr * tr
-     }
- 
-     function Kr(rr) {
-       const Lr = Cr(rr),
-         tr = br(rr);
-       return Lr - rr > rr - tr ? tr : Lr
+       const {
+         santaMarketMinX: qU,
+         santaMarketMinZ: RU,
+         santaMarketSize: DU
+       } = UU;
+       return (0, wU.e)(oU, yU, {
+         mapMinX: qU,
+         mapMaxX: qU + DU,
+         mapMinZ: RU,
+         mapMaxZ: RU + DU
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L54-L74` → after: `L39-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L39-L44) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L54-L74)

```diff
-     function Cr(rr) {
-       return rr--, rr |= rr >> 1, rr |= rr >> 2, rr |= rr >> 4, rr |= rr >> 8, rr |= rr >> 16, ++rr
-     }
- 
-     function br(rr) {
-       return rr |= rr >> 1, rr |= rr >> 2, rr |= rr >> 4, rr |= rr >> 8, (rr |= rr >> 16) - (rr >> 1)
-     }
- 
-     function kr(rr, Lr) {
-       let tr;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           tr = br(rr);
-           break;
-         case 2:
-           tr = Kr(rr);
- ... (5 more removed lines; see GitHub link above)
+     function eU(UU, oU, yU) {
+       return function(UU, oU, yU, qU, RU) {
+         const DU = yU / 3,
+           VU = UU => Math.min(2, Math.max(0, Math.floor(UU / DU)));
+         return 3 * VU(RU - oU) + 2 - VU(qU - UU)
+       }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, oU, yU)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L76-L103` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L46-L47) · [Before (L76-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L76-L103)

```diff
-     tr.d(Lr, {
-       c: () => br,
-       d: () => kr,
-       g: () => pr,
-       i: () => sr,
-       m: () => Kr
-     })
-   },
-   42866: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => wr,
-       g: () => jr,
-       j: () => Zr,
-       n: () => vr
-     });
-     var pr, sr = tr(39312),
- ... (12 more removed lines; see GitHub link above)
+     const lU = "secretSantaDistrictEntered",
+       sU = "data-here";
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L105-L194` → after: `L49-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L49-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L49-L88) · [Before (L105-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L105-L194)

```diff
-       static get BaseUrl() {
-         return yr.g.BaseUrl
-       }
-       static set BaseUrl(rr) {
-         yr.g.BaseUrl = rr
-       }
-       static get CleanUrl() {
-         return yr.g.CleanUrl
-       }
-       static set CleanUrl(rr) {
-         yr.g.CleanUrl = rr
-       }
-       static IsAbsoluteUrl(rr) {
-         return 0 === rr.indexOf("//") || -1 !== rr.indexOf("://") && (-1 !== rr.indexOf(".") && (-1 !== rr.indexOf("/") && (!(rr.indexOf(":") > rr.indexOf("/")) && (rr.indexOf("://") < rr.indexOf(".") || (0 === rr.indexOf("data:") || 0 === rr.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(rr) {
- ... (74 more removed lines; see GitHub link above)
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+       }
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       }
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
+       }
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(UU, oU, yU, qU, RU) {
+         const DU = performance.now(),
+           VU = 100 / UU.santaMarketSize,
+           kU = 4 + .008 * Math.min(1e3, DU - this.lastAt),
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L196-L197` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L90-L91) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L196-L197)

```diff
-       static ToRadians(rr) {
-         return rr * Math.PI / 180
+       dispose() {
+         this.unbind(), this.reset()
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L199-L203` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L93-L94) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L199-L203)

```diff
-       static SmoothAngleChange(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const pr = this.ToRadians(rr),
-           sr = this.ToRadians(Lr);
-         return this.ToDegrees(Math.atan2((1 - tr) * Math.sin(sr) + tr * Math.sin(pr), (1 - tr) * Math.cos(sr) + tr * Math.cos(pr)))
+       setBanner(UU) {
+         null === UU && null === this.banner || (this.banner = UU, mU.m.MT(lU, UU))
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L205-L206` → after: `L96-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L96-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L96-L137) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L205-L206)

```diff
-       static MakeArray(rr, Lr) {
-         return !0 === Lr || void 0 !== rr && null != rr ? Array.isArray(rr) ? rr : [rr] : null
+     }
+     const aU = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret"
+       },
+       OU = ["blend", "clues", "bells", "tree", "coal"],
+       JU = "secretSantaGiftedTipNext";
+     const GU = "secretSantaTipChanged";
+     class YU {
+       constructor() {
+         this.shown = null, this.count = 0, this.gq = null, this.hideTimer = null
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L208-L209` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L139-L140) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L208-L209)

```diff
-       static GetPointerPrefix(rr) {
-         return (0, Kr.n)() && !window.PointerEvent ? "mouse" : "pointer"
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L211-L212` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L142-L143) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L211-L212)

```diff
-       static SetCorsBehavior(rr, Lr) {
-         (0, yr.F)(rr, Lr)
+       getShown() {
+         return this.shown
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L214-L215` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L145-L146) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(rr, Lr) {
-         Lr.referrerPolicy = rr
+       set(UU) {
+         UU !== this.shown && (this.shown = UU, mU.m.MT(GU, UU))
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L217-L218` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L148-L149) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return yr.g.PreprocessUrl
+       clearTimers() {
+         this.gq && (clearTimeout(this.gq), this.gq = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L220-L221` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L151-L170) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L220-L221)

```diff
-       static set PreprocessUrl(rr) {
-         yr.g.PreprocessUrl = rr
+     }
+     class QU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = UU, this.minSpanMs = oU, this.element = null, this.animation = null
+       }
+       bind(UU, oU, yU) {
+         this.element = UU, this.run(oU, yU)
+       }
+       run(UU) {
+         var oU;
+         let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (oU = this.animation) || void 0 === oU || oU.cancel(), this.animation = null, !this.element || null === UU) return;
+         const qU = Math.max(1, yU, this.minSpanMs),
+           RU = qU - yU,
+           DU = UU => Math.max(0, Math.min(1, UU / qU));
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L223-L224` → after: `L172-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L172-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L172-L238) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L223-L224)

```diff
-       static LoadImage(rr, Lr, tr, pr, sr, Kr) {
-         return (0, yr.u)(rr, Lr, tr, pr, sr, Kr)
+     }
+ 
+     function AU() {
+       return new QU((UU => ({
+         opacity: .5 + .5 * UU
+       })), 5e3)
+     }
+     class HU {
+       constructor() {
+         this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(UU, oU, yU) {
+         var qU, RU;
+         this.forgetOldRoundTrips(UU);
+         const DU = UU - this.lastPressAt;
+         if (this.lastPressAt = UU, DU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || yU || UU < this.cooldownUntil || null === oU) return 0;
+ ... (51 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L226-L227` → after: `L240-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L240-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L240-L282) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L226-L227)

```diff
-       static LoadFile(rr, Lr, tr, pr, sr, Kr) {
-         return (0, yr.q)(rr, Lr, tr, pr, sr, Kr)
+     }
+     const bU = "secretSantaHudChanged",
+       xU = "SecretSantaHudShown",
+       NU = "SecretSantaMatchOrFinish",
+       zU = "SecretSantaNaughtyLock",
+       vU = ["Wrapping", "Naughty", "Cancelled"],
+       tU = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L229-L237` → after: `L284-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L284-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L284-L407) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L229-L237)

```diff
-       static async LoadFileAsync(rr) {
-         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((tr, pr) => {
-           (0, yr.q)(rr, (rr => {
-             tr(rr)
-           }), void 0, void 0, Lr, ((rr, Lr) => {
-             pr(Lr)
-           }))
-         }))
+       getView() {
+         return this.view
+       }
+       receiveMarket(UU) {
+         this.district.reset(), this.tips.clear(), this.MT({
+           ...this.view,
+           market: UU,
+           bells: 0,
+           rush: !1,
+           rushBannerAt: 0
+         })
+       }
+       receiveBells(UU) {
+         UU !== this.view.bells && this.MT({
+           ...this.view,
+           bells: UU
+ ... (108 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L239-L255` → after: `L409-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L409-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L409-L459) · [Before (L239-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L239-L255)

```diff
-       static GetAssetUrl(rr) {
-         if (!rr) return "";
-         if (pr.AssetBaseUrl && rr.startsWith(pr._DefaultAssetsUrl)) {
-           const Lr = pr.AssetBaseUrl.endsWith("/") ? pr.AssetBaseUrl.slice(0, -1) : pr.AssetBaseUrl;
-           return rr.replace(pr._DefaultAssetsUrl, Lr)
-         }
-         return rr
-       }
-       static GetBabylonScriptURL(rr, Lr) {
-         if (!rr) return "";
-         if (rr.startsWith(pr._DefaultCdnUrl))
-           if (pr.ScriptBaseUrl) {
-             const Lr = pr.ScriptBaseUrl.endsWith("/") ? pr.ScriptBaseUrl.slice(0, -1) : pr.ScriptBaseUrl;
-             rr = rr.replace(pr._DefaultCdnUrl, Lr)
-           } else if (pr._CdnVersion) {
-           const Lr = `${pr._DefaultCdnUrl}/v${pr._CdnVersion}`;
- ... (1 more removed lines; see GitHub link above)
+       clearFinishEnd() {
+         null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
+       }
+       targetFadeMs() {
+         return this.view.nextHintAt - this.targetFreshAt
+       }
+       hintMsLeft() {
+         var UU;
+         return "hunting" === (null === (UU = this.view.hint) || void 0 === UU ? void 0 : UU.santaHintState) ? this.view.nextHintAt - performance.now() : null
+       }
+       restartCountdown() {
+         const UU = this.hintMsLeft();
+         this.countdown.run(UU), this.targetGlow.run(UU, this.targetFadeMs()), this.circleFade.run(UU, this.targetFadeMs())
+       }
+       runRing(UU, oU) {
+         if (this.stopRing(), !this.ring || !this.ringFill) return;
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L259-L260` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L462-L464) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L259-L260)

```diff
-       static LoadBabylonScript(rr, Lr, tr, sr) {
-         rr = pr.GetBabylonScriptURL(rr), pr.LoadScript(rr, Lr, tr)
+       stopRing() {
+         var UU, oU, yU;
+         null === (UU = this.ringAnimation) || void 0 === UU || UU.cancel(), null === (oU = this.ringEndAnimation) || void 0 === oU || oU.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (yU = this.ring) || void 0 === yU || yU.classList.remove(...vU)
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L262-L269` → after: `L466-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L466-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L466-L491) · [Before (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L262-L269)

```diff
-       static async LoadBabylonScriptAsync(rr) {
-         return rr = pr.GetBabylonScriptURL(rr), await pr.LoadScriptAsync(rr)
-       }
-       static _LoadScriptNative(rr, Lr, tr, sr) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const rr = "Loading a script as an ES module is not supported in Babylon Native";
-             return void tr?.(rr, new Error(rr))
+     }
+ 
+     function LU(UU, oU) {
+       return 0 === UU || oU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? oU : Math.min(UU, oU)
+     }
+     var IU = yU(1548);
+     const BU = "secretSantaControlsShown",
+       jU = (0, DU.memo)((function(UU) {
+         let {
+           controller: oU
+         } = UU;
+         const {
+           isTouchScreen: yU
+         } = (0, ZU.q)(["isTouchScreen"]), qU = (0, nU.y)(), {
+           t: RU
+         } = (0, hU.J)(), VU = (0, pU.l)(bU, oU.getView()).shown, kU = (0, PU.m)(), [mU] = (0, DU.useState)((() => {
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L271-L275` → after: `L493-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L493-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L493-L542) · [Before (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L271-L275)

```diff
-           pr.LoadFile(rr, (rr => {
-             try {
-               Function(rr).apply(null), Lr && Lr()
-             } catch (pr) {
-               tr && tr("LoadScript Error", pr)
+         }), [VU, KU, CU]), (0, DU.useEffect)((() => {
+           !lU || kU || eU.current || (eU.current = !0, TU.k.setItem(BU, mU + 1))
+         }), [lU, kU, mU]), (0, PU.n)(lU ? "secretSanta" : null, kU, (() => {
+           wU(!0)
+         })), lU ? (0, IU.jsxs)("div", {
+           className: MU()("ControlsTutorialDiv", {
+             Covered: kU
+           }),
+           children: [(0, IU.jsx)(PU.k, {}), (0, IU.jsx)(PU.c, {
+             header: "Jump",
+             noaAction: "jump"
+           }), (0, IU.jsx)(PU.c, {
+             header: RU("secretSantaHud:givePresent"),
+             noaAction: "alt-fire"
+           }), qU && (0, IU.jsx)(PU.c, {
+             header: RU("controller:tutorialPause"),
+ ... (34 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L277-L279` → after: `L544-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L544-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L544-L693) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L277-L279)

```diff
-           }), void 0, void 0, !1, ((rr, Lr) => {
-             tr && tr("LoadScript Error", Lr)
-           }))
+           })]
+         }), yU > 0 && (0, IU.jsx)(iU, {
+           endsAt: yU
+         })]
+       })
+     }));
+ 
+     function iU(UU) {
+       let {
+         endsAt: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, hU.J)(), qU = (0, WU.m)(oU);
+       return qU <= 0 ? null : (0, IU.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L281-L290` → after: `L695-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L695-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L695-L802) · [Before (L281-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L281-L290)

```diff
-       }
-       static _LoadScriptWeb(rr, Lr, tr, pr) {
-         let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
-           try {
-             importScripts(rr), Lr && Lr()
-           } catch (kr) {
-             tr?.(`Unable to load script '${rr}' in worker`, kr)
-           }
-           return
+       },
+       Co = (0, DU.memo)((function(UU) {
+         var oU, yU, qU;
+         let {
+           controller: RU,
+           market: VU,
+           hint: kU,
+           nextHintAt: ZU,
+           pulse: nU,
+           rush: TU
+         } = UU;
+         const {
+           t: PU
+         } = (0, hU.J)(), pU = (0, Vo.i)("hiddenPlayerNames"), mU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.santaHintState) && void 0 !== oU ? oU : "none", CU = null !== (yU = null === kU || void 0 === kU ? void 0 : kU.santaHintTargetName) && void 0 !== yU ? yU : … [truncated]
+           className: "SecretSantaTargetName",
+           children: (0, ko.h)(CU, pU)
+ ... (92 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L292-L347` → after: `L804-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L804-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L804-L1003) · [Before (L292-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L292-L347)

```diff
-         if (!(0, Kr.n)()) return void tr?.(`Cannot load script '${rr}' outside of a window or a worker`);
-         const Cr = document.getElementsByTagName("head")[0],
-           br = document.createElement("script");
-         sr ? (br.setAttribute("type", "module"), br.innerText = rr) : (br.setAttribute("type", "text/javascript"), br.setAttribute("src", rr)), pr && (br.id = pr), br.onload = () => {
-           Lr && Lr()
-         }, br.onerror = Lr => {
-           tr && tr(`Unable to load script '${rr}'`, Lr)
-         }, Cr.appendChild(br)
-       }
-       static async LoadScriptAsync(rr, Lr) {
-         return await new Promise(((tr, pr) => {
-           this.LoadScript(rr, (() => {
-             tr()
-           }), ((rr, Lr) => {
-             pr(Lr || new Error(rr))
-           }), Lr)
- ... (40 more removed lines; see GitHub link above)
+       }), [kU]);
+       return (0, IU.jsxs)(IU.Fragment, {
+         children: [(0, IU.jsx)("div", {
+           ref: MU,
+           className: "SecretSantaClueCountdown",
+           "aria-hidden": "true",
+           children: ZU && ZU.width > 8 && ZU.height > 8 && (0, IU.jsx)("svg", {
+             viewBox: `0 0 ${ZU.width} ${ZU.height}`,
+             children: (0, IU.jsx)("path", {
+               ref: oU.bindCountdown,
+               d: `M${ZU.width/2} 2H${ZU.width-2}V${ZU.height-2}H2V2Z`,
+               pathLength: 1,
+               strokeWidth: 4,
+               style: {
+                 strokeDasharray: 1,
+                 strokeDashoffset: 1
+ ... (184 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L349-L356` → after: `L1005-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1005-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1005-L1221) · [Before (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L349-L356)

```diff
-       }
-       static UnregisterTopRootEvents(rr, Lr) {
-         for (let pr = 0; pr < Lr.length; pr++) {
-           const sr = Lr[pr];
-           rr.removeEventListener(sr.name, sr.handler);
-           try {
-             rr.parent && rr.parent.removeEventListener(sr.name, sr.handler)
-           } catch (tr) {}
+       }(DU, VU) : null;
+       return (0, IU.jsxs)("div", {
+         ref: qU.bindMap,
+         className: MU()("SecretSantaMinimap", `State-${TU}`, {
+           WithCircle: null !== mU
+         }),
+         children: [(0, IU.jsx)("img", {
+           className: "SecretSantaMinimapTerrain",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
+           alt: "",
+           draggable: !1
+         }), (0, IU.jsx)("div", {
+           className: "SecretSantaMinimapGrid",
+           children: pU.map(((UU, oU) => (0, IU.jsxs)("div", {
+             className: MU()("SecretSantaDistrict", `District-${UU}`, {
+               Target: oU === PU
+ ... (201 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L359-L387` → after: `L1224-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1224-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1224-L1242) · [Before (L359-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L359-L387)

```diff
-       static async DumpFramebuffer(rr, Lr, tr, pr) {
-         throw (0, Sr.k)("DumpTools")
-       }
-       static DumpData(rr, Lr, tr, pr) {
-         throw (0, Sr.k)("DumpTools")
-       }
-       static async DumpDataAsync(rr, Lr, tr) {
-         throw (0, Sr.k)("DumpTools")
-       }
-       static _IsOffScreenCanvas(rr) {
-         return void 0 !== rr.convertToBlob
-       }
-       static ToBlob(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           sr = arguments.length > 3 ? arguments[3] : void 0;
-         pr._IsOffScreenCanvas(rr) || rr.toBlob || (rr.toBlob = function(rr, Lr, tr) {
- ... (13 more removed lines; see GitHub link above)
+     }
+ 
+     function vo(UU, oU, yU) {
+       const qU = null === yU ? "" : `${Math.ceil(yU)}px`;
+       UU.style.getPropertyValue(oU) !== qU && UU.style.setProperty(oU, qU)
+     }
+ 
+     function to(UU) {
+       const oU = document.querySelector(`.${uU.h}`),
+         yU = new ResizeObserver(UU);
+       for (const DU of [document.querySelector(`.${uU.e}`), oU]) DU && yU.observe(DU);
+       const qU = new MutationObserver(UU),
+         RU = null === oU || void 0 === oU ? void 0 : oU.querySelector(".TopRightElementsRight");
+       return RU && qU.observe(RU, {
+         childList: !0,
+         subtree: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L389-L398` → after: `L1244-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1244-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1244-L1265) · [Before (L389-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L389-L398)

```diff
-       static DownloadBlob(rr, Lr) {
-         if ("download" in document.createElement("a")) {
-           if (!Lr) {
-             const rr = new Date;
-             Lr = "screenshot_" + ((rr.getFullYear() + "-" + (rr.getMonth() + 1)).slice(2) + "-" + rr.getDate() + "_" + rr.getHours() + "-" + ("0" + rr.getMinutes()).slice(-2)) + ".png"
-           }
-           pr.Download(rr, Lr)
-         } else if (rr && "undefined" !== typeof URL) {
-           const Lr = URL.createObjectURL(rr),
-             tr = window.open("");
+     }
+ 
+     function go() {
+       const UU = `.${uU.h}`,
+         oU = document.querySelectorAll(`.${uU.e}, ${UU} .TopRightIcon:not(.TopRightTray *), ${UU} .CondensedSocialBarInner`);
+       return Array.from(oU, (UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0 && UU.height > 0))
+     }
+     const Lo = (0, DU.memo)((function(UU) {
+       let {
+         controller: oU,
+         status: yU,
+         endsAt: qU,
+         bells: RU,
+         treeLitAt: VU,
+         rush: kU,
+         rushBannerAt: MU
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L400-L419` → after: `L1267-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1267-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1267-L1293) · [Before (L400-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L400-L419)

```diff
-           const pr = tr.document.createElement("img");
-           pr.onload = function() {
-             URL.revokeObjectURL(Lr)
-           }, pr.src = Lr, tr.document.body.appendChild(pr)
-         }
-       }
-       static EncodeScreenshotCanvasData(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           sr = arguments.length > 3 ? arguments[3] : void 0,
-           Kr = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof sr && Lr) {
-           if (Lr) {
-             if (pr._IsOffScreenCanvas(rr)) return void rr.convertToBlob({
-               type: tr,
-               quality: Kr
-             }).then((rr => {
- ... (4 more removed lines; see GitHub link above)
+           const oU = document.documentElement;
+           let yU = 0,
+             qU = window.innerWidth;
+           const RU = () => {
+               UU.style.removeProperty("top");
+               const qU = go(),
+                 RU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !bo.some((oU => UU.classList.contains(oU))))),
+                 DU = UU.getBoundingClientRect(),
+                 VU = RU.map((UU => {
+                   const oU = DU.left + UU.offsetLeft,
+                     yU = DU.top + UU.offsetTop;
+                   return {
+                     left: oU,
+                     right: oU + UU.offsetWidth,
+                     top: yU,
+                     bottom: yU + UU.offsetHeight
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L422-L423` → after: `L1312-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1312-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1312-L1326) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L422-L423)

```diff
-             const sr = rr.toDataURL(tr, Kr);
-             Lr(sr)
+           MU.observe(UU, {
+             childList: !0,
+             subtree: !0,
+             characterData: !0
+           });
+           const ZU = new MutationObserver((UU => {
+               UU.some((UU => UU.target instanceof Element && UU.target.classList.contains("Chat"))) && RU()
+             })),
+             nU = document.querySelector(".TopLeftElements");
+           return nU && ZU.observe(nU, {
+             attributes: !0,
+             attributeFilter: ["class"],
+             subtree: !0
+           }), window.addEventListener("resize", DU), () => {
+             VU.disconnect(), kU(), MU.disconnect(), ZU.disconnect(), window.removeEventListener("resize", DU), oU.style.removeProperty("--ss-top-bar-bottom")
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L425-L435` → after: `L1328-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1328-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1328-L1464) · [Before (L425-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L425-L435)

```diff
-         } else this.ToBlob(rr, (function(rr) {
-           rr && pr.DownloadBlob(rr, sr), Lr && Lr("")
-         }), tr, Kr)
-       }
-       static Download(rr, Lr) {
-         if ("undefined" === typeof URL) return;
-         const tr = window.URL.createObjectURL(rr),
-           pr = document.createElement("a");
-         document.body.appendChild(pr), pr.style.display = "none", pr.href = tr, pr.download = Lr, pr.addEventListener("click", (() => {
-           pr.parentElement && pr.parentElement.removeChild(pr)
-         })), pr.click(), window.URL.revokeObjectURL(tr)
+         }), [UU])
+       }(nU), (0, IU.jsxs)("div", {
+         ref: TU,
+         className: "SecretSantaTop",
+         children: [(0, IU.jsxs)("div", {
+           className: "SecretSantaTopBar",
+           children: [(0, IU.jsx)(Io, {
+             endsAt: qU,
+             rush: kU
+           }), yU && (0, IU.jsxs)("span", {
+             className: "SecretSantaScore",
+             children: [(0, IU.jsxs)("span", {
+               className: "SecretSantaPoints",
+               children: [(0, IU.jsx)(EU.c, {
+                 name: "star"
+               }), " ", yU.santaStatusPoints]
+ ... (121 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L437-L438` → after: `L1466-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1466-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1466-L1570) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L437-L438)

```diff
-       static BackCompatCameraNoPreventDefault(rr) {
-         return "boolean" === typeof rr[0] ? rr[0] : "boolean" === typeof rr[1] && rr[1]
+     }
+ 
+     function oy(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const yU = .45 * oU;
+       return [{
+         texture: "square_particle",
+         ...Uy(UU, yU, 1.4 * oU),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * oU,
+         maxSize: .34 * oU,
+ ... (89 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L440-L441` → after: `L1572-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1572-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1572-L1617) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L440-L441)

```diff
-       static CreateScreenshot(rr, Lr, tr, pr) {
-         throw (0, Sr.k)("ScreenshotTools")
+     }
+     var qy = yU(99);
+     const Ry = "harp_pling",
+       Dy = "cloth1",
+       Vy = [
+         [0, .55, 1],
+         [110, .55, 1.5]
+       ],
+       ky = [
+         [0, .5, 1],
+         [85, .5, 1.26],
+         [170, .5, 1.5],
+         [255, .45, 2]
+       ],
+       My = [
+         [0, .5, 1.5],
+ ... (30 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L443-L444` → after: `L1619-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1619-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1619-L1650) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(rr, Lr, tr) {
-         throw (0, Sr.k)("ScreenshotTools")
+     }
+     class my {
+       constructor(UU, oU) {
+         this.api = UU, this.localPlayerId = oU, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qy.isMobile)() ? .6 : 1, UU.preloadSounds([Ry, ny, Dy])
+       }
+       reset() {
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L446-L447` → after: `L1652-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1652-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1652-L1664) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(rr, Lr, tr, pr) {
-         throw (0, Sr.k)("ScreenshotTools")
+       wrapStarted() {
+         this.api.playSound(this.localPlayerId, Dy, .5, 1.2)
+       }
+       setBells(UU) {
+         this.bells = UU;
+         const oU = Ty[UU],
+           [yU, qU] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((UU, RU) => {
+           var DU;
+           const [VU, kU] = null !== (DU = oU[RU]) && void 0 !== DU ? DU : [0, 1], MU = Math.min(1, VU * yU), ZU = kU * qU;
+           var nU;
+           (0 === MU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = MU, MU > 0 && ZU !== UU.rate) && (UU.rate = ZU, null === (nU = UU.sound) || void 0 === nU || nU.rate(ZU))
+         }))
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L449-L450` → after: `L1666-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1666-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1666-L1680) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(rr, Lr, tr) {
-         throw (0, Sr.k)("ScreenshotTools")
+       receiveFx(UU) {
+         let {
+           santaFxKind: oU,
+           santaFxAt: yU
+         } = UU;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === oU) yU && this.burst(oy(yU));
+           else if ("toTunnel" === oU) this.later(300, (() => {
+           const [UU, oU, yU] = this.ahead();
+           this.burst([yy([UU, oU - 1, yU], 36)])
+         }));
+         else {
+           const [UU, oU, yU] = this.ahead();
+           this.burst(oy([UU, oU - .6, yU], .8))
+         }
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L452-L453` → after: `L1682-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1682-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1682-L1698) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, ar.d)()
+       frame(UU) {
+         const {
+           cameraPosition: oU,
+           cameraDirection: yU
+         } = UU;
+         this.camera[0] = oU[0], this.camera[1] = oU[1], this.camera[2] = oU[2], this.look[0] = yU[0], this.look[1] = yU[1], this.look[2] = yU[2];
+         const qU = performance.now(),
+           RU = Math.min(.1, (qU - (this.lastFrameAt || qU)) / 1e3);
+         this.lastFrameAt = qU;
+         for (const VU of this.layers) {
+           if (0 === VU.volume && 0 === VU.target && !VU.sound) continue;
+           VU.target > 0 && !VU.sound && (VU.sound = this.api.playSound(this.localPlayerId, ny, 0, VU.rate, void 0, !0));
+           const UU = (VU.target > VU.volume ? 3 : 1.2) * RU;
+           var DU;
+           if (VU.volume = VU.target > VU.volume ? Math.min(VU.target, VU.volume + UU) : Math.max(VU.target, VU.volume - UU), VU.volume <= 0 && 0 === VU.target) this.silence(VU);
+           else null === (DU = VU.sound) || void 0 === DU || DU.setRelativeVolume(VU.volume)
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L455-L456` → after: `L1700-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1700-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1700-L1729) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L455-L456)

```diff
-       static IsBase64(rr) {
-         return (0, yr.m)(rr)
+       dispose() {
+         for (const UU of this.timers) window.clearTimeout(UU);
+         this.timers.clear();
+         for (const UU of this.layers) UU.target = 0, this.silence(UU)
+       }
+       silence(UU) {
+         var oU;
+         null === (oU = UU.sound) || void 0 === oU || oU.stop(), UU.sound = null, UU.volume = 0
+       }
+       stopLater(UU) {
+         const oU = UU.sound,
+           yU = window.setTimeout((() => {
+             this.timers.delete(yU), UU.sound === oU && 0 === UU.target && this.silence(UU)
+           }), UU.volume / 1.2 * 1e3 + 150);
+         this.timers.add(yU)
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L458-L459` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1731-L1732) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L458-L459)

```diff
-       static DecodeBase64(rr) {
-         return (0, yr.c)(rr)
+       burst(UU) {
+         for (const oU of UU) this.api.playParticleEffect(py(oU, this.particleShare))
```

#### 39. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L461-L462` → after: `L1734-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1734-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1734-L1749) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L461-L462)

```diff
-       static get errorsCount() {
-         return Cr.b.errorsCount
+     }
+     class Cy {
+       constructor(UU) {
+         this.api = UU, this.wait = null
+       }
+       HT(UU) {
+         const oU = performance.now();
+         this.wait = {
+           min: UU.santaFlyoverMin,
+           max: UU.santaFlyoverMax,
+           start: UU.santaFlyoverStart,
+           until: oU + UU.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: oU
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L464-L465` → after: `L1751-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1751-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1751-L1777) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L464-L465)

```diff
-       static Log(rr) {
-         Cr.b.Log(rr)
+       frame(UU) {
+         const oU = this.wait;
+         if (!oU) return;
+         const yU = performance.now(),
+           qU = yU - oU.lastFrameAt;
+         oU.lastFrameAt = yU, yU > oU.until ? this.wait = null : null !== oU.loadedAt ? (oU.settledFrames = qU <= 60 ? oU.settledFrames + 1 : 0, oU.settledFrames >= 6 && yU - oU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
+       }
+       isLoaded(UU, oU) {
+         let {
+           min: yU,
+           max: RU,
+           start: DU
+         } = UU;
+         if (oU[0] < yU[0] || oU[0] > RU[0] || oU[2] < yU[2] || oU[2] > RU[2]) return !1;
+         const VU = qU.f.rT,
+           kU = UU => UU.map((UU => Math.floor(UU / VU))),
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L467-L468` → after: `L1779-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1779-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1779-L1815) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L467-L468)

```diff
-       static Warn(rr) {
-         Cr.b.Warn(rr)
+     }
+     var wy = yU(41875),
+       Ky = yU(1569);
+     class Fy {
+       constructor(UU) {
+         this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.CT()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.CT()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.CT()
+       }
+       resend() {
+         this.sent = null, this.CT()
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L470-L471` → after: `L1817-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1817-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1817-L1894) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L470-L471)

```diff
-       static Error(rr) {
-         Cr.b.Error(rr)
+     }
+     var ey = yU(42149);
+     const ly = [20, 9, 20],
+       sy = [8, 12],
+       ry = .3,
+       ay = [.05, .13],
+       Oy = {
+         kind: "smokePuff"
+       },
+       Jy = [245, 250, 255],
+       Gy = {
+         capacity: 900,
+         perS: 80
+       },
+       Yy = {
+         capacity: 360,
+ ... (62 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L473-L474` → after: `L1896-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1896-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1896-L1957) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L473-L474)

```diff
-       static get LogCache() {
-         return Cr.b.LogCache
+     }
+     var Ay = yU(39513);
+     const Hy = [{
+         icon: "user-secret",
+         title: "secretSantaHud:introHideTitle",
+         line: "secretSantaHud:introHide"
+       }, {
+         icon: "gift",
+         title: "secretSantaHud:introFindTitle",
+         line: "secretSantaHud:introFind"
+       }, {
+         icon: "eyes",
+         title: "secretSantaHud:introWatchTitle",
+         line: "secretSantaHud:introWatch"
+       }],
+       by = (0, DU.memo)((function() {
+ ... (46 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L476-L477` → after: `L1959-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1959-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1959-L1960) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L476-L477)

```diff
-       static ClearLogCache() {
-         Cr.b.ClearLogCache()
+       isFirstMatches() {
+         return this.introCount() < 3
```

#### 45. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L479-L480` → after: `L1962-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1962-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1962-L1963) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L479-L480)

```diff
-       static set LogLevels(rr) {
-         Cr.b.LogLevels = rr
+       receiveFlyover(UU) {
+         this.armedUntil = performance.now() + UU + 3e3
```

#### 46. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L482-L483` → after: `L1965-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1965-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1965-L1967) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L482-L483)

```diff
-       static set PerformanceLogLevel(rr) {
-         (rr & pr.PerformanceUserMarkLogLevel) !== pr.PerformanceUserMarkLogLevel ? (rr & pr.PerformanceConsoleLogLevel) !== pr.PerformanceConsoleLogLevel ? (pr.StartPerformanceCounter = pr._StartPerformanceCounterDisabled, pr.EndPerformanceCounter = pr._EndPerformanceCounterDisab … [truncated]
+       close() {
+         const UU = performance.now();
+         this.closable(UU) && this.fadeOut(UU, 1)
```

#### 47. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L485-L491` → after: `L1969-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1969-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1969-L1984) · [Before (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L485-L491)

```diff
-       static _StartPerformanceCounterDisabled(rr, Lr) {}
-       static _EndPerformanceCounterDisabled(rr, Lr) {}
-       static _StartUserMark(rr) {
-         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!pr._Performance) {
-           if (!(0, Kr.n)()) return;
-           pr._Performance = window.performance
+       frame(UU) {
+         const oU = performance.now(),
+           yU = this.snowAlpha(oU);
+         if ("off" === this.stage) {
+           if (!(yU >= 1 && (!UU || oU < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", oU)
+         }
+         const qU = Math.min(1, (oU - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (yU >= 1) return void this.draw(qU);
+           if (!(oU < this.armedUntil)) return yU > 0 ? void this.draw(qU * yU) : (this.setStage("off", oU), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(oU, qU)
+         }
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(oU)), this.snowCleared ||= yU <= 0, !(oU >= this.introUntil || this.snowCleared && yU > 0)) return void this.draw(qU);
+           this.fadeOut(oU, this.drawn)
```

#### 48. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L493` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1986-L1987) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L493)

```diff
-         Lr && pr._Performance.mark && pr._Performance.mark(rr + "-Begin")
+         const RU = this.outFrom * (1 - (oU - this.stageAt) / 200);
+         RU <= 0 && this.setStage("off", oU), this.draw(Math.max(0, RU))
```

#### 49. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L495-L496` → after: `L1989-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1989-L1990) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L495-L496)

```diff
-       static _EndUserMark(rr) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && pr._Performance.mark && (pr._Performance.mark(rr + "-End"), pr._Performance.measure(rr, rr + "-Begin", rr + "-End"))
+       closable(UU) {
+         return "intro" === this.stage && UU - this.stageAt >= 1e3
```

#### 50. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L498-L500` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1992-L1993) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L498-L500)

```diff
-       static _StartPerformanceConsole(rr) {
-         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Lr && (pr._StartUserMark(rr, Lr), console.time && console.time(rr))
+       setStage(UU, oU) {
+         this.stage = UU, this.stageAt = oU, this.drawClosable(!1)
```

#### 51. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L502-L504` → after: `L1995-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1995-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1995-L1997) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L502-L504)

```diff
-       static _EndPerformanceConsole(rr) {
-         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Lr && (pr._EndUserMark(rr, Lr), console.timeEnd(rr))
+       startIntro(UU, oU) {
+         const yU = this.introCount();
+         TU.k.setItem(xy, yU + 1), this.introUntil = UU + (yU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * oU
```

#### 52. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L506-L512` → after: `L1999-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L1999-L2000) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L506-L512)

```diff
-       static _StartMarkNative(rr) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (pr._NativePerformanceCounterHandles.has(rr)) pr.Warn(`Performance counter with name ${rr} is already started.`);
-           else {
-             const Lr = _native.startPerformanceCounter(rr);
-             pr._NativePerformanceCounterHandles.set(rr, Lr)
-           }
+       fadeOut(UU, oU) {
+         this.outFrom = Math.max(0, oU), this.setStage("out", UU)
```

#### 53. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L514-L518` → after: `L2002-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2002-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2002-L2004) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L514-L518)

```diff
-       static _EndMarkNative(rr) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const Lr = pr._NativePerformanceCounterHandles.get(rr);
-           Lr ? (_native.endPerformanceCounter(Lr), pr._NativePerformanceCounterHandles.delete(rr)) : pr.Warn(`Performance counter with name ${rr} was not started.`)
-         }
+       introCount() {
+         var UU;
+         return null !== (UU = TU.k.getItem(xy)) && void 0 !== UU ? UU : 0
```

#### 54. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L520-L521` → after: `L2006-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2006-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2006-L2012) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L520-L521)

```diff
-       static get Now() {
-         return kr.b.Now
+       snowAlpha(UU) {
+         var oU, yU, qU, RU;
+         (null === (oU = this.fade) || void 0 === oU || !oU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${Ay.b}]`));
+         const DU = null === (yU = this.fade) || void 0 === yU ? void 0 : yU.style;
+         if (!DU || "none" === DU.display) return 0;
+         const VU = null !== (qU = null === (RU = DU.backgroundColor.match(/\d+/g)) || void 0 === RU ? void 0 : RU.slice(0, 3).map(Number)) && void 0 !== qU ? qU : [];
+         return 3 === VU.length && VU.every((UU => UU >= 200)) && Number(DU.opacity) || 0
```

#### 55. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L523-L559` → after: `L2014-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2014-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2014-L2016) · [Before (L523-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L523-L559)

```diff
-       static GetClassName(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = null;
-         if (!Lr && rr.getClassName) tr = rr.getClassName();
-         else {
-           if (rr instanceof Object) {
-             tr = (Lr ? rr : Object.getPrototypeOf(rr)).constructor.__bjsclassName__
-           }
-           tr || (tr = typeof rr)
-         }
-         return tr
-       }
-       static First(rr, Lr) {
-         for (const tr of rr)
-           if (Lr(tr)) return tr;
-         return null
- ... (21 more removed lines; see GitHub link above)
+       draw(UU) {
+         const oU = Math.round(100 * UU) / 100;
+         this.element && oU !== this.drawn && (this.drawn = oU, this.element.style.opacity = String(oU), this.element.style.display = oU > 0 ? "flex" : "none")
```

#### 56. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L561-L562` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2018-L2019) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, Kr.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       drawClosable(UU) {
+         this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
```

#### 57. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L566-L568` → after: `L2063-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2063-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2063-L2197) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L566-L568)

```diff
-     function vr(rr, Lr) {
-       return tr => {
-         tr.__bjsclassName__ = rr, tr.__bjsmoduleName__ = null != Lr ? Lr : null
+     function gy(UU) {
+       document.body.classList.toggle("SecretSantaPodium", UU)
+     }
+     const Ly = function(UU, oU, yU, qU) {
+       let {
+         localPlayerId: RU
+       } = qU;
+       const kU = new gU((() => {
+           var UU;
+           null === (UU = mU) || void 0 === UU || UU.wrapStarted()
+         })),
+         MU = new Ny,
+         ZU = [0, 0, 0];
+       let nU = null;
+       const TU = [0, 0, 0],
+         hU = [0, 0, 0];
+ ... (119 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L571-L576` → after: `L2200-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2200-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2200-L2209) · [Before (L571-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L571-L576)

```diff
-     pr = Zr, Zr.AssetBaseUrl = "", Zr.UseCustomRequestHeaders = !1, Zr.CustomRequestHeaders = Rr.e.CustomRequestHeaders, Zr.GetDOMTextContent = Kr.e, Zr._DefaultCdnUrl = "https://cdn.babylonjs.com", Zr._CdnVersion = "9.28.0", Zr._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const Lr = document.createElement("a");
-       return Lr.href = rr, Lr.href
-     } : "function" === typeof URL && "object" === typeof location ? rr => new URL(rr, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, Zr.NoneLogLevel = Cr.b.NoneLogLevel, Zr.MessageLogLevel = Cr.b.MessageLogLevel, Zr.WarningLogLevel = Cr.b.WarningLogLevel, Zr.ErrorLogLevel = Cr.b.ErrorLogLevel, Zr.AllLogLevel = Cr.b.AllLogLevel, Zr.IsWindowObjectExist = Kr.n, Zr.PerformanceNoneLogLevel = 0, Zr.Performanc … [truncated]
+   },
+   42149: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU,
+       e: () => DU
+     });
+     const qU = 1 / .6,
+       RU = {
+         kind: "smokePuff"
+       };
```

#### 59. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L579-L606` → after: `L2212-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2212-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2212-L2252) · [Before (L579-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L579-L606)

```diff
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = rr, this.index = pr - 1, this._done = !1, this._fn = Lr, this._successCallback = tr
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
-         this._done = !0, this._successCallback()
-       }
-       static Run(rr, Lr, tr) {
-         const pr = new wr(rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
-         return pr.executeNext(), pr
-       }
-       static SyncAsyncForLoop(rr, Lr, tr, pr, sr) {
-         let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return wr.Run(Math.ceil(rr / Lr), (pr => {
- ... (12 more removed lines; see GitHub link above)
+         this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
+       }
+       emit(UU, oU, yU) {
+         let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
+           const [
+             [yU, DU, VU],
+             [kU, MU, ZU]
+           ] = UU.colours;
+           return {
+             texture: UU.soft ? RU : "square_particle",
+             capacity: oU,
+             minLifeTime: UU.life[0] / qU,
+             maxLifeTime: UU.life[1] / qU,
+             minEmitPower: UU.power[0] * qU,
+             maxEmitPower: UU.power[1] * qU,
+ ... (25 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L609` → after: `L2255-L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2255-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2255-L2261) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L609)

```diff
-     let xr = !1;
+   },
+   41875: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
+     });
+     const qU = 1400,
+       RU = .45;
```

#### 61. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L611-L612` → after: `L2263-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2263-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/304.js#L2263-L2264) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/304.js#L611-L612)

```diff
-     function jr() {
-       xr || (xr = !0, Zr.Mix = er.i, Zr.IsExponentOfTwo = er.g, Nr.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     function DU(UU) {
+       return UU < qU ? Math.pow(qU / UU, RU) : 1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   43212: (rr, Lr, tr) => {
+   44254: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L6)

```diff
-       b: () => pr
+       b: () => DU,
+       d: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L9-L18) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L8)

```diff
-     let pr = !1
+     var qU = yU(2351);
+     let RU = !1;
+ 
+     function DU() {
+       RU = !0
+     }
+ 
+     function VU() {
+       RU && (RU = !1, (0, qU.e)())
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L10` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L20) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L10)

```diff
-   42771: (rr, Lr, tr) => {
+   44093: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L12` → after: `L22-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L22-L39) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L12)

```diff
-       c: () => Br
+       A: () => vU,
+       B: () => AU,
+       D: () => zU,
+       H: () => QU,
+       J: () => SU,
+       M: () => jU,
+       O: () => bU,
+       d: () => dU,
+       f: () => gU,
+       i: () => GU,
+       j: () => uU,
+       l: () => YU,
+       n: () => JU,
+       o: () => tU,
+       q: () => HU,
+       u: () => NU,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L14-L79` → after: `L41-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L41-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L41-L85) · [Before (L14-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L14-L79)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39312),
-       Cr = tr(39282),
-       br = tr(39303),
-       kr = tr(40150),
-       Sr = tr(42790);
-     class Rr {
-       get wrapU() {
-         return this._wrapU
-       }
-       set wrapU(rr) {
-         this._wrapU = rr
-       }
-       get wrapV() {
-         return this._wrapV
- ... (50 more removed lines; see GitHub link above)
+     var qU = yU(1744),
+       RU = yU(28),
+       DU = yU(1560),
+       VU = yU(3725),
+       kU = yU(6316),
+       MU = yU(6282),
+       ZU = yU(5311);
+     let nU, TU = !1,
+       hU = !1,
+       PU = !1,
+       pU = !1;
+     const mU = 1300,
+       CU = 3e3;
+     let wU = 0,
+       KU = !1,
+       FU = !1,
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L81-L82` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L87-L91) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+     }
+ 
+     function HU(UU) {
+       return OU.add(UU), () => {
+         OU.delete(UU)
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L84-L86` → after: `L93-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L93-L105) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L84-L86)

```diff
-       updateSamplingMode(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(rr, this._texture, this._texture.generateMipMaps && Lr)
+     }
+ 
+     function bU() {
+       (0, kU.k)(VU.x.Menu, (0, DU.v)() ? 0 : VU.x.Menu)
+     }
+ 
+     function xU() {
+       FU = !1, eU = 0, bU(), jU()
+     }
+ 
+     function NU(UU) {
+       return aU.add(UU), () => {
+         aU.delete(UU)
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L88-L89` → after: `L107-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L107-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L107-L253) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+     }
+ 
+     function zU(UU) {
+       hU = !1, UU !== TU && (TU = UU, pU = !1, clearTimeout(nU), PU = !TU && sU, TU ? (KU = !1, FU = !1, eU = 0) : QU() && !sU && (FU = !0), sU = !1, TU && !QU() && EU(), cU(), PU && jU())
+     }
+ 
+     function vU(UU) {
+       UU !== KU && (KU = UU, UU || jU())
+     }
+ 
+     function tU() {
+       hU = !1, pU || !0 !== (0, ZU.g)() || (pU = !0, clearTimeout(nU), nU = setTimeout(LU, mU))
+     }
+ 
+     function gU() {
+       return (!hU || performance.now() - wU > CU) && (hU = (0, MU.I)().lockPointer(), wU = performance.now()), hU
+ ... (131 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L91-L92` → after: `L255-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L255-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L255-L357) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+     }
+ 
+     function VU(UU) {
+       const {
+         terrainOpaque: oU,
+         terrainTransparent: yU,
+         earthSky: qU,
+         skyMeshes: RU,
+         regular: DU,
+         thin: VU,
+         line: kU,
+         text: MU,
+         particles: ZU
+       } = UU;
+       return oU + yU + qU + RU + DU + VU + kU + MU + ZU
+     }
+ ... (87 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L95-L97` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L360-L373) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L95-L97)

```diff
-     var Nr, yr = tr(42797),
-       qr = tr(42666);
-     let Br = (() => {
+   },
+   44235: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(6298),
+       RU = yU(6296),
+       DU = yU(43998),
+       VU = yU(44010);
+     const kU = new Set(qU.T),
+       MU = qU.T.map((UU => (new TextEncoder).encode(UU))),
+       ZU = new Map;
+ 
+     function nU(UU, oU) {
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L99-L362` → after: `L375-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L375-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L375-L465) · [Before (L99-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L99-L362)

```diff
-       let Lr, tr, Sr, Nr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr = Rr,
-         Jr = [],
-         Wr = [],
-         Pr = [],
-         or = [],
-         Or = [],
-         Ar = [],
-         dr = [],
-         Ir = [],
-         Xr = [],
-         Mr = [],
-         hr = [],
-         mr = [],
-         Gr = [],
-         Qr = [],
-         Vr = [],
- ... (248 more removed lines; see GitHub link above)
+       return null === (yU = ZU.get(UU)) || void 0 === yU ? void 0 : yU[oU]
+     }(0, VU.n)(qU.qc.NewOtherEntitySettings, (UU => {
+       UU.payloadKind === RU.sc.Msgpack && MU.some((oU => function(UU, oU) {
+         const yU = oU[0];
+         for (let qU = UU.indexOf(yU); - 1 !== qU && qU + oU.length <= UU.length; qU = UU.indexOf(yU, qU + 1)) {
+           let yU = 1;
+           for (; yU < oU.length && UU[qU + yU] === oU[yU];) yU++;
+           if (yU === oU.length) return !0
+         }
+         return !1
+       }(UU.payload, oU))) && function(UU) {
+         if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
+         const oU = String(UU.eId),
+           yU = UU.settings;
+         let qU = ZU.get(oU);
+         for (const RU in yU) {
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L364-L690` → after: `L467-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L467-L473) · [Before (L364-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L364-L690)

```diff
-           this.pM.notifyObservers(this), this.pM.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !rr) return null;
-           const Lr = yr.e.Serialize(this);
-           return yr.e.AppendSerializedAnimations(this, Lr), Lr
-         }
-         static WhenAllReady(rr, Lr) {
-           let tr = rr.length;
-           if (0 !== tr)
-             for (let pr = 0; pr < rr.length; pr++) {
-               const sr = rr[pr];
-               if (sr.isReady()) 0 === --tr && Lr();
-               else {
-                 const rr = sr.onLoadObservable;
- ... (311 more removed lines; see GitHub link above)
+           of oU) nU[UU] = {
+           ...nU[UU],
+           [yU]: qU
+         };
+         pU({
+           kind: "cosmetics",
+           updates: oU
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L692-L694` → after: `L475-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L475-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L475-L484) · [Before (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L692-L694)

```diff
-       })(), rr.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, rr
-     })();
-     (Nr = Br.prototype).forceSphericalPolynomialsRecompute ?? (Nr.forceSphericalPolynomialsRecompute = (0, qr.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Br.prototype, "sphericalPolynomial") || Object.defineProperty(Br.prototype, "sph … [truncated]
+       }
+     })), (0, MU.g)((() => {
+       ZU.clear(), nU = {}, RU.c.clear(), pU({
+         kind: "reset"
+       })
+     })), (0, MU.k)((() => {
+       ZU.clear(), pU({
+         kind: "reset"
+       })
+     }))
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L696` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L486) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L696)

```diff
-   43254: (rr, Lr, tr) => {
+   44244: (UU, oU, yU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L698-L699` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L488-L491) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L698-L699)

```diff
-       d: () => jr,
-       f: () => wr
+       c: () => GU,
+       e: () => CU,
+       i: () => HU,
+       l: () => bU
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L701-L711` → after: `L493-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L493-L503) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L701-L711)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39312),
-       Cr = tr(39282),
-       br = tr(42771),
-       kr = tr(39332),
-       Sr = tr(42666),
-       Rr = tr(42678),
-       Nr = tr(42875),
-       yr = tr(39997),
-       qr = tr(42826);
+     var qU = yU(1521),
+       RU = yU(727),
+       DU = yU(99),
+       VU = yU(6298),
+       kU = yU(43959),
+       MU = yU(43976),
+       ZU = yU(38958),
+       nU = yU(44235),
+       TU = yU(44218),
+       hU = yU(43989),
+       PU = yU(44010);
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L713-L724` → after: `L505-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L505-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L505-L522) · [Before (L713-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L713-L724)

```diff
-     function Br(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const pr = Lr.width,
-         sr = Lr.height;
-       if (rr instanceof Float32Array) {
-         let Lr = rr.byteLength / rr.BYTES_PER_ELEMENT;
-         const tr = new Uint8Array(Lr);
-         for (; --Lr >= 0;) {
-           let pr = rr[Lr];
-           pr < 0 ? pr = 0 : pr > 1 && (pr = 1), tr[Lr] = 255 * pr
-         }
-         rr = tr
+     function pU(UU) {
+       let {
+         deadEId: oU,
+         killerEId: yU,
+         killerLifeformType: qU,
+         withItem: RU,
+         killstreak: DU
+       } = UU;
+       return {
+         killer: eU({
+           eId: yU,
+           lifeformType: qU
+         }),
+         victim: eU({
+           eId: oU
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L726-L735` → after: `L524-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L524-L536) · [Before (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L726-L735)

```diff
-       const Kr = document.createElement("canvas");
-       Kr.width = pr, Kr.height = sr;
-       const Cr = Kr.getContext("2d");
-       if (!Cr) return null;
-       const br = Cr.createImageData(pr, sr);
-       if (br.data.set(rr), Cr.putImageData(br, 0, 0), tr) {
-         const rr = document.createElement("canvas");
-         rr.width = pr, rr.height = sr;
-         const Lr = rr.getContext("2d");
-         return Lr ? (Lr.translate(0, sr), Lr.scale(1, -1), Lr.drawImage(Kr, 0, 0), rr.toDataURL("image/png")) : null
+     }
+ 
+     function mU(UU) {
+       let {
+         killer: oU,
+         victim: yU,
+         withItem: qU
+       } = UU;
+       return {
+         killer: eU(oU),
+         victim: eU(yU),
+         withItem: qU,
+         killstreak: 0
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L741-L746` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L541) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L741-L746)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const pr = rr.getInternalTexture();
-       if (!pr) return null;
-       const sr = rr._readPixelsSync(Lr, tr);
-       return sr ? Br(sr, rr.getSize(), pr.invertY) : null
+       aU && JU((() => "killed" === UU.kind ? pU(UU.body) : mU(UU.body)))
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L748-L754` → after: `L543-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L543-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L543-L548) · [Before (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L748-L754)

```diff
-     async function er(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const pr = rr.getInternalTexture();
-       if (!pr) return null;
-       const sr = await rr.readPixels(Lr, tr);
-       return sr ? Br(sr, rr.getSize(), pr.invertY) : null
+     const wU = "#2727f1",
+       KU = "#912c2c";
+ 
+     function FU(UU, oU) {
+       var yU;
+       return TU.f.has(UU) ? null === (yU = TU.f.getSettings(UU)) || void 0 === yU ? void 0 : yU[oU] : (0, nU.e)(UU, oU)
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L756-L1227` → after: `L550-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L550-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L550-L593) · [Before (L756-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L756-L1227)

```diff
-     var Zr = tr(43212),
-       vr = tr(42797);
-     let wr = (() => {
-         var rr;
-         let Lr, tr, Br, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr = br.c,
-           Fr = [],
-           ir = [],
-           nr = [],
-           Dr = [],
-           Tr = [],
-           Jr = [],
-           Wr = [],
-           Pr = [],
-           or = [],
-           Or = [],
-           Ar = [],
- ... (456 more removed lines; see GitHub link above)
+ 
+     function eU(UU) {
+       var oU, yU, VU, kU, nU;
+       let {
+         eId: hU,
+         name: PU,
+         colour: pU,
+         lifeformType: mU
+       } = UU;
+       if (void 0 === hU || null === hU || "" === hU) {
+         const UU = PU || null;
+         return {
+           id: null,
+           shownName: UU,
+           lifeformType: null === UU && null !== mU && void 0 !== mU ? mU : null,
+           colour: pU || null,
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1231` → after: `L601-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L601-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L601-L609) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1231)

```diff
-       xr || (xr = !0, (0, kr.h)("BABYLON.Texture", wr), vr.e._TextureParser = wr.Parse)
+       OU || (OU = !0, (0, PU.n)(VU.qc.PlayerKilled, (UU => {
+         const oU = (0, hU.k)(UU);
+         (0, hU.d)(oU) && JU((() => pU(oU)))
+       })), (0, PU.n)(VU.qc.CustomKillfeed, (UU => {
+         const oU = (0, hU.k)(UU);
+         (0, hU.d)(oU) && (0, hU.d)(oU.killer) && (0, hU.d)(oU.victim) && JU((() => mU(oU)))
+       })), (0, PU.g)((() => {
+         sU = []
+       })))
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1234` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L651) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1234)

```diff
-   42790: (rr, Lr, tr) => {
+   42001: (UU, oU, yU) => {
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1236` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L653) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1236)

```diff
-       b: () => pr
+       e: () => qU
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1239-L1268` → after: `L656-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L656-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L656-L688) · [Before (L1239-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1239-L1268)

```diff
-       constructor(rr, Lr) {
-         this.width = rr, this.height = Lr
-       }
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
-       }
-       getClassName() {
-         return "Size"
-       }
-       getHashCode() {
-         let rr = 0 | this.width;
-         return rr = 397 * rr ^ this.height, rr
-       }
-       gJ(rr) {
-         this.width = rr.width, this.height = rr.height
-       }
- ... (14 more removed lines; see GitHub link above)
+       constructor() {
+         this.members = new Map
+       }
+       apply(UU) {
+         const oU = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const qU of UU.UU) {
+           let UU = this.members.get(qU.oU);
+           if (UU || (UU = {
+               name: null,
+               settings: {}
+             }, this.members.set(qU.oU, UU), oU.added.push(qU.oU)), null !== qU.yU && (UU.name = qU.yU), null !== qU.qU || qU.RU.length > 0) {
+             const yU = null === qU.qU ? {} : JSON.parse(qU.qU);
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1270-L1271` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L690-L691) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       has(UU) {
+         return this.members.has(UU)
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1273-L1274` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L693-L694) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1273-L1274)

```diff
-       static Zero() {
-         return new pr(0, 0)
+       ids() {
+         return [...this.members.keys()]
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1276-L1277` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L696-L698) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1276-L1277)

```diff
-       add(rr) {
-         return new pr(this.width + rr.width, this.height + rr.height)
+       getName(UU) {
+         var oU, yU;
+         return null !== (oU = null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : void 0
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1279-L1280` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L700-L702) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1279-L1280)

```diff
-       subtract(rr) {
-         return new pr(this.width - rr.width, this.height - rr.height)
+       getSettings(UU) {
+         var oU;
+         return null === (oU = this.members.get(UU)) || void 0 === oU ? void 0 : oU.settings
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1282-L1283` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L704-L706) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1282-L1283)

```diff
-       scale(rr) {
-         return new pr(this.width * rr, this.height * rr)
+       getSetting(UU, oU) {
+         var yU;
+         return null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.settings[oU]
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1285-L1288` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/305.js#L708-L709) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/305.js#L1285-L1288)

```diff
-       static Lerp(rr, Lr, tr) {
-         const sr = rr.width + (Lr.width - rr.width) * tr,
-           Kr = rr.height + (Lr.height - rr.height) * tr;
-         return new pr(sr, Kr)
+       clear() {
+         this.members.clear()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   43019: (rr, Lr, tr) => {
+   42283: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6-L7` → after: `L6-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L6-L18) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L6-L7)

```diff
-       d: () => Cr,
-       g: () => br
+       b: () => RU
+     });
+     const qU = 1e3;
+ 
+     function RU(UU, oU) {
+       const yU = performance.now() + UU;
+       return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
+     }
+   },
+   42275: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       e: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L12` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L20-L21) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L9-L12)

```diff
-     var pr = tr(41029),
-       sr = tr(42797),
-       Kr = tr(42982),
-       Cr = {};
+     var qU = yU(28),
+       RU = yU(1747);
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L14-L15` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L23-L24) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L14-L15)

```diff
-       constructor(rr) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
+       constructor(UU, oU) {
+         this.sliceEvent = UU, this.slices = oU, this.seq = 0
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L19` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L26-L27) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L17-L19)

```diff
-       add(rr) {
-         const Lr = rr.getSimpleName();
-         this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(t … [truncated]
+       get(UU) {
+         return this.slices[UU]
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L21-L25` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L29-L30) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L21-L25)

```diff
-       remove(rr) {
-         for (const Lr in this.attached) {
-           const tr = this.attached[Lr];
-           if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
-         }
+       set(UU, oU) {
+         this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L27-L30` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L32-L36) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L27-L30)

```diff
-       removeByType(rr) {
-         for (const Lr in this.attached) {
-           const tr = this.attached[Lr];
-           tr.getClassName() === rr && (tr.detachControl(), tr.camera = null, delete this.attached[Lr], this.rebuildInputCheck())
+       entry(UU) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: UU
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L33-L40` → after: `L39-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L39-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L39-L76) · [Before (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L33-L40)

```diff
-       _addCheckInputs(rr) {
-         const Lr = this.checkInputs;
-         return () => {
-           Lr(), rr()
-         }
-       }
-       attachInput(rr) {
-         this.attachedToElement && rr.attachControl(this.noPreventDefault)
+     }
+ 
+     function VU(UU, oU) {
+       return (0, RU.d)(UU.sliceEvent(oU), (() => UU.get(oU)))
+     }
+   },
+   42717: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => So
+     });
+     var qU = yU(68);
+     const RU = "shootingLobby",
+       DU = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L42-L46` → after: `L78-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L78-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L78-L216) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L42-L46)

```diff
-       attachElement() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           rr = !Kr.d.ForceAttachControlToAlwaysPreventDefault && rr, this.attachedToElement = !0, this.noPreventDefault = rr;
-           for (const Lr in this.attached) this.attached[Lr].attachControl(rr)
+     }
+     const lU = {
+         Red: `${KU}teamRed`,
+         Blue: `${KU}teamBlue`
+       },
+       sU = {
+         diamonds: `${KU}mutation_diamonds`,
+         explosives: `${KU}mutation_explosives`,
+         gungame: `${KU}mutation_gungame`
+       };
+ 
+     function rU(UU) {
+       return Object.hasOwn(DU, UU)
+     }
+     const aU = {
+       normal: "streak",
+ ... (123 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L49-L58` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L248-L273) · [Before (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L49-L58)

```diff
-       detachElement() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Lr in this.attached) this.attached[Lr].detachControl(), rr && (this.attached[Lr].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const rr in this.attached) {
-           const Lr = this.attached[rr];
-           Lr.checkInputs && (this.checkInputs = this._addCheckInputs(Lr.checkInputs.bind(Lr)))
+       HT(UU, oU) {
+         switch (UU) {
+           case "shootingHud":
+             return this.receiveHud(oU), !0;
+           case RU: {
+             const UU = oU;
+             return this.set("lobby", {
+               wire: UU,
+               startsAt: "lobby" === UU[0] ? (0, bU.b)(UU[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "shootingRoundEnd": {
+             const UU = oU;
+             return this.set("roundEnd", {
+               wire: UU,
+               lobbyAt: "roundEnd" === UU[0] ? performance.now() + UU[17] : 0
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L62` → after: `L276-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L276-L284) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       receiveHud(UU) {
+         var oU;
+         const yU = this.get("hud"),
+           qU = (null === (oU = yU.wire) || void 0 === oU ? void 0 : oU[1]) === UU[1];
+         yU.wire && !qU && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: UU,
+           endsAt: (0, bU.b)(UU[4], qU ? yU.endsAt : 0),
+           spawnProtectionEndsAt: 0 === UU[13] ? 0 : (0, bU.b)(UU[13], yU.spawnProtectionEndsAt)
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L64-L69` → after: `L286-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L286-L295) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L64-L69)

```diff
-       serialize(rr) {
-         const Lr = {};
-         for (const tr in this.attached) {
-           const rr = this.attached[tr],
-             pr = sr.e.Serialize(rr);
-           Lr[rr.getClassName()] = pr
+       receiveEvent(UU) {
+         switch (UU[0]) {
+           case "kill":
+             this.set("kill", this.entry(UU));
+             break;
+           case "tier":
+             this.set("tier", this.entry(UU));
+             break;
+           case "death":
+             this.set("death", this.entry(UU))
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L95-L148` → after: `L299-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L299-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L299-L606) · [Before (L95-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L95-L148)

```diff
-   },
-   43736: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => wr
-     });
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(42678),
-       Cr = tr(39282),
-       br = tr(42771),
-       kr = tr(43254),
-       Sr = tr(39332),
-       Rr = tr(39312),
-       Nr = tr(42797),
-       yr = tr(42611),
-       qr = tr(41029),
- ... (38 more removed lines; see GitHub link above)
+     var zU = yU(42287),
+       vU = yU(42290),
+       tU = yU(42298);
+ 
+     function gU(UU) {
+       var oU;
+       let {
+         store: yU,
+         votes: qU,
+         variation: RU
+       } = UU;
+       const {
+         t: DU
+       } = (0, pU.J)(), VU = (0, JU.e)(yU, "lobby");
+       if ("lobby" !== VU.wire[0]) return null;
+       const kU = VU.wire;
+ ... (292 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L150-L151` → after: `L608-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L608-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L608-L860) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L150-L151)

```diff
-           get noMipmap() {
-             return this._noMipmap
+         })
+       })
+     }
+     var fU = yU(39550);
+     const Uo = (0, qU.memo)((function(UU) {
+       let {
+         wire: oU
+       } = UU;
+       const {
+         isTouchScreen: yU
+       } = (0, IU.q)(["isTouchScreen"]);
+       return yU ? (0, GU.jsx)("div", {
+         className: "CubeWarfarePerkColumnTouch",
+         children: (0, GU.jsx)(oo, {
+           wire: oU,
+           touch: !0
+ ... (237 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L153-L154` → after: `L862-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L862-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L862-L908) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L153-L154)

```diff
-           get forcedExtension() {
-             return this._forcedExtension
+         })]
+       })
+     }
+     var po = yU(42305),
+       mo = yU(2390);
+     const Co = UU => {
+       var oU;
+       const yU = null === (oU = UU.attributes.customAttributes) || void 0 === oU ? void 0 : oU.shotsLeft;
+       return "number" === typeof yU && UU.clipSize ? (0, GU.jsx)(wo, {
+         item: UU,
+         shotsLeft: yU,
+         clipSize: UU.clipSize
+       }) : null
+     };
+ 
+     function wo(UU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L156-L238` → after: `L910-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L910-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L910-L932) · [Before (L156-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L156-L238)

```diff
-           constructor(rr, Lr) {
-             let tr, sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               Nr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               wr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
-               xr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-               jr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-               gr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-               cr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
-               lr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
-               fr = arguments.length > 13 ? arguments[13] : void 0,
-               dr = arguments.length > 14 ? arguments[14] : void 0;
-             super(Lr), this._delayedOnLoad = (0, pr.j)(this, ur), this.onLoadObservable = new Rr.c, this.url = (0, pr.j)(this, Hr, void 0), this.boundingBoxPosition = ((0, pr.j)(this, Er), (0, pr.j)(this, Yr, Cr.r.Zero())), this._boundingBoxSize = (0, pr.j)(this, Fr), this._rotat … [truncated]
-               let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
- ... (67 more removed lines; see GitHub link above)
+         }), [RU]), RU
+       }(yU, RU, oU.instance), kU = yU <= Math.ceil(.25 * RU);
+       return (0, GU.jsx)(fU.d, {
+         placement: "statBars",
+         children: (0, GU.jsxs)("div", {
+           className: TU()("CubeWarfareAmmo", {
+             Low: kU,
+             Reloading: null !== VU
+           }),
+           children: [null === VU && (0, GU.jsxs)(GU.Fragment, {
+             children: [(0, GU.jsx)("span", {
+               className: "CubeWarfareAmmoMag SmallTextBold",
+               children: yU
+             }), (0, GU.jsx)("span", {
+               className: "CubeWarfareAmmoClip SmallTextBold",
+               children: `/ ${RU}`
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L240-L294` → after: `L934-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L934-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L934-L971) · [Before (L240-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L240-L294)

```diff
-               return this._internalTexturesCache.push(wr), wr
-             }), this.name = rr, this.url = rr, this._noMipmap = Kr, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Cr.c.Identity(), this.coordinatesMode = kr.f.CUBIC_MODE;
-             let Ir = null;
-             null === sr || Array.isArray(sr) ? (this._noMipmap = Kr, this._format = wr, this._createPolynomials = gr, tr = sr, this._loaderOptions = fr, this._useSRGBBuffer = dr, this._lodScale = cr, this._lodOffset = lr) : (tr = sr.extensions ?? null, this._noMipmap = sr.noMipma … [truncated]
-           }
-           getClassName() {
-             return "CubeTexture"
-           }
-           updateURL(rr) {
-             let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
- ... (39 more removed lines; see GitHub link above)
+             }, VU.key)]
+           }), (0, GU.jsx)("span", {
+             className: "CubeWarfareAmmoGun",
+             children: (0, GU.jsx)(dU.d, {
+               itemName: oU.name,
+               amount: 0,
+               gunTransform: "none"
+             })
+           }), kU && null === VU && (0, GU.jsx)(mo.d, {
+             noaAction: "ReloadGun",
+             className: "CubeWarfareAmmoKey",
+             padHidesKey: !0
+           })]
+         })
+       })
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L296-L311` → after: `L973-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L973-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L973-L977) · [Before (L296-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L296-L311)

```diff
-               Cr = (rr, tr) => {
-                 this._loadingError = !0, this._errorObject = {
-                   message: rr,
-                   exception: tr
-                 }, Lr && Lr(rr, tr), kr.f.OnTextureLoadErrorObservable.notifyObservers(this)
-               };
-             this._texture ? this._texture.isReady ? Kr.c.SetImmediate((() => sr())) : this._texture.onLoadedObservable.add((() => sr())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, tr, this._lodScale, this._lodOffset, rr, Cr, th … [truncated]
-           }
-           clone() {
-             let Lr = 0;
-             const tr = this.irradianceTexture,
-               pr = Nr.e.Clone((() => {
-                 const tr = new rr(this.url, this.rM() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return Lr = tr.uniqueId, tr
-               }), this);
-             return pr.uniqueId = Lr, tr && !this.irradianceTexture && (this.irradianceTexture = tr), pr
+               streakLabel: UU => `\xd7${UU}`
+             }),
+             yU = (0, jU.o)(Co);
+           return () => {
+             oU(), yU()
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L313-L425` → after: `L979-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L979-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L979-L1103) · [Before (L313-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L313-L425)

```diff
-         }, (() => {
-           const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(fr[Symbol.metadata] ?? null) : void 0;
-           Lr = [(0, sr.T)()], tr = [(0, sr.P)()], Sr = [(0, sr.P)()], wr = [(0, sr.T)("rotationY")], xr = [(0, sr.T)("files")], jr = [(0, sr.T)("forcedExtension")], gr = [(0, sr.T)("extensions")], cr = [(0, sr.y)("textureMatrix")], lr = [(0, sr.y)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "boundingBoxSize" in rr,
-               get: rr => rr.boundingBoxSize
-             },
-             metadata: Kr
-           }, null, ur), (0, pr.h)(rr, null, wr, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (97 more removed lines; see GitHub link above)
+         }), [UU])
+       }(oU);
+       const VU = yU.wire;
+       if (!VU || "match" !== VU[1] || DU) return null;
+       const kU = !VU[7];
+       return (0, GU.jsxs)("div", {
+         className: "CubeWarfareHud",
+         children: [(0, GU.jsx)(XU, {
+           wire: VU,
+           endsAt: yU.endsAt,
+           leaderboard: RU
+         }), kU && (0, GU.jsxs)(GU.Fragment, {
+           children: [(0, GU.jsx)(Uo, {
+             wire: VU
+           }), (0, GU.jsx)(Fo, {
+             store: oU,
+ ... (109 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L427-L432` → after: `L1105-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1105-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1105-L1310) · [Before (L427-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L427-L432)

```diff
-             metadata: Kr
-           }, Or, Ar), Kr && Object.defineProperty(rr, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Kr
+             touchPressOn: "pointerup",
+             children: (0, GU.jsxs)("span", {
+               className: "ShootingDeathLoadoutText",
+               children: [DU(`${KU}changeLoadout`), (0, GU.jsx)(mo.d, {
+                 noaAction: "OpenShop",
+                 padHidesKey: !0
+               })]
+             })
+           }), (0, GU.jsx)("div", {
+             className: "ShootingDeathStatus FullyFancyText",
+             children: RU.status
+           })]
+         })]
+       })
+     }
+ 
+ ... (190 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L434-L436` → after: `L1312-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1312-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1312-L1326) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L434-L436)

```diff
-         })(), rr
-       })(),
-       xr = !1;
+         }), (0, GU.jsxs)("div", {
+           className: "ShootingPodiumPlace SmallTextBold",
+           children: [DU(Ho[yU]), qU && ` \xb7 ${DU(`${KU}mvp`)}`]
+         }), (0, GU.jsx)("div", {
+           className: "ShootingPodiumName SmallTextBold",
+           children: VU(MU)
+         }), (0, GU.jsx)("div", {
+           className: "ShootingPodiumStats SmallTextBold",
+           children: DU(`${KU}podiumStats`, {
+             kills: String(nU),
+             score: String(PU)
+           })
+         })]
+       })
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L438-L441` → after: `L1328-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1328-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1328-L1341) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L438-L441)

```diff
-     function jr(rr, Lr, tr) {
-       let pr = "";
-       for (const sr of rr) pr += sr;
-       return new wr(pr, Lr, null, tr, rr)
+     function Lo(UU) {
+       var oU, yU;
+       let {
+         store: RU,
+         variation: DU
+       } = UU;
+       const kU = "lobby" !== (null !== (oU = null === (yU = (0, JU.e)(RU, "hud").wire) || void 0 === yU ? void 0 : yU[1]) && void 0 !== oU ? oU : "lobby");
+       return (0, eo.d)(kU), (0, qU.useEffect)((() => (0, VU.R)((UU => (0, GU.jsx)(Jo, {
+         store: RU,
+         variation: DU,
+         state: UU
+       })))), [RU, DU]), (0, GU.jsx)(No, {
+         store: RU
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L444-L462` → after: `L1344-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1344-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1344-L1395) · [Before (L444-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L444-L462)

```diff
-     function gr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const sr = Lr.useDelayedTextureLoading;
-       Lr.useDelayedTextureLoading = !1;
-       const Kr = new wr(rr, Lr, null, !1, null, null, null, void 0, !0, tr, pr);
-       return Lr.useDelayedTextureLoading = sr, Kr
-     }
- 
-     function cr(rr, Lr, tr) {
-       const pr = Nr.e.Parse((() => {
-         let pr = !1;
-         return rr.prefiltered && (pr = rr.prefiltered), new wr(tr + (rr.url ?? rr.name), Lr, rr.extensions, !1, rr.files || null, null, null, void 0, pr, rr.forcedExtension)
-       }), rr, Lr);
-       if (rr.boundingBoxPosition && (pr.boundingBoxPosition = Cr.r.FromArray(rr.boundingBoxPosition)), rr.boundingBoxSize && (pr.boundingBoxSize = Cr.r.FromArray(rr.boundingBoxSize)), rr.animations)
-         for (let sr = 0; sr < rr.animations.length; sr++) {
- ... (3 more removed lines; see GitHub link above)
+     function Io(UU) {
+       return (0, GU.jsxs)(GU.Fragment, {
+         children: [(0, GU.jsx)(Ko, {
+           ...UU
+         }), (0, GU.jsx)(Lo, {
+           ...UU
+         }), (0, GU.jsx)(gU, {
+           ...UU
+         })]
+       })
+     }
+     const Bo = "CubeWarfareUi",
+       jo = "CubeWarfareFfa",
+       So = function(UU, oU, yU, DU) {
+         let {
+           localPlayerId: nU
+ ... (36 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L464` → after: `L1397-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1397-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1397-L1427) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L464)

```diff
-       return pr
+       }
+   },
+   42305: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => kU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39550),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         place: oU,
+         hidden: yU = !1,
+         children: qU
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L468` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1430) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L468)

```diff
-   43779: (rr, Lr, tr) => {
+   42549: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L470` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1432) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L470)

```diff
-       b: () => Sr
+       d: () => DU
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L472-L511` → after: `L1434-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1434-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1434-L1486) · [Before (L472-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L472-L511)

```diff
-     var pr = tr(41029),
-       sr = tr(43254),
-       Kr = tr(42704),
-       Cr = tr(42622),
-       br = tr(42611);
-     let kr = !1;
-     class Sr extends sr.f {
-       constructor(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           Nr = arguments.length > 6 ? arguments[6] : void 0;
-         const yr = !tr || tr._isScene;
-         super(null, yr ? tr : tr?.Se, yr ? !pr : tr, Nr, Sr, void 0, void 0, void 0, void 0, Rr), kr || (kr = !0, Cr.ThinEngine.prototype.createDynamicTexture = function(rr, Lr, tr, pr) {
-           const sr = new br.b(this, 4);
-           return sr.baseWidth = rr, sr.baseHeight = Lr, tr && (rr = this.needPOTTextures ? (0, Kr.d)(rr, this._caps.maxTextureSize) : rr, Lr = this.needPOTTextures ? (0, Kr.d)(Lr, this._caps.maxTextureSize) : Lr), sr.width = rr, sr.height = Lr, sr.isReady = !1, sr.generateMipMaps … [truncated]
- ... (24 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1548);
+     const DU = (0, qU.memo)((function(UU) {
+       let {
+         controller: oU
+       } = UU;
+       return (0, RU.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: oU.bindElement,
+         children: [(0, RU.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, RU.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, RU.jsx)("div", {
+           className: "DamageFeedbackArcs"
+ ... (37 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L513-L514` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1488-L1489) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+       KJ(UU) {
+         UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L516-L517` → after: `L1491-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1491-L1493) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       frame(UU) {
+         this.syncHealth(), this.cameraHeading = UU;
+         for (const oU of this.arcs) this.drawArcAngle(oU)
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L519-L520` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1495-L1496) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L519-L520)

```diff
-       _recreate(rr) {
-         this._canvas.width = rr.width, this._canvas.height = rr.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(rr.width, rr.height, this._generateMipMaps, this.samplingMode)
+       dispose() {
+         qU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(RU)
```

#### 31. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L522-L524` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1498-L1499) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L522-L524)

```diff
-       scale(rr) {
-         const Lr = this.getSize();
-         Lr.width *= rr, Lr.height *= rr, this._recreate(Lr)
+       showCustomDamage() {
+         document.body.classList.toggle(RU, this.enabled && this.parts.arcs)
```

#### 32. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L526-L528` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1501-L1502) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L526-L528)

```diff
-       scaleTo(rr, Lr) {
-         const tr = this.getSize();
-         tr.width = rr, tr.height = Lr, this._recreate(tr)
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
```

#### 33. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L530-L531` → after: `L1504-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1504-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1504-L1527) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       syncHealth() {
+         const UU = this.api.getClientOption(this.localPlayerId, "_health"),
+           oU = this.api.getClientOption(this.localPlayerId, "_shield"),
+           yU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
+         if (Object.is(UU, this.readHealth) && Object.is(oU, this.readShield) && Object.is(yU, this.readMaxHealth)) return;
+         if (this.readHealth = UU, this.readShield = oU, this.readMaxHealth = yU, null === UU || void 0 === UU || !yU) return this.lastHealthPool = null, this.maxHealth = null, this.Jq = 1, this.dead = !1, void this.drawLow();
+         const qU = UU + (null !== oU && void 0 !== oU ? oU : 0);
+         if (null !== this.lastHealthPool && qU < this.lastHealthPool) {
+           const UU = performance.now(),
+             oU = (this.lastHealthPool - qU) / yU;
+           this.lastDrop = UU - this.lastDrop.at < 300 ? {
+             frac: this.lastDrop.frac + oU,
+             at: this.lastDrop.at
+           } : {
+             frac: oU,
+             at: UU
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L533-L535` → after: `L1529-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1529-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1529-L1538) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L533-L535)

```diff
-       clear(rr) {
-         const Lr = this.getSize();
-         rr && (this._context.fillStyle = rr), this._context.clearRect(0, 0, Lr.width, Lr.height)
+       takeDamageFrac(UU) {
+         if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: oU
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, oU
```

#### 35. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L537-L540` → after: `L1540-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1540-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1540-L1545) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L537-L540)

```diff
-       update(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === rr || rr, Lr, this._format || void 0, void 0, tr)
+       drawLow() {
+         if (!this.lowLayer || !this.parts.lowHealthShade) return;
+         const UU = ZU((DU - this.Jq) / .25),
+           oU = ZU((VU - this.Jq) / .15000000000000002),
+           yU = this.Jq < DU;
+         this.lowLayer.classList.toggle("Active", yU), this.lowLayer.classList.toggle("Critical", this.Jq < VU), this.lowLayer.style.opacity = String(yU ? .55 + .3 * UU + .15 * oU : 0)
```

#### 36. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L542-L547` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1547-L1559) · [Before (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L542-L547)

```diff
-       drawText(rr, Lr, tr, pr, sr, Kr, Cr) {
-         let br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const kr = this.getSize();
-         if (Kr && (this._context.fillStyle = Kr, this._context.fillRect(0, 0, kr.width, kr.height)), this._context.font = pr, null === Lr || void 0 === Lr) {
-           const tr = this._context.measureText(rr);
-           Lr = (kr.width - tr.width) / 2
+       showArc(UU, oU) {
+         var yU, qU;
+         if (!this.arcLayer) return;
+         let RU = this.arcs.find((oU => MU(oU.direction, UU) < .6));
+         if (!RU) {
+           const oU = document.createElement("div");
+           oU.className = "DamageFeedbackArc", oU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(oU), RU = {
+             element: oU,
+             direction: UU,
+             drawnAngle: null,
+             fade: null,
+             pop: null
+           }, this.arcs.push(RU)
```

#### 37. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L549-L551` → after: `L1561-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1561-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1561-L1592) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L549-L551)

```diff
-         if (null === tr || void 0 === tr) {
-           const rr = parseInt(pr.replace(/\D/g, ""));
-           tr = kr.height / 2 + rr / 3.65
+         RU.direction = UU, this.drawArcAngle(RU);
+         const DU = RU.fade ? Number(getComputedStyle(RU.element).opacity) : 0;
+         null === (yU = RU.fade) || void 0 === yU || yU.cancel(), null === (qU = RU.pop) || void 0 === qU || qU.cancel(), RU.element.style.opacity = "1";
+         const VU = RU.element.animate([{
+           opacity: DU
+         }, {
+           opacity: 1
+         }], 144);
+         RU.fade = VU, RU.pop = RU.element.animate([{
+           scale: 1.1 + (1.16 - 1.1) * oU
+         }, {
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L555-L556` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1595-L1597) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L555-L556)

```diff
-       dispose() {
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       drawArcAngle(UU) {
+         const oU = UU.direction - this.cameraHeading;
+         (null === UU.drawnAngle || Math.abs(oU - UU.drawnAngle) > .005) && (UU.drawnAngle = oU, UU.element.style.rotate = `${oU}rad`)
```

#### 39. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L558-L572` → after: `L1599-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1599-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1599-L1676) · [Before (L558-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L558-L572)

```diff
-       clone() {
-         const rr = this.rM();
-         if (!rr) return this;
-         const Lr = this.getSize(),
-           tr = new Sr(this.name, Lr, rr, this._generateMipMaps);
-         return tr.hasAlpha = this.hasAlpha, tr.level = this.level, tr.wrapU = this.wrapU, tr.wrapV = this.wrapV, tr
-       }
-       serialize() {
-         const rr = this.rM();
-         rr && !rr.isReady() && pr.b.Warn("The scene must be ready before serializing the dynamic texture");
-         const Lr = super.serialize();
-         return Sr._IsCanvasElement(this._canvas) && (Lr.base64String = this._canvas.toDataURL()), Lr.invertY = this._invertY, Lr.samplingMode = this.samplingMode, Lr
-       }
-       static _IsCanvasElement(rr) {
-         return void 0 !== rr.toDataURL
+       flashEdge(UU, oU) {
+         var yU, qU, RU;
+         if (!this.root) return;
+         let DU = this.flashes.find((oU => null === oU.angle || null === UU ? oU.angle === UU : MU(oU.angle, UU) < .5));
+         if (!DU) {
+           const oU = document.createElement("div");
+           oU.className = "DamageFeedbackFlash";
+           const yU = oU.appendChild(document.createElement("div"));
+           yU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(oU, this.arcLayer), DU = {
+             element: oU,
+             glow: yU,
+             angle: UU,
+             level: 0,
+             animation: null
+           }, this.flashes.push(DU)
+         }
+ ... (62 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L574-L575` → after: `L1678-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1678-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1678-L1688) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L574-L575)

```diff
-       _rebuild() {
-         this.update()
+       clearHits() {
+         for (const qU of this.arcs) {
+           var UU, oU;
+           null === (UU = qU.fade) || void 0 === UU || UU.cancel(), qU.fade = null, null === (oU = qU.pop) || void 0 === oU || oU.cancel(), qU.element.remove()
+         }
+         this.arcs.length = 0;
+         for (const qU of this.flashes) {
+           var yU;
+           null === (yU = qU.animation) || void 0 === yU || yU.cancel(), qU.element.remove()
+         }
+         this.flashes.length = 0
```

#### 41. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L579` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1704) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L579)

```diff
-   43750: (rr, Lr, tr) => {
+   42287: (UU, oU, yU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L583-L586` → after: `L1708-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1708-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1708-L1903) · [Before (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L583-L586)

```diff
-     var pr = tr(43254);
-     class sr extends pr.f {
-       get depth() {
-         return this._depth
+     var qU = yU(39550),
+       RU = yU(2385),
+       DU = yU(42272),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         status: oU,
+         cards: yU
+       } = UU;
+       const kU = (0, RU.i)("localPlayerAlive");
+       return (0, DU.l)() ? null : (0, VU.jsxs)(VU.Fragment, {
+         children: [oU, kU && yU && (0, VU.jsx)(qU.d, {
+           children: yU
+         })]
+       })
+ ... (180 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L588-L595` → after: `L1905-L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1905-L1906) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L588-L595)

```diff
-       constructor(rr, Lr, tr, sr, Kr, Cr) {
-         let br = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : pr.f.TRILINEAR_SAMPLINGMODE,
-           Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           Nr = arguments.length > 10 ? arguments[10] : void 0,
-           yr = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, Cr, !br, kr), this.format = Kr, this._texture = Cr.zB().createRawTexture2DArray(rr, Lr, tr, sr, Kr, br, kr, Sr, null, Rr, Nr ?? 0, yr), this._depth = sr, this.is2DArray = !0
+       dispose() {
+         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
```

#### 44. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L597-L598` → after: `L1908-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1908-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1908-L1919) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L597-L598)

```diff
-       update(rr) {
-         this.updateMipLevel(rr, 0)
+       flush() {
+         const UU = this.view.pending;
+         this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(qU.b, {
+           lobbyMapKey: UU
+         }), this.spacingTimer = setTimeout((() => {
+           this.spacingTimer = null, this.flush()
+         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
+           this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
+             ...this.view,
+             pending: null
+           })
+         }), RU.b))
```

#### 45. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L600-L601` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1921-L1922) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L600-L601)

```diff
-       updateMipLevel(rr, Lr) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, rr, this._texture.format, this._texture.invertY, null, this._texture.type, Lr)
+       clearPendingTimer() {
+         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
```

#### 46. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L603-L604` → after: `L1924-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1924-L1925) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L603-L604)

```diff
-       static CreateRGBATexture(rr, Lr, tr, pr, Kr) {
-         return new sr(rr, Lr, tr, pr, 5, Kr, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       set(UU) {
+         this.view = UU, this.MT(UU)
```

#### 47. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L608` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1935) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L608)

```diff
-   43747: (rr, Lr, tr) => {
+   42298: (UU, oU, yU) => {
```

#### 48. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L610` → after: `L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1937) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L610)

```diff
-       d: () => pr.c
+       d: () => HU
```

#### 49. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L612-L613` → after: `L1939-L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1939-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L1939-L2560) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L612-L613)

```diff
-     var pr = tr(43147);
-     (0, pr.d)()
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(42265),
+       kU = yU(2456),
+       MU = yU(2466),
+       ZU = yU(1721),
+       nU = yU(2501),
+       TU = yU(2510),
+       hU = yU(2451),
+       PU = yU(1799),
+       pU = yU(6381),
+       mU = yU(3673),
+       CU = yU(2390),
+       wU = yU(5910),
+       KU = yU(4084),
+ ... (606 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L615` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L2562) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L615)

```diff
-   42860: (rr, Lr, tr) => {
+   42265: (UU, oU, yU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L617` → after: `L2564-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2564-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L2564-L2565) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L617)

```diff
-       d: () => pr.f
+       b: () => qU,
+       f: () => RU
```

#### 52. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L619-L620` → after: `L2567-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2567-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/306.js#L2567-L2572) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/306.js#L619-L620)

```diff
-     var pr = tr(42863);
-     (0, pr.e)()
+     const qU = "lobbyMapVote";
+ 
+     function RU(UU, oU) {
+       const yU = UU.reduce(((UU, oU) => UU + oU[5]), 0);
+       return 0 === yU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[oU][5] / yU * 100)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   42970: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => ur
+   42728: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => so
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L41` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L8-L29) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L8-L41)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39282),
-       Cr = tr(42973),
-       br = tr(43019),
-       kr = tr(42942),
-       Sr = tr(42866);
-     let Rr = (() => {
-       var rr;
-       let Lr, tr, Cr, br, Rr, Nr, yr, qr, Br, ar, er, Zr = [],
-         vr = [],
-         wr = [],
-         xr = [],
-         jr = [],
-         gr = [],
-         cr = [],
- ... (18 more removed lines; see GitHub link above)
+     const qU = 2.5,
+       RU = 1500,
+       DU = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var VU = yU(68),
+       kU = yU(3796),
+       MU = yU(1350),
+       ZU = yU.n(MU),
+       nU = yU(39550),
+       TU = yU(1440),
+       hU = yU(1793);
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L43-L76` → after: `L31-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L31-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L31-L101) · [Before (L43-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L43-L76)

```diff
-         attachControl(rr) {
-           rr = Sr.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.zB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lr => {
-             const tr = Lr.event;
-             if (!tr.metaKey)
-               if (Lr.type === kr.e.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(tr.key … [truncated]
-                   -1 === this._keys.indexOf(tr.keyCode) && this._keys.push(tr.keyCode), rr || tr.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(t … [truncated]
-               const Lr = this._keys.indexOf(tr.keyCode);
-               Lr >= 0 && this._keys.splice(Lr, 1), rr || tr.preventDefault()
-             }
-           })))
-         }
- ... (18 more removed lines; see GitHub link above)
+       }), [UU, oU])
+     }
+     var pU = yU(39579),
+       mU = yU(28);
+     const CU = "fortsRoundChanged",
+       wU = "fortsSelfChanged",
+       KU = "fortsToastChanged",
+       FU = "fortsMarkersChanged",
+       eU = "fortsRoundEndChanged",
+       lU = "fortsFrozenByChanged",
+       sU = "fortsItemChanged",
+       rU = "fortsBoardChanged";
+     class aU {
+       constructor() {
+         this.round = {
+           wire: ["none"],
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L78-L241` → after: `L103-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L103-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L103-L159) · [Before (L78-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L78-L241)

```diff
-         }
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
-         }
-         _onLostFocus() {
-           this._keys.length = 0
-         }
-         getSimpleName() {
-           return "keyboard"
-         }
-         _getLocalRotation() {
-           const rr = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * rr
-         }
-       }, (() => {
-         const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
- ... (148 more removed lines; see GitHub link above)
+         }, mU.m.MT(KU, this.toasts, !0)
+       }
+       receiveMarkers(UU) {
+         this.markers = UU, this.markersAt = performance.now(), mU.m.MT(FU, this.markers, !0)
+       }
+       receiveRoundEnd(UU) {
+         const oU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
+         this.roundEnd = {
+           wire: UU,
+           key: this.roundEnd.key + 1,
+           nextAt: oU
+         }, mU.m.MT(eU, this.roundEnd, !0)
+       }
+       receiveItem(UU) {
+         let [oU, yU, qU, RU] = UU;
+         this.item = {
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L243-L363` → after: `L161-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L161-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L161-L257) · [Before (L243-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L243-L363)

```diff
-       })(), rr
-     })();
-     br.d.FreeCameraKeyboardMoveInput = Rr;
-     var Nr = tr(39312),
-       yr = tr(42940);
-     let qr = (() => {
-       var rr;
-       let Lr, tr, Kr = [],
-         Cr = [],
-         br = [],
-         kr = [];
-       return rr = class {
-         _applyPointerRotation(rr, Lr) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const tr = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!tr || "rotate" !== tr.interaction) return;
- ... (105 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function GU(UU) {
+       let {
+         className: oU
+       } = UU;
+       return (0, OU.jsxs)("svg", {
+         className: oU,
+         viewBox: "0 0 24 28",
+         "aria-hidden": !0,
+         children: [(0, OU.jsx)("circle", {
+           cx: "12",
+           cy: "19",
+           r: "7.5",
+           fill: "currentColor"
+ ... (81 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L365-L442` → after: `L259-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L259-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L259-L569) · [Before (L365-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L365-L442)

```diff
-       })(), rr
-     })();
-     br.d.FreeCameraMouseInput = qr;
-     var Br = tr(42949);
-     let ar = (() => {
-       var rr;
-       let Lr, tr, Kr, Cr = [],
-         br = [],
-         kr = [],
-         Rr = [],
-         qr = [],
-         ar = [];
-       return rr = class {
-         constructor() {
-           this.wheelPrecisionX = (0, pr.j)(this, Cr, 3), this.wheelPrecisionY = ((0, pr.j)(this, br), (0, pr.j)(this, kr, 3)), this.wheelPrecisionZ = ((0, pr.j)(this, Rr), (0, pr.j)(this, qr, 3)), this.onChangedObservable = ((0, pr.j)(this, ar), new Nr.c), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (62 more removed lines; see GitHub link above)
+       })
+     }
+     const AU = {
+       gift: {
+         Icon: YU,
+         fill: "Gold"
+       },
+       crate: {
+         Icon: function(UU) {
+           let {
+             className: oU
+           } = UU;
+           return (0, OU.jsxs)("svg", {
+             className: oU,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+ ... (295 more added lines; see GitHub link above)
```
