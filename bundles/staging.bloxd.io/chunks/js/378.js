export const id = 378;
export const ids = [378];
export const modules = {
  56316: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      _ENVTextureLoader: () => dU
    });
    var nU = eU(43486),
      FU = eU(43547),
      OU = eU(43562),
      pU = eU(43540),
      KU = eU(43372),
      TU = eU(43579),
      wU = (eU(43666), eU(43581)),
      qU = eU(43691),
      uU = eU(43381),
      AU = eU(43395),
      lU = eU(43589),
      JU = eU(43602),
      WU = eU(43576),
      aU = eU(43443),
      zU = eU(56325);
    let fU = (() => {
        var UU;
        let jU, OU, pU, KU, TU, AU, aU, fU, tU, DU, RU, LU, SU, cU, NU, XU, oU = [],
          EU = [],
          BU = [],
          ZU = [],
          rU = [],
          YU = [],
          IU = [],
          GU = [],
          hU = [],
          VU = [],
          yU = [],
          iU = [],
          gU = [],
          QU = [],
          CU = [],
          mU = [],
          kU = [],
          sU = [],
          bU = [],
          MU = [],
          xU = [],
          vU = [],
          PU = [],
          dU = [],
          Uj = [],
          jj = [],
          ej = [],
          nj = [],
          Fj = [];
        return UU = class {
          static get ForceGLSL() {
            return zU.e.ForceGLSL
          }
          static set ForceGLSL(UU) {
            zU.e.ForceGLSL = UU
          }
          static RegisterShaderCodeProcessing(UU, jU) {
            zU.e.RegisterShaderCodeProcessing(UU, jU)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(UU) {
            this._effectWrapper.name = UU
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(UU) {
            this._effectWrapper.alphaMode = UU
          }
          get samples() {
            return this._samples
          }
          set samples(UU) {
            this._samples = Math.min(UU, this._engine.getCaps().maxMSAASamples), this._textures.forEach((UU => {
              UU.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(UU) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), UU && (this._onActivateObserver = this.onActivateObservable.add(UU))
          }
          set onSizeChanged(UU) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(UU)
          }
          set onApply(UU) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(UU)
          }
          set onBeforeRender(UU) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
          }
          set onAfterRender(UU) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(UU) {
            this._forcedOutputTexture = UU
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.SeU
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.ceU(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(jU, eU, nU, OU, pU, KU) {
            let TU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              AU = arguments.length > 7 ? arguments[7] : void 0,
              lU = arguments.length > 8 ? arguments[8] : void 0,
              JU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              WU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              aU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              fU = arguments.length > 12 ? arguments[12] : void 0,
              tU = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              DU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              RU = arguments.length > 15 ? arguments[15] : void 0,
              LU = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, wU.l)(this, oU), null), this.uniqueId = (0, wU.l)(this, EU, void 0), this.width = ((0, wU.l)(this, BU), (0, wU.l)(this, ZU, -1)), this.height = ((0, wU.l)(this, rU), (0, wU.l)(this, YU, -1)), this.nodeMaterialSource = ((0, wU.l)(this, IU), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, wU.l)(this, GU, void 0), this.clearColor = ((0, wU.l)(this, hU), (0, wU.l)(this, VU, void 0)), this.autoClear = ((0, wU.l)(this, yU), (0, wU.l)(this, iU, !0)), this.forceAutoClearInAlphaMode = ((0, wU.l)(this, gU), (0, wU.l)(this, QU, !1)), this.alphaConstants = ((0, wU.l)(this, CU), (0, wU.l)(this, mU, void 0)), this.animations = ((0, wU.l)(this, kU), []), this.enablePixelPerfectMode = (0, wU.l)(this, sU, !1), this.forceFullscreenViewport = ((0, wU.l)(this, bU), (0, wU.l)(this, MU, !0)), this.inspectableCustomProperties = (0, wU.l)(this, xU), this.scaleMode = (0, wU.l)(this, vU, 1), this.alwaysForcePOT = ((0, wU.l)(this, PU), (0, wU.l)(this, dU, !1)), this._samples = ((0, wU.l)(this, Uj), (0, wU.l)(this, jj, 1)), this.adaptScaleToCurrentViewport = ((0, wU.l)(this, ej), (0, wU.l)(this, nj, !1)), this.doNotSerialize = ((0, wU.l)(this, Fj), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new qU.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new FU.p(1, 1), this._texelSize = FU.p.Zero(), this.onActivateObservable = new uU.e, this.onSizeChangedObservable = new uU.e, this.onApplyObservable = new uU.e, this.onBeforeRenderObservable = new uU.e, this.onAfterRenderObservable = new uU.e, this.l_ = new uU.e, HU();
            let SU, cU = 1,
              NU = null;
            if (nU && !Array.isArray(nU)) {
              const UU = nU;
              nU = UU.uniforms ?? null, OU = UU.samplers ?? null, cU = UU.size ?? 1, KU = UU.camera ?? null, TU = UU.samplingMode ?? 1, AU = UU.engine, lU = UU.reusable, JU = Array.isArray(UU.defines) ? UU.defines.join("\n") : UU.defines ?? null, WU = UU.textureType ?? 0, aU = UU.vertexUrl ?? "postprocess", fU = UU.indexParameters, tU = UU.blockCompilation ?? !1, DU = UU.textureFormat ?? 5, RU = UU.shaderLanguage ?? 0, NU = UU.uniformBuffers ?? null, LU = UU.extraInitializations, SU = UU.effectWrapper
            } else pU && (cU = "number" === typeof pU ? pU : {
              width: pU.width,
              height: pU.height
            });
            if (this._useExistingThinPostProcess = !!SU, this._effectWrapper = SU ?? new zU.e({
                name: jU,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: eU,
                engine: AU || KU?.j_().ZH(),
                uniforms: nU,
                samplers: OU,
                uniformBuffers: NU,
                defines: JU,
                vertexUrl: aU,
                indexParameters: fU,
                blockCompilation: !0,
                shaderLanguage: RU,
                extraInitializations: void 0
              }), this.name = jU, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != KU ? (this.SeU = KU, this._scene = KU.j_(), KU.attachPostProcess(this), this._engine = this._scene.ZH(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : AU && (this._engine = AU, this._engine.postProcesses.push(this)), this._options = cU, this.renderTargetSamplingMode = TU || 1, this._reusable = lU || !1, this._textureType = WU, this._textureFormat = DU, this._shaderLanguage = RU || 0, this._samplers = OU || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = eU, this._vertexUrl = aU, this._parameters = nU || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = NU || [], this._indexParameters = fU, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const jU = [];
              this._gatherImports(this._engine.isWebGPU && !UU.ForceGLSL, jU), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(tU, JU, LU, jU)
            }
          }
          _gatherImports() {
            let UU = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? UU.push(Promise.all([eU.e(410).then((() => eU(67236)))])) : UU.push(Promise.all([eU.e(411).then((() => eU(67243)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          ZH() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(UU) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = UU, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new qU.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              nU = arguments.length > 3 ? arguments[3] : void 0,
              FU = arguments.length > 4 ? arguments[4] : void 0,
              OU = arguments.length > 5 ? arguments[5] : void 0,
              pU = arguments.length > 6 ? arguments[6] : void 0,
              KU = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(UU, jU, eU, nU, FU, OU, pU, KU), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let FU = 0; FU < this._textureCache.length; FU++)
              if (this._textureCache[FU].texture.width === UU.width && this._textureCache[FU].texture.height === UU.height && this._textureCache[FU].postProcessChannel === eU && this._textureCache[FU].texture._generateDepthBuffer === jU.generateDepthBuffer && this._textureCache[FU].texture.samples === jU.samples) return this._textureCache[FU].texture;
            const nU = this._engine.createRenderTargetTexture(UU, jU);
            return this._textureCache.push({
              texture: nU,
              postProcessChannel: eU,
              lastUsedRenderId: -1
            }), nU
          }
          _flushTextureCache() {
            const UU = this._renderId;
            for (let jU = this._textureCache.length - 1; jU >= 0; jU--)
              if (UU - this._textureCache[jU].lastUsedRenderId > 100) {
                let UU = !1;
                for (let eU = 0; eU < this._textures.length; eU++)
                  if (this._textures.data[eU] === this._textureCache[jU].texture) {
                    UU = !0;
                    break
                  } UU || (this._textureCache[jU].texture.dispose(), this._textureCache.splice(jU, 1))
              }
          }
          resize(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = UU, this.height = jU;
            let OU = null;
            if (eU)
              for (let TU = 0; TU < eU._postProcesses.length; TU++)
                if (null !== eU._postProcesses[TU]) {
                  OU = eU._postProcesses[TU];
                  break
                } const pU = {
                width: this.width,
                height: this.height
              },
              KU = {
                generateMipMaps: nU,
                generateDepthBuffer: FU || OU === this,
                generateStencilBuffer: (FU || OU === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(pU, KU, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(pU, KU, 1)), this._texelSize.ceU(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let UU;
            if (this._shareOutputWithPostProcess) UU = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) UU = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let jU;
              UU = this.inputTexture;
              for (let eU = 0; eU < this._textureCache.length; eU++)
                if (this._textureCache[eU].texture === UU) {
                  jU = this._textureCache[eU];
                  break
                } jU && (jU.lastUsedRenderId = this._renderId)
            }
            return UU
          }
          activate(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eU = arguments.length > 2 ? arguments[2] : void 0;
            const FU = null === UU || void 0 !== UU.cameraRigMode ? UU || this.SeU : null,
              OU = FU?.j_() ?? UU,
              pU = OU.ZH(),
              KU = pU.getCaps().maxTextureSize,
              TU = (jU ? jU.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              wU = (jU ? jU.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let qU = this._options.width || TU,
              uU = this._options.height || wU;
            const AU = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let lU = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const UU = pU.currentViewport;
                UU && (qU *= UU.width, uU *= UU.height)
              }(AU || this.alwaysForcePOT) && (this._options.width || (qU = pU.needPOTTextures ? (0, nU.d)(qU, KU, this.scaleMode) : qU), this._options.height || (uU = pU.needPOTTextures ? (0, nU.d)(uU, KU, this.scaleMode) : uU)), this.width === qU && this.height === uU && (lU = this._getTarget()) || this.resize(qU, uU, FU, AU, eU), this._textures.forEach((UU => {
                UU.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(UU, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return lU || (lU = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.ceU(TU / qU, wU / uU), this._engine.bindFramebuffer(lU, 0, TU, wU, this.forceFullscreenViewport)) : (this._scaleRatio.ceU(1, 1), this._engine.bindFramebuffer(lU, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(FU), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : OU.clearColor, OU._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), lU
          }
          get isSupported() {
            return this._effectWrapper.drawWrapper.effect.isSupported
          }
          get aspectRatio() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
          }
          isReady() {
            return this._effectWrapper.isReady()
          }
          apply() {
            if (!this._effectWrapper.isReady()) return null;
            let UU;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.ZH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), UU = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", UU?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let UU = this._textureCache.length - 1; UU >= 0; UU--) this._textureCache[UU].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(UU) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = UU.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(UU) {
            let jU;
            if (UU = UU || this.SeU, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (jU = this._parentContainer.postProcesses.indexOf(this), jU > -1 && this._parentContainer.postProcesses.splice(jU, 1), this._parentContainer = null), jU = this._engine.postProcesses.indexOf(this), -1 !== jU && this._engine.postProcesses.splice(jU, 1), this.l_.notifyObservers(), UU) {
              if (UU.detachPostProcess(this), jU = UU._postProcesses.indexOf(this), 0 === jU && UU._postProcesses.length > 0) {
                const UU = this.SeU._getFirstPostProcess();
                UU && UU.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const UU = JU.b.Serialize(this),
              jU = this.getCamera() || this._scene && this._scene.activeCamera;
            return UU.customType = "BABYLON." + this.getClassName(), UU.cameraId = jU ? jU.id : null, UU.reusable = this._reusable, UU.textureType = this._textureType, UU.fragmentUrl = this._fragmentUrl, UU.parameters = this._parameters, UU.samplers = this._samplers, UU.uniformBuffers = this._uniformBuffers, UU.options = this._options, UU.defines = this._postProcessDefines, UU.textureFormat = this._textureFormat, UU.vertexUrl = this._vertexUrl, UU.indexParameters = this._indexParameters, UU
          }
          clone() {
            const jU = this.serialize();
            jU._engine = this._engine, jU.cameraId = null;
            const eU = UU.Parse(jU, this._scene, "");
            return eU ? (eU.onActivateObservable = this.onActivateObservable.clone(), eU.onSizeChangedObservable = this.onSizeChangedObservable.clone(), eU.onApplyObservable = this.onApplyObservable.clone(), eU.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), eU.onAfterRenderObservable = this.onAfterRenderObservable.clone(), eU._prePassEffectConfiguration = this._prePassEffectConfiguration, eU) : null
          }
          static Parse(UU, jU, eU) {
            const nU = (0, WU.c)(UU.customType);
            if (!nU || !nU._Parse) return null;
            const FU = jU ? jU.getCameraById(UU.cameraId) : null;
            return nU._Parse(UU, FU, jU, eU)
          }
          static _Parse(jU, eU, nU, FU) {
            return JU.b.Parse((() => new UU(jU.name, jU.fragmentUrl, jU.parameters, jU.samplers, jU.options, eU, jU.renderTargetSamplingMode, jU._engine, jU.reusable, jU.defines, jU.textureType, jU.vertexUrl, jU.indexParameters, !1, jU.textureFormat)), jU, nU, FU)
          }
        }, (() => {
          const eU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          jU = [(0, lU.L)()], OU = [(0, lU.L)()], pU = [(0, lU.L)()], KU = [(0, lU.L)()], TU = [(0, lU.L)()], AU = [(0, lU.o)()], aU = [(0, lU.L)()], fU = [(0, lU.L)()], tU = [(0, lU.L)()], DU = [(0, lU.L)()], RU = [(0, lU.L)()], LU = [(0, lU.L)()], SU = [(0, lU.L)()], cU = [(0, lU.L)()], NU = [(0, lU.L)("samples")], XU = [(0, lU.L)()], (0, wU.i)(UU, null, OU, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name
            },
            metadata: eU
          }, null, oU), (0, wU.i)(UU, null, tU, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaMode" in UU,
              get: UU => UU.alphaMode
            },
            metadata: eU
          }, null, oU), (0, wU.i)(null, null, jU, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: UU => "uniqueId" in UU,
              get: UU => UU.uniqueId,
              set: (UU, jU) => {
                UU.uniqueId = jU
              }
            },
            metadata: eU
          }, EU, BU), (0, wU.i)(null, null, pU, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: UU => "width" in UU,
              get: UU => UU.width,
              set: (UU, jU) => {
                UU.width = jU
              }
            },
            metadata: eU
          }, ZU, rU), (0, wU.i)(null, null, KU, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: UU => "height" in UU,
              get: UU => UU.height,
              set: (UU, jU) => {
                UU.height = jU
              }
            },
            metadata: eU
          }, YU, IU), (0, wU.i)(null, null, TU, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "renderTargetSamplingMode" in UU,
              get: UU => UU.renderTargetSamplingMode,
              set: (UU, jU) => {
                UU.renderTargetSamplingMode = jU
              }
            },
            metadata: eU
          }, GU, hU), (0, wU.i)(null, null, AU, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "clearColor" in UU,
              get: UU => UU.clearColor,
              set: (UU, jU) => {
                UU.clearColor = jU
              }
            },
            metadata: eU
          }, VU, yU), (0, wU.i)(null, null, aU, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoClear" in UU,
              get: UU => UU.autoClear,
              set: (UU, jU) => {
                UU.autoClear = jU
              }
            },
            metadata: eU
          }, iU, gU), (0, wU.i)(null, null, fU, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceAutoClearInAlphaMode" in UU,
              get: UU => UU.forceAutoClearInAlphaMode,
              set: (UU, jU) => {
                UU.forceAutoClearInAlphaMode = jU
              }
            },
            metadata: eU
          }, QU, CU), (0, wU.i)(null, null, DU, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaConstants" in UU,
              get: UU => UU.alphaConstants,
              set: (UU, jU) => {
                UU.alphaConstants = jU
              }
            },
            metadata: eU
          }, mU, kU), (0, wU.i)(null, null, RU, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "enablePixelPerfectMode" in UU,
              get: UU => UU.enablePixelPerfectMode,
              set: (UU, jU) => {
                UU.enablePixelPerfectMode = jU
              }
            },
            metadata: eU
          }, sU, bU), (0, wU.i)(null, null, LU, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceFullscreenViewport" in UU,
              get: UU => UU.forceFullscreenViewport,
              set: (UU, jU) => {
                UU.forceFullscreenViewport = jU
              }
            },
            metadata: eU
          }, MU, xU), (0, wU.i)(null, null, SU, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "scaleMode" in UU,
              get: UU => UU.scaleMode,
              set: (UU, jU) => {
                UU.scaleMode = jU
              }
            },
            metadata: eU
          }, vU, PU), (0, wU.i)(null, null, cU, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: UU => "alwaysForcePOT" in UU,
              get: UU => UU.alwaysForcePOT,
              set: (UU, jU) => {
                UU.alwaysForcePOT = jU
              }
            },
            metadata: eU
          }, dU, Uj), (0, wU.i)(null, null, NU, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: UU => "_samples" in UU,
              get: UU => UU._samples,
              set: (UU, jU) => {
                UU._samples = jU
              }
            },
            metadata: eU
          }, jj, ej), (0, wU.i)(null, null, XU, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "adaptScaleToCurrentViewport" in UU,
              get: UU => UU.adaptScaleToCurrentViewport,
              set: (UU, jU) => {
                UU.adaptScaleToCurrentViewport = jU
              }
            },
            metadata: eU
          }, nj, Fj), eU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eU
          })
        })(), UU
      })(),
      tU = !1;

    function HU() {
      tU || (tU = !0, aU.b.prototype.setTextureFromPostProcess = function(UU, jU, eU) {
        let nU = null;
        jU && (jU._forcedOutputTexture ? nU = jU._forcedOutputTexture : jU._textures.data[jU._currentRenderTextureInd] && (nU = jU._textures.data[jU._currentRenderTextureInd])), this._bindTexture(UU, nU?.texture ?? null, eU)
      }, aU.b.prototype.setTextureFromPostProcessOutput = function(UU, jU, eU) {
        this._bindTexture(UU, jU?._outputTexture?.texture ?? null, eU)
      }, AU.c.prototype.setTextureFromPostProcess = function(UU, jU) {
        this._engine.setTextureFromPostProcess(this._samplers[UU], jU, UU)
      }, AU.c.prototype.setTextureFromPostProcessOutput = function(UU, jU) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[UU], jU, UU)
      }, (0, WU.d)("BABYLON.PostProcess", fU))
    }
    var DU = eU(43397),
      RU = eU(45966),
      LU = eU(43728),
      SU = eU(43719),
      cU = eU(43743),
      NU = eU(43560),
      XU = eU(43437),
      oU = eU(43788);
    class EU {
      get renderList() {
        return this._renderList
      }
      set renderList(UU) {
        this._renderList !== UU && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), UU && (this._unObserveRenderList = (0, NU.e)(UU, this._renderListHasChanged)), this._renderList = UU)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(UU) {
        UU !== this._disableImageProcessing && (this._disableImageProcessing = UU, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(UU) {
        this._disableDepthPrePass = UU, this._renderingManager.disableDepthPrePass = UU
      }
      get name() {
        return this._name
      }
      set name(UU) {
        if (this._name !== UU) {
          if (this._name = UU, this._sceneUBOs)
            for (let UU = 0; UU < this._sceneUBOs.length; ++UU) this._sceneUBOs[UU].name = `Scene ubo #${UU} for ${this.name}`;
          if (this._scene)
            for (let UU = 0; UU < this._renderPassIds.length; ++UU) {
              const jU = this._renderPassIds[UU];
              this._engine._renderPassNames[jU] = `${this._name}#${UU}`
            }
        }
      }
      get renderPassIds() {
        return this._renderPassIds
      }
      get currentRefreshId() {
        return this._currentRefreshId
      }
      getActiveMeshes() {
        return this._activeMeshes
      }
      setMaterialForRendering(UU, jU) {
        let eU;
        eU = Array.isArray(UU) ? UU : [UU];
        for (let nU = 0; nU < eU.length; ++nU)
          for (let UU = 0; UU < this.options.numPasses; ++UU) {
            let FU = eU[nU];
            eU[nU].XeU && (FU = eU[nU].oeU), FU.setMaterialForRenderPass(this._renderPassIds[UU], void 0 !== jU ? Array.isArray(jU) ? jU[UU] : jU : void 0)
          }
      }
      _freezeActiveMeshes(UU) {
        this._freezeActiveMeshesCancel = (0, XU.g)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, UU)
            for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((UU, jU) => {
          this._freezeActiveMeshesCancel = null, jU ? (DU.d.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), UU && DU.d.Error(UU)) : (DU.d.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), UU && (DU.d.Error(UU), UU.stack && DU.d.Error(UU.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._unFreeze();
        this._isFrozen = !1
      }
      constructor(UU, jU, eU) {
        this._unObserveRenderList = null, this._renderListHasChanged = (UU, jU) => {
          const eU = this._renderList ? this._renderList.length : 0;
          if (0 === jU && eU > 0 || 0 === eU)
            for (const nU of this._scene.meshes) nU._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new uU.e, this.onAfterRenderObservable = new uU.e, this.onBeforeRenderingManagerRenderObservable = new uU.e, this.onAfterRenderingManagerRenderObservable = new uU.e, this.onInitRenderingObservable = new uU.e, this.onFinishRenderingObservable = new uU.e, this.onFastPathRenderObservable = new uU.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new qU.e(256), this._activeBoundingBoxes = new qU.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = UU, this._scene = jU, this._engine = this._scene.ZH(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...eU
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new cU.c(jU), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const UU of this._scene.lights) UU.getTypeID() === oU.b.LIGHTTYPEID_CLUSTERED_CONTAINER && UU.isSupported && UU._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._engine.releaseRenderPassId(this._renderPassIds[UU]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._renderPassIds[UU] = this._engine.createRenderPassId(`${this.name}#${UU}`)
      }
      _createSceneUBO(UU, jU) {
        const eU = this._scene.ZH(),
          nU = new SU.c(eU, void 0, jU, UU, void 0, !1);
        return nU.addUniform("viewProjection", 16), jU && nU.addUniform("viewProjectionR", 16), nU.addUniform("view", 16), nU.addUniform("projection", 16), nU.addUniform("vEyePosition", 4), nU.addUniform("inverseProjection", 16), nU
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const UU = this._engine._currentRenderTarget,
          jU = !(!UU || !UU.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const UU = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${UU} for ${this.name}`, jU)), this._sceneUBOIsMultiview.push(jU)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== jU && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, jU), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = jU);
        const eU = this._sceneUBOs[this._currentSceneUBOIndex++];
        return eU.unbindEffect(), eU
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(UU) {
        this._refreshRate = UU, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(UU, jU) {
        this.prepareRenderList(), this.initRender(UU, jU);
        const eU = this._checkReadiness();
        return this.finishRender(), eU
      }
      prepareRenderList() {
        const UU = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let jU = 0; jU < this._waitingRenderList.length; jU++) {
              const eU = this._waitingRenderList[jU],
                nU = UU.getMeshById(eU);
              nU && this.renderList.push(nU)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const UU = this._scene.meshes;
          for (let jU = 0; jU < UU.length; jU++) {
            const eU = UU[jU];
            this.renderListPredicate(eU) && this.renderList.push(eU)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(UU, jU) {
        const eU = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), eU && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(eU.getViewMatrix(), eU.getProjectionMatrix(!0)), this._scene._activeCamera = eU, this._engine.setViewport(eU.rigParent ? eU.rigParent.viewport : eU.viewport, UU, jU)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const UU = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (UU.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), UU._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== UU.activeCamera && UU.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), UU.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[UU], this.onBeforeRenderObservable.notifyObservers(UU);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(UU);
        else {
          const jU = this._prepareRenderingManager(UU),
            eU = this._scene.getOutlineRenderer?.(),
            nU = eU?.enabled;
          eU && (eU.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(UU), this._renderingManager.render(this.customRenderFunction, jU, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(UU), eU && (eU.enabled = nU)
        }
        jU || this.onAfterRenderObservable.notifyObservers(UU), this._engine.currentRenderPassId = eU
      }
      _checkReadiness() {
        const UU = this._scene,
          jU = this._engine.currentRenderPassId;
        let eU = !0;
        UU.getViewMatrix() || UU.updateTransformMatrix();
        const nU = this.options.numPasses;
        for (let FU = 0; FU < nU && eU; FU++) {
          const jU = this.renderList ? this.renderList : UU.frameGraph ? UU.meshes : UU.getActiveMeshes().data,
            OU = this.renderList || UU.frameGraph ? jU.length : UU.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[FU], this.onBeforeRenderObservable.notifyObservers(FU);
          let pU = null,
            KU = OU;
          this.getCustomRenderList && (pU = this.getCustomRenderList(FU, jU, OU), pU && (KU = pU.length)), pU || (pU = jU), this.options.doNotChangeAspectRatio || UU.updateTransformMatrix(!0);
          for (let UU = 0; UU < KU && eU; ++UU) {
            const jU = pU[UU];
            if (!jU.isEnabled() || jU.isBlocked || !jU.isVisible || !jU.FX) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(jU, this.refreshRate, !0)) {
                eU = !1;
                continue
              }
            } else if (!jU.isReady(!0)) {
              eU = !1;
              continue
            }
            let nU = jU._edgesRenderer,
              FU = jU.hasThinInstances;
            if (jU.XeU) {
              const UU = jU.oeU;
              UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (nU = UU._edgesRenderer, FU = !0)
            } else jU.EeU && jU.edgesShareWithInstances && (FU = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && nU?.isEnabled && (nU.isReady(FU) || (eU = !1))
          }
          if (this.renderParticles && UU.particlesEnabled) {
            const jU = this.particleSystemList || UU.cX;
            for (const UU of jU) UU.isReady() || (eU = !1)
          }
          if (this.renderSprites && UU.spritesEnabled) {
            const jU = this.spriteManagerList || UU.spriteManagers;
            if (jU)
              for (const nU of jU) UU.activeCamera && 0 === (nU.layerMask & UU.activeCamera.layerMask) || nU.isReady && !nU.isReady() && (eU = !1)
          }
          this.onAfterRenderObservable.notifyObservers(FU), nU > 1 && (UU.incrementRenderId(), UU.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = jU, eU
      }
      _prepareRenderingManager() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this._scene;
        let nU, FU, OU = null;
        const pU = this.renderList ? this.renderList : eU.frameGraph ? eU.meshes : eU.getActiveMeshes().data,
          KU = this.renderList || eU.frameGraph ? pU.length : eU.getActiveMeshes().length;
        if (this.getCustomRenderList && (OU = this.getCustomRenderList(UU, pU, KU)), OU) nU = OU.length, FU = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !jU && !this._engine.isWebGPU) return pU;
          this._defaultRenderListPrepared = !0, OU = pU, nU = KU, FU = !this.renderList || this.forceLayerMaskCheck
        }
        const TU = eU.activeCamera,
          wU = this.cameraForLOD ?? TU,
          qU = eU.getBoundingBoxRenderer?.();
        if (eU._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && qU) {
            qU.reset();
            for (let UU = 0; UU < this._activeBoundingBoxes.length; UU++) {
              const jU = this._activeBoundingBoxes.data[UU];
              qU.renderList.push(jU)
            }
          }
          return OU
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), qU && qU.reset(), this.renderMeshes) {
          const UU = eU.getRenderId(),
            jU = eU.getFrameId();
          for (let pU = 0; pU < nU; pU++) {
            const nU = OU[pU];
            if (nU && !nU.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(nU, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!nU.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let OU, pU;
              if (wU) {
                const UU = nU._internalAbstractMeshDataInfo._currentLOD.get(wU);
                UU && UU[1] === jU ? OU = UU[0] : (OU = eU.customLODSelector ? eU.customLODSelector(nU, wU) : nU.getLOD(wU), UU ? (UU[0] = OU, UU[1] = jU) : nU._internalAbstractMeshDataInfo._currentLOD.set(wU, [OU, jU]))
              } else OU = nU;
              if (!OU) continue;
              if (OU !== nU && 0 !== OU.billboardMode && OU.computeWorldMatrix(), OU._preActivateForIntermediateRendering(UU), pU = !(!FU || !TU) && 0 === (nU.layerMask & TU.layerMask), nU.isEnabled() && nU.isVisible && nU.FX && !pU) {
                if (this._activeMeshes.push(nU), OU._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, OU !== nU && OU._activate(UU, !0), this.enableBoundingBoxRendering && qU && qU._preActiveMesh(nU), nU._activate(UU, !0) && nU.FX.length) {
                  nU.XeU ? nU._internalAbstractMeshDataInfo._actAsRegularMesh && (OU = nU) : OU._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, OU._internalAbstractMeshDataInfo._isActiveIntermediate = !0, eU._prepareSkeleton(OU);
                  for (let UU = 0; UU < OU.FX.length; UU++) {
                    const jU = OU.FX[UU];
                    this.enableBoundingBoxRendering && qU && qU._evaluateSubMesh(nU, jU), this._renderingManager.dispatch(jU, OU)
                  }
                }
                nU._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && qU && jU)
          for (let uU = 0; uU < qU.renderList.length; uU++) {
            const UU = qU.renderList.data[uU];
            this._activeBoundingBoxes.push(UU)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const UU = this.particleSystemList || eU.cX;
          for (let jU = 0; jU < UU.length; jU++) {
            const eU = UU[jU],
              nU = eU.emitter;
            eU.isStarted() && nU && (!nU.position || nU.isEnabled()) && this._renderingManager.dispatchParticles(eU)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return OU
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(UU, jU, eU, nU)
      }
      setRenderingAutoClearDepthStencil(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(UU, jU, eU, nU), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const UU = new EU(this.name, this._scene, this.options);
        return this.renderList && (UU.renderList = this.renderList.slice(0)), UU
      }
      dispose() {
        const UU = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          jU = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let eU = 0; eU < jU; eU++) {
          const jU = UU[eU];
          jU && void 0 !== jU.getMaterialForRenderPass(this.renderPassId) && jU.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const eU of this._sceneUBOs) eU.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === EU.REFRESHRATE_RENDER_ONCE && (this.refreshRate = EU.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    EU.REFRESHRATE_RENDER_ONCE = 0, EU.REFRESHRATE_RENDER_ONEVERYFRAME = 1, EU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var BU = eU(43429);
    class ZU extends RU.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(UU) {
        this._objectRenderer.renderListPredicate = UU
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(UU) {
        this._objectRenderer.renderList = UU
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(UU) {
        this._objectRenderer.particleSystemList = UU
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(UU) {
        this._objectRenderer.getCustomRenderList = UU
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(UU) {
        this._objectRenderer.renderParticles = UU
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(UU) {
        this._objectRenderer.renderSprites = UU
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(UU) {
        this._objectRenderer.enableBoundingBoxRendering = UU
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(UU) {
        this._objectRenderer.enableOutlineRendering = UU
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(UU) {
        this._objectRenderer.forceLayerMaskCheck = UU
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(UU) {
        this._objectRenderer.activeCamera = UU
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(UU) {
        this._objectRenderer.cameraForLOD = UU
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(UU) {
        this._objectRenderer.disableImageProcessing = UU
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(UU) {
        this._objectRenderer.customIsReadyFunction = UU
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(UU) {
        this._objectRenderer.customRenderFunction = UU
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(UU) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(UU)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(UU) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(UU) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
      }
      set onClear(UU) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(UU)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(UU) {
        this._objectRenderer._waitingRenderList = UU
      }
      get renderPassId() {
        return this._objectRenderer.renderPassId
      }
      get renderPassIds() {
        return this._objectRenderer.renderPassIds
      }
      get currentRefreshId() {
        return this._objectRenderer.currentRefreshId
      }
      setMaterialForRendering(UU, jU) {
        this._objectRenderer.setMaterialForRendering(UU, jU)
      }
      get isMulti() {
        return this._renderTarget?.isMulti ?? !1
      }
      get renderTargetOptions() {
        return this._renderTargetOptions
      }
      get renderTarget() {
        return this._renderTarget
      }
      _onRatioRescale() {
        this._sizeRatio && this.resize(this._initialSizeParameter)
      }
      set boundingBoxSize(UU) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(UU)) return;
        this._boundingBoxSize = UU;
        const jU = this.j_();
        jU && jU.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(UU, jU, eU) {
        let nU, OU, pU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          KU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          TU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          wU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          qU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : RU.e.TRILINEAR_SAMPLINGMODE,
          AU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          lU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          JU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          WU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          aU = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          zU = arguments.length > 13 ? arguments[13] : void 0,
          fU = arguments.length > 14 ? arguments[14] : void 0,
          tU = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          HU = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          LU = !0,
          SU = !1;
        if ("object" === typeof pU) {
          const UU = pU;
          pU = !!UU.generateMipMaps, KU = UU.doNotChangeAspectRatio ?? !0, TU = UU.type ?? 0, wU = !!UU.isCube, qU = UU.samplingMode ?? RU.e.TRILINEAR_SAMPLINGMODE, AU = UU.generateDepthBuffer ?? !0, lU = !!UU.generateStencilBuffer, JU = !!UU.isMulti, WU = UU.format ?? 5, aU = !!UU.delayAllocation, zU = UU.samples, fU = UU.creationFlags, tU = !!UU.noColorAttachment, HU = !!UU.useSRGBBuffer, nU = UU.colorAttachment, LU = UU.gammaSpace ?? LU, OU = UU.existingObjectRenderer, SU = !!UU.enableClusteredLights
        }
        if (super(null, eU, !pU, void 0, qU, void 0, void 0, void 0, void 0, WU), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new uU.e, this.onAfterUnbindObservable = new uU.e, this.onClearObservable = new uU.e, this.onResizeObservable = new uU.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = FU.s.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(eU = this.j_())) return;
        const cU = this.j_().ZH();
        this._gammaSpace = LU, this._coordinatesMode = RU.e.PROJECTION_MODE, this.name = UU, this.isRenderTarget = !0, this._initialSizeParameter = jU, this._dontDisposeObjectRenderer = !!OU, this._processSizeParameter(jU), this._objectRenderer = OU ?? new EU(UU, eU, {
          numPasses: wU ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: KU,
          enableClusteredLights: SU
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const UU = this._scene;
          if (!this._disableEngineStages)
            for (const jU of UU._beforeRenderTargetClearStage) jU.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cU) : this.skipInitialClear || cU.clear(this.clearColor ?? UU.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || UU.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const jU of UU._beforeRenderTargetDrawStage) jU.action(this, this._currentFaceIndex, this._currentLayer);
          cU._debugPushGroup && cU._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (cU._debugPopGroup && cU._debugPopGroup(), !this._disableEngineStages)
            for (const jU of this._scene._afterRenderTargetDrawStage) jU.action(this, this._currentFaceIndex, this._currentLayer);
          const UU = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const jU of this._scene._afterRenderTargetPostProcessStage) jU.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = UU), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), cU) : DU.d.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(cU) : this.skipInitialClear || cU.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = cU.onResizeObservable.add((() => {})), this._generateMipMaps = !!pU, this._doNotChangeAspectRatio = KU, JU || (this._renderTargetOptions = {
          generateMipMaps: pU,
          type: TU,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: AU,
          generateStencilBuffer: lU,
          samples: zU,
          creationFlags: fU,
          noColorAttachment: tU,
          useSRGBBuffer: HU,
          colorAttachment: nU,
          label: this.name
        }, this.samplingMode === RU.e.NEAREST_SAMPLINGMODE && (this.wrapU = RU.e.CLAMP_ADDRESSMODE, this.wrapV = RU.e.CLAMP_ADDRESSMODE), aU || (wU ? (this._renderTarget = eU.ZH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = RU.e.INVCUBIC_MODE, this._textureMatrix = FU.e.Identity()) : this._renderTarget = eU.ZH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== zU && (this.samples = zU)))
      }
      createDepthStencilTexture() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          OU = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(UU, jU, eU, nU, FU, OU)
      }
      _processSizeParameter(UU) {
        if (UU.ratio) {
          this._sizeRatio = UU.ratio;
          const jU = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(jU.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(jU.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = UU
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(UU) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(UU))
      }
      addPostProcess(UU) {
        if (!this._postProcessManager) {
          const UU = this.j_();
          if (!UU) return;
          this._postProcessManager = new LU.b(UU), this._postProcesses = new Array
        }
        this._postProcesses.push(UU), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (UU)
            for (const UU of this._postProcesses) UU.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(UU) {
        if (!this._postProcesses) return;
        const jU = this._postProcesses.indexOf(UU); - 1 !== jU && (this._postProcesses.splice(jU, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(UU) {
        this._objectRenderer.refreshRate = UU
      }
      _shouldRender() {
        return this._objectRenderer.shouldRender()
      }
      getRenderSize() {
        return this.getRenderWidth()
      }
      getRenderWidth() {
        return this._size.width ? this._size.width : this._size
      }
      getRenderHeight() {
        return this._size.width ? this._size.height : this._size
      }
      getRenderLayers() {
        const UU = this._size.layers;
        if (UU) return UU;
        const jU = this._size.depth;
        return jU || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(UU) {
        const jU = Math.max(1, this.getRenderSize() * UU);
        this.resize(jU)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(UU) {
        const jU = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const eU = this.j_();
        eU && (this._processSizeParameter(UU), this._renderTarget = jU ? eU.ZH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : eU.ZH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(UU, jU)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => eU(56327))).then((UU => this._dumpTools = UU))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const UU = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), UU
      }
      _render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this.j_();
        if (!eU) return;
        void 0 !== this.useCameraPostProcesses && (UU = this.useCameraPostProcesses);
        const nU = eU.ZH();
        if (nU._debugPushGroup && nU._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let FU = 0; FU < 6; FU++) this._renderToTarget(FU, UU, jU), eU.incrementRenderId(), eU.resetCachedMaterial();
          else this._renderToTarget(0, UU, jU);
        else
          for (let FU = 0; FU < this.getRenderLayers(); FU++) this._renderToTarget(0, UU, jU, FU), eU.incrementRenderId(), eU.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), nU._debugPopGroup && nU._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(UU, jU) {
        const eU = UU * jU,
          FU = (0, nU.o)(eU + 16384 / (128 + eU));
        return Math.min((0, nU.c)(UU), FU)
      }
      _bindFrameBuffer() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = this.j_();
        if (!eU) return;
        const nU = eU.ZH();
        this._renderTarget && nU.bindFramebuffer(this._renderTarget, this.isCube ? UU : void 0, void 0, void 0, this.ignoreCameraViewport, 0, jU)
      }
      _unbindFrameBuffer(UU, jU) {
        this._renderTarget && UU.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(jU)
        }))
      }
      _prepareFrame(UU, jU, eU, nU) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(jU, eU) : nU && UU.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(jU, eU)
      }
      _renderToTarget(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const FU = this.j_();
        if (!FU) return;
        const OU = FU.ZH();
        this._currentFaceIndex = UU, this._currentLayer = nU, this._currentUseCameraPostProcess = jU, this._currentDumpForDebug = eU, this._prepareFrame(FU, UU, nU, jU), this._objectRenderer.render(UU + nU, !0), this._unbindFrameBuffer(OU, UU), this._texture && this.isCube && 5 === UU && OU.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(UU, jU, eU, nU)
      }
      setRenderingAutoClearDepthStencil(UU, jU) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(UU, jU)
      }
      clone() {
        const UU = this.getSize(),
          jU = new ZU(this.name, UU, this.j_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return jU.hasAlpha = this.hasAlpha, jU.level = this.level, jU.coordinatesMode = this.coordinatesMode, this.renderList && (jU.renderList = this.renderList.slice(0)), jU
      }
      serialize() {
        if (!this.name) return null;
        const UU = super.serialize();
        if (UU.renderTargetSize = this.getRenderSize(), UU.renderList = [], this.renderList)
          for (let jU = 0; jU < this.renderList.length; jU++) UU.renderList.push(this.renderList[jU].id);
        return UU
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.j_().ZH().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const UU = this.j_();
        if (!UU) return;
        let jU = UU.customRenderTargets.indexOf(this);
        jU >= 0 && UU.customRenderTargets.splice(jU, 1);
        for (const eU of UU.cameras) jU = eU.customRenderTargets.indexOf(this), jU >= 0 && eU.customRenderTargets.splice(jU, 1);
        this._renderTarget?.dispose(), this._renderTarget = null, this._texture = null, super.dispose()
      }
      _rebuild() {
        this._objectRenderer._rebuild(), this._postProcessManager && this._postProcessManager._rebuild()
      }
      freeRenderingGroups() {
        this._objectRenderer.freeRenderingGroups()
      }
      getViewCount() {
        return 1
      }
    }
    ZU.REFRESHRATE_RENDER_ONCE = EU.REFRESHRATE_RENDER_ONCE, ZU.REFRESHRATE_RENDER_ONEVERYFRAME = EU.REFRESHRATE_RENDER_ONEVERYFRAME, ZU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = EU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(ZU.prototype, "noPrePassRenderer") || Object.defineProperty(ZU.prototype, "noPrePassRenderer", (0, BU.g)("RenderTargetTexture", "noPrePassRenderer"));
    var rU = eU(43383);
    class YU extends zU.e {
      _gatherImports(UU, jU) {
        UU ? (this._webGPUReady = !0, jU.push(Promise.all([eU.e(418).then((() => eU(67288)))]))) : jU.push(Promise.all([eU.e(419).then((() => eU(67294)))])), super._gatherImports(UU, jU)
      }
      constructor(UU) {
        let jU = arguments.length > 2 ? arguments[2] : void 0;
        const eU = {
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || rU.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: YU.FragmentUrl,
          ...jU
        };
        eU.engine || (eU.engine = rU.b.LastCreatedEngine), super(eU)
      }
    }
    YU.FragmentUrl = "pass";
    class IU extends zU.e {
      _gatherImports(UU, jU) {
        UU ? (this._webGPUReady = !0, jU.push(Promise.all([eU.e(420).then((() => eU(67296)))]))) : jU.push(Promise.all([eU.e(421).then((() => eU(67304)))])), super._gatherImports(UU, jU)
      }
      constructor(UU) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || rU.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: IU.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(UU) {
        if (!(UU < 0 || UU > 5)) switch (this._face = UU, this._face) {
          case 0:
            this.updateEffect("#define POSITIVEX");
            break;
          case 1:
            this.updateEffect("#define NEGATIVEX");
            break;
          case 2:
            this.updateEffect("#define POSITIVEY");
            break;
          case 3:
            this.updateEffect("#define NEGATIVEY");
            break;
          case 4:
            this.updateEffect("#define POSITIVEZ");
            break;
          case 5:
            this.updateEffect("#define NEGATIVEZ")
        }
      }
    }
    IU.FragmentUrl = "passCube";
    (() => {
      var UU;
      let jU, eU = fU,
        nU = [];
      UU = class extends eU {
        get face() {
          return this._effectWrapper.face
        }
        set face(UU) {
          this._effectWrapper.face = UU
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(UU, jU) {
          let eU = arguments.length > 4 ? arguments[4] : void 0;
          const FU = {
            size: "number" === typeof jU ? jU : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: eU,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...jU
          };
          super(UU, YU.FragmentUrl, {
            effectWrapper: "number" !== typeof jU && jU.effectWrapper ? void 0 : new IU(UU, eU, FU),
            ...FU
          }), (0, wU.l)(this, nU)
        }
        static _Parse(jU, eU, nU, FU) {
          return JU.b.Parse((() => new UU(jU.name, jU.options, eU, jU.renderTargetSamplingMode, jU._engine, jU.reusable)), jU, nU, FU)
        }
      }, (() => {
        const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(eU[Symbol.metadata] ?? null) : void 0;
        jU = [(0, lU.L)()], (0, wU.i)(UU, null, jU, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: UU => "face" in UU,
            get: UU => UU.face
          },
          metadata: FU
        }, null, nU), FU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FU
        })
      })()
    })();
    var GU = eU(43644);
    GU.f, GU.b;
    eU(56327);
    var hU = eU(43639);
    const VU = "image/png",
      yU = [134, 22, 135, 150, 246, 214, 150, 54];

    function iU(UU) {
      const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      let eU = 0;
      for (let pU = 0; pU < yU.length; pU++)
        if (jU.getUint8(eU++) !== yU[pU]) return DU.d.Error("Not a babylon environment map"), null;
      let nU, FU = "";
      for (; nU = jU.getUint8(eU++);) FU += String.fromCharCode(nU);
      let OU = JSON.parse(FU);
      return OU = gU(OU), OU.binaryDataPosition = eU, OU.specular && (OU.specular.lodGenerationScale = OU.specular.lodGenerationScale || .8), OU
    }

    function gU(UU) {
      if (UU.version > 2) throw new Error(`Unsupported babylon environment map version "${UU.version}". Latest supported version is "2".`);
      return 2 === UU.version ? UU : UU = {
        ...UU,
        version: 2,
        imageType: VU
      }
    }

    function QU(UU, jU) {
      const eU = (jU = gU(jU)).specular;
      let nU = Math.log2(jU.width);
      if (nU = Math.round(nU) + 1, eU.mipmaps.length !== 6 * nU) throw new Error(`Unsupported specular mipmaps number "${eU.mipmaps.length}"`);
      const FU = new Array(nU);
      for (let OU = 0; OU < nU; OU++) {
        FU[OU] = new Array(6);
        for (let nU = 0; nU < 6; nU++) {
          const pU = eU.mipmaps[6 * OU + nU];
          FU[OU][nU] = new Uint8Array(UU.buffer, UU.byteOffset + jU.binaryDataPosition + pU.position, pU.length)
        }
      }
      return FU
    }

    function CU(UU, jU) {
      jU = gU(jU);
      const eU = new Array(6),
        nU = jU.irradiance?.irradianceTexture;
      if (nU) {
        if (6 !== nU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${nU.faces.length}"`);
        for (let FU = 0; FU < 6; FU++) {
          const OU = nU.faces[FU];
          eU[FU] = new Uint8Array(UU.buffer, UU.byteOffset + jU.binaryDataPosition + OU.position, OU.length)
        }
      }
      return eU
    }

    function mU(UU, jU, eU) {
      const nU = (eU = gU(eU)).specular;
      if (!nU) return Promise.resolve([]);
      UU._lodGenerationScale = nU.lodGenerationScale;
      const OU = [],
        pU = QU(jU, eU);
      OU.push(sU(UU, pU, eU.imageType));
      const KU = eU.irradiance?.irradianceTexture;
      if (KU) {
        const nU = CU(jU, eU);
        let pU = null;
        eU.irradiance?.irradianceTexture?.dominantDirection && (pU = FU.s.FromArray(eU.irradiance.irradianceTexture.dominantDirection)), OU.push(bU(UU, nU, KU.size, eU.imageType, pU))
      }
      return Promise.all(OU)
    }
    async function kU(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
      return await new Promise(((uU, AU) => {
        if (eU) {
          const eU = jU.createTexture(null, !0, !0, null, 1, null, (UU => {
            AU(UU)
          }), UU);
          nU?.onEffectCreatedObservable.addOnce((KU => {
            KU.executeWhenCompiled((() => {
              nU.externalTextureSamplerBinding = !0, nU.onApply = nU => {
                nU._bindTexture("textureSampler", eU), nU.setFloat2("scale", 1, jU._features.needsInvertingBitmap && UU instanceof ImageBitmap ? -1 : 1)
              }, jU.scenes.length && (jU.scenes[0].postProcessManager.directRender([nU], wU, !0, OU, pU), jU.restoreDefaultFramebuffer(), eU.dispose(), URL.revokeObjectURL(FU), uU())
            }))
          }))
        } else {
          if (jU._uploadImageToTexture(qU, UU, OU, pU), KU) {
            const eU = TU[pU];
            eU && jU._uploadImageToTexture(eU._texture, UU, OU, 0)
          }
          uU()
        }
      }))
    }
    async function sU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VU;
      const nU = UU.ZH();
      UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, nU.updateTextureSamplingMode(3, UU), await MU(UU, jU, !0, eU), UU.isReady = !0
    }
    async function bU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VU,
        FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const OU = UU.ZH(),
        pU = new KU.d(OU, 5),
        wU = new TU.c(OU, pU);
      UU._irradianceTexture = wU, wU._dominantDirection = FU, pU.isCube = !0, pU.format = 5, pU.type = 0, pU.generateMipMaps = !0, pU._cachedAnisotropicFilteringLevel = null, pU.generateMipMaps = !0, pU.width = eU, pU.height = eU, OU.updateTextureSamplingMode(3, pU), await MU(pU, [jU], !1, nU), OU.generateMipMapsForCubemap(pU), pU.isReady = !0
    }
    async function MU(UU, jU, FU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VU;
      if (!(0, nU.h)(UU.width)) throw new Error("Texture size must be a power of two");
      const wU = (0, OU.m)(UU.width) + 1,
        qU = UU.ZH();
      let uU = !1,
        AU = !1,
        lU = null,
        JU = null,
        WU = null;
      const aU = qU.getCaps();
      aU.textureLOD ? qU._features.supportRenderAndCopyToLodForFloatTextures ? aU.textureHalfFloatRender && aU.textureHalfFloatLinearFiltering ? (uU = !0, UU.type = 2) : aU.textureFloatRender && aU.textureFloatLinearFiltering && (uU = !0, UU.type = 1) : uU = !1 : (uU = !1, AU = FU);
      let zU = 0;
      if (uU) qU.isWebGPU ? (zU = 1, await eU.e(399).then((() => eU(67225)))) : await eU.e(389).then((() => eU(67230))), lU = new fU("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qU, !1, void 0, UU.type, void 0, null, !1, void 0, zU), UU._isRGBD = !1, UU.invertY = !1, JU = qU.createRenderTargetCubeTexture(UU.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: UU.type,
        format: 5
      });
      else if (UU._isRGBD = !0, UU.invertY = !0, AU) {
        const jU = 3;
        WU = {};
        const eU = UU._lodGenerationScale,
          nU = UU._lodGenerationOffset;
        for (let FU = 0; FU < jU; FU++) {
          const OU = (wU - 1) * eU + nU,
            pU = nU + (OU - nU) * (1 - FU / (jU - 1)),
            uU = Math.round(Math.min(Math.max(pU, 0), OU)),
            AU = new KU.d(qU, 2);
          AU.isCube = !0, AU.invertY = !0, AU.generateMipMaps = !1, qU.updateTextureSamplingMode(2, AU);
          const lU = new TU.c(null);
          switch (lU._isCube = !0, lU._texture = AU, WU[uU] = lU, FU) {
            case 0:
              UU._lodTextureLow = lU;
              break;
            case 1:
              UU._lodTextureMid = lU;
              break;
            case 2:
              UU._lodTextureHigh = lU
          }
        }
      }
      const tU = [];
      for (let eU = 0; eU < jU.length; eU++)
        for (let nU = 0; nU < 6; nU++) {
          const FU = jU[eU][nU],
            OU = (0, hU.i)(FU),
            KU = new Blob([OU], {
              type: pU
            }),
            TU = URL.createObjectURL(KU);
          let wU;
          if (qU._features.forceBitmapOverHTMLImageElement) wU = qU.createImageBitmap(KU, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async jU => await kU(jU, qU, uU, lU, TU, nU, eU, AU, WU, JU, UU)));
          else {
            const jU = new Image;
            jU.src = TU, wU = new Promise(((FU, OU) => {
              jU.onload = () => {
                kU(jU, qU, uU, lU, TU, nU, eU, AU, WU, JU, UU).then((() => FU())).catch((UU => {
                  OU(UU)
                }))
              }, jU.onerror = UU => {
                OU(UU)
              }
            }))
          }
          tU.push(wU)
        }
      if (await Promise.all(tU), jU.length < wU) {
        let eU;
        const nU = Math.pow(2, wU - 1 - jU.length),
          FU = nU * nU * 4;
        switch (UU.type) {
          case 0:
            eU = new Uint8Array(FU);
            break;
          case 2:
            eU = new Uint16Array(FU);
            break;
          case 1:
            eU = new Float32Array(FU)
        }
        for (let OU = jU.length; OU < wU; OU++)
          for (let jU = 0; jU < 6; jU++) qU._uploadArrayBufferViewToTexture(JU?.texture || UU, eU, jU, OU)
      }
      if (JU) {
        const jU = UU._irradianceTexture;
        UU._irradianceTexture = null, qU._releaseTexture(UU), JU._swapAndDie(UU), UU._irradianceTexture = jU
      }
      lU && lU.dispose(), AU && (UU._lodTextureHigh && UU._lodTextureHigh._texture && (UU._lodTextureHigh._texture.isReady = !0), UU._lodTextureMid && UU._lodTextureMid._texture && (UU._lodTextureMid._texture.isReady = !0), UU._lodTextureLow && UU._lodTextureLow._texture && (UU._lodTextureLow._texture.isReady = !0))
    }

    function xU(UU, jU) {
      const eU = (jU = gU(jU)).irradiance;
      if (!eU) return;
      const nU = new pU.c;
      FU.s.FromArrayToRef(eU.x, 0, nU.x), FU.s.FromArrayToRef(eU.y, 0, nU.y), FU.s.FromArrayToRef(eU.z, 0, nU.z), FU.s.FromArrayToRef(eU.xx, 0, nU.xx), FU.s.FromArrayToRef(eU.yy, 0, nU.yy), FU.s.FromArrayToRef(eU.zz, 0, nU.zz), FU.s.FromArrayToRef(eU.yz, 0, nU.yz), FU.s.FromArrayToRef(eU.zx, 0, nU.zx), FU.s.FromArrayToRef(eU.xy, 0, nU.xy), UU._sphericalPolynomial = nU
    }
    var vU = eU(56294);
    let PU = !1;
    class dU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(UU, jU, eU, nU, FU) {
        if (Array.isArray(UU)) return;
        const OU = iU(UU);
        if (OU) {
          jU.width = OU.width, jU.height = OU.width;
          try {
            PU || (PU = !0, TU.c.prototype._sphericalPolynomialTargetSize = 0, TU.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(TU.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = vU.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((UU => {
                    this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(UU) {
                this._texture && (this._texture._sphericalPolynomial = UU)
              },
              enumerable: !0,
              configurable: !0
            })), xU(jU, OU), mU(jU, UU, OU).then((() => {
              jU.isReady = !0, jU.onLoadedObservable.notifyObservers(jU), jU.onLoadedObservable.clear(), nU && nU()
            }), (UU => {
              FU?.("Can not upload environment levels", UU)
            }))
          } catch (pU) {
            FU?.("Can not upload environment file", pU)
          }
        } else FU && FU("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56325: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      e: () => qU
    });
    var nU = eU(43723),
      FU = eU(43814),
      OU = eU(43381),
      pU = eU(43395),
      KU = eU(43900);
    const TU = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class wU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU;
        this._fullscreenViewport = new FU.e(0, 0, 1, 1);
        const eU = jU.positions ?? TU.positions,
          OU = jU.indices ?? TU.indices;
        this.engine = UU, this._vertexBuffers = {
          [nU.l.PositionKind]: new nU.l(UU, eU, nU.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = UU.createIndexBuffer(OU), this._indexBufferLength = OU.length, this._onContextRestoredObserver = UU.BeU.add((() => {
          this._indexBuffer = UU.createIndexBuffer(OU);
          for (const UU in this._vertexBuffers) {
            this._vertexBuffers[UU]._rebuild()
          }
        }))
      }
      setViewport() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(UU)
      }
      bindBuffers(UU) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, UU)
      }
      applyEffectWrapper(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = jU, this.engine.stencilState.stencilTest = eU, this.engine.enableEffect(UU.drawWrapper), this.bindBuffers(UU.effect), UU.onApplyObservable.notifyObservers({})
      }
      saveStates() {
        this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
      }
      restoreStates() {
        this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
      }
      draw() {
        this.engine.drawElementsType(0, 0, this._indexBufferLength)
      }
      _isRenderTargetTexture(UU) {
        return void 0 !== UU.renderTarget
      }
      render(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!UU.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const eU = null === jU ? null : this._isRenderTargetTexture(jU) ? jU.renderTarget : jU;
        eU && this.engine.bindFramebuffer(eU), this.applyEffectWrapper(UU), this.draw(), eU && this.engine.unBindFramebuffer(eU), this.restoreStates()
      }
      dispose() {
        const UU = this._vertexBuffers[nU.l.PositionKind];
        UU && (UU.dispose(), delete this._vertexBuffers[nU.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.BeU.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class qU {
      static RegisterShaderCodeProcessing(UU, jU) {
        jU ? qU._CustomShaderCodeProcessing[UU ?? ""] = jU : delete qU._CustomShaderCodeProcessing[UU ?? ""]
      }
      static _GetShaderCodeProcessing(UU) {
        return qU._CustomShaderCodeProcessing[UU] ?? qU._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(UU) {
        this.options.name = UU
      }
      isReady() {
        return this._drawWrapper.effect?.isReady() ?? !1
      }
      get drawWrapper() {
        return this._drawWrapper
      }
      get effect() {
        return this._drawWrapper.effect
      }
      set effect(UU) {
        this._drawWrapper.effect = UU
      }
      constructor(UU) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new OU.e(void 0, !0), this.onApplyObservable = new OU.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...UU,
          name: UU.name || "effectWrapper",
          engine: UU.engine,
          uniforms: UU.uniforms || UU.uniformNames || [],
          uniformNames: void 0,
          samplers: UU.samplers || UU.samplerNames || [],
          samplerNames: void 0,
          attributeNames: UU.attributeNames || ["position"],
          uniformBuffers: UU.uniformBuffers || [],
          defines: UU.defines || "",
          useShaderStore: UU.useShaderStore || !1,
          vertexUrl: UU.vertexUrl || UU.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: UU.fragmentShader || "pass",
          indexParameters: UU.indexParameters,
          blockCompilation: UU.blockCompilation || !1,
          shaderLanguage: UU.shaderLanguage || 0,
          onCompiled: UU.onCompiled || void 0,
          extraInitializations: UU.extraInitializations || void 0,
          extraInitializationsAsync: UU.extraInitializationsAsync || void 0,
          useAsPostProcess: UU.useAsPostProcess ?? !1,
          allowEmptySourceTexture: UU.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), UU.vertexUrl || UU.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.BeU.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new KU.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const jU = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, jU, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          nU = arguments.length > 2 ? arguments[2] : void 0,
          FU = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, FU && this._importPromises.push(...FU);
        const OU = this.options.engine.isWebGPU && !qU.ForceGLSL;
        this._gatherImports(OU, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(OU && this._webGPUReady ? eU.e(410).then((() => eU(67236))) : eU.e(411).then((() => eU(67243)))), void 0 !== nU && nU(OU, this._importPromises), OU && this._webGPUReady && (this.options.shaderLanguage = 1), UU || this.updateEffect(jU)
      }
      updateEffect() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          nU = arguments.length > 3 ? arguments[3] : void 0,
          FU = arguments.length > 4 ? arguments[4] : void 0,
          OU = arguments.length > 5 ? arguments[5] : void 0,
          KU = arguments.length > 6 ? arguments[6] : void 0,
          TU = arguments.length > 7 ? arguments[7] : void 0;
        const wU = qU._GetShaderCodeProcessing(this.name);
        if (wU?.defineCustomBindings) {
          const nU = jU?.slice() ?? [];
          nU.push(...this.options.uniforms);
          const FU = eU?.slice() ?? [];
          FU.push(...this.options.samplers), UU = wU.defineCustomBindings(this.name, UU, nU, FU), jU = nU, eU = FU
        }
        this.options.defines = UU || "";
        const uU = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let AU;
        AU = this.options.extraInitializationsAsync ? async () => {
          await (uU?.()), await this.options.extraInitializationsAsync()
        }: uU, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: KU ?? this._shaderPath.vertex,
          fragment: TU ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: jU || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: eU || this.options.samplers,
          defines: null !== UU ? UU : "",
          fallbacks: null,
          onCompiled: FU ?? this.options.onCompiled,
          onError: OU ?? null,
          indexParameters: nU || this.options.indexParameters,
          processCodeAfterIncludes: wU?.processCodeAfterIncludes ? (UU, jU) => wU.processCodeAfterIncludes(this.name, UU, jU) : null,
          processFinalCode: wU?.processFinalCode ? (UU, jU) => wU.processFinalCode(this.name, UU, jU) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: AU
        }, this.options.engine) : this._drawWrapper.effect = new pU.c(this._shaderPath, this.options.attributeNames, jU || this.options.uniforms, eU || this.options.samplerNames, this.options.engine, UU, void 0, FU || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, AU), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !UU && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), qU._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.ZH().BeU.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    qU.ForceGLSL = !1, qU._CustomShaderCodeProcessing = {}
  },
  56294: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(43547),
      FU = eU(43562),
      OU = eU(43540),
      pU = eU(43551),
      KU = eU(43614);
    class TU {
      constructor(UU, jU, eU, nU) {
        this.name = UU, this.worldAxisForNormal = jU, this.worldAxisForFileX = eU, this.worldAxisForFileY = nU
      }
    }
    class wU {
      static _NearestPow2Floor(UU) {
        return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(UU) {
        if (!UU.isCube) return null;
        UU.j_()?.ZH().flushFramebuffer();
        const jU = UU.getSize().width,
          eU = UU._sphericalPolynomialTargetSize,
          nU = eU > 0 ? this._NearestPow2Floor(eU) : 0,
          FU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
          OU = nU > 0 && nU < jU && FU,
          pU = OU ? Math.max(0, Math.round(Math.log2(jU / nU))) : 0,
          KU = OU ? Math.max(1, Math.floor(jU / Math.pow(2, pU))) : jU,
          TU = UU.readPixels(0, pU, void 0, !1),
          wU = UU.readPixels(1, pU, void 0, !1);
        let qU, uU;
        UU.isRenderTarget ? (qU = UU.readPixels(3, pU, void 0, !1), uU = UU.readPixels(2, pU, void 0, !1)) : (qU = UU.readPixels(2, pU, void 0, !1), uU = UU.readPixels(3, pU, void 0, !1));
        const AU = UU.readPixels(4, pU, void 0, !1),
          lU = UU.readPixels(5, pU, void 0, !1),
          JU = UU.gammaSpace,
          WU = nU > 0 && nU < jU && !OU;
        return new Promise((UU => {
          Promise.all([wU, TU, qU, uU, AU, lU]).then((eU => {
            let [FU, OU, pU, TU, wU, qU] = eU, uU = KU;
            if (WU) {
              const UU = 4;
              FU = this._DownsampleFace(FU, jU, nU, UU), OU = this._DownsampleFace(OU, jU, nU, UU), pU = this._DownsampleFace(pU, jU, nU, UU), TU = this._DownsampleFace(TU, jU, nU, UU), wU = this._DownsampleFace(wU, jU, nU, UU), qU = this._DownsampleFace(qU, jU, nU, UU), uU = nU
            }
            const AU = {
              size: uU,
              right: OU,
              left: FU,
              up: pU,
              down: TU,
              front: wU,
              back: qU,
              format: 5,
              type: FU instanceof Float32Array ? 1 : 0,
              gammaSpace: JU
            };
            UU(this.ConvertCubeMapToSphericalPolynomial(AU))
          }))
        }))
      }
      static _AreaElement(UU, jU) {
        return Math.atan2(UU * jU, Math.sqrt(UU * UU + jU * jU + 1))
      }
      static _DownsampleFace(UU, jU, eU, nU) {
        const FU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
          OU = eU * eU * nU,
          pU = new Float32Array(OU),
          KU = jU / eU,
          TU = 1 / (KU * KU);
        for (let qU = 0; qU < eU; qU++) {
          const UU = Math.floor(qU * KU),
            OU = Math.floor((qU + 1) * KU);
          for (let wU = 0; wU < eU; wU++) {
            const uU = Math.floor(wU * KU),
              AU = Math.floor((wU + 1) * KU),
              lU = (qU * eU + wU) * nU;
            for (let eU = 0; eU < nU; eU++) {
              let KU = 0;
              for (let pU = UU; pU < OU; pU++)
                for (let UU = uU; UU < AU; UU++) KU += FU[(pU * jU + UU) * nU + eU];
              pU[lU + eU] = KU * TU
            }
          }
        }
        if (UU instanceof Float32Array) return pU;
        const wU = new(0, UU.constructor)(OU);
        for (let qU = 0; qU < OU; qU++) wU[qU] = pU[qU] + .5 | 0;
        return wU
      }
      static ConvertCubeMapToSphericalPolynomial(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = jU > 0 ? this._NearestPow2Floor(jU) : 0;
        if (eU > 0 && UU.size > eU) {
          const jU = 5 === UU.format ? 4 : 3,
            nU = ["right", "left", "up", "down", "front", "back"],
            FU = {};
          for (const OU of nU) FU[OU] = this._DownsampleFace(UU[OU], UU.size, eU, jU);
          UU = {
            ...UU,
            ...FU,
            size: eU
          }
        }
        const nU = new OU.b;
        let TU = 0;
        const wU = 2 / UU.size,
          qU = wU,
          uU = .5 * wU,
          AU = uU - 1;
        for (let OU = 0; OU < 6; OU++) {
          const jU = this._FileFaces[OU],
            eU = UU[jU.name];
          let lU = AU;
          const JU = 5 === UU.format ? 4 : 3;
          for (let OU = 0; OU < UU.size; OU++) {
            let WU = AU;
            for (let qU = 0; qU < UU.size; qU++) {
              const AU = jU.worldAxisForFileX.scale(WU).add(jU.worldAxisForFileY.scale(lU)).add(jU.worldAxisForNormal);
              AU.normalize();
              const aU = this._AreaElement(WU - uU, lU - uU) - this._AreaElement(WU - uU, lU + uU) - this._AreaElement(WU + uU, lU - uU) + this._AreaElement(WU + uU, lU + uU);
              let zU = eU[OU * UU.size * JU + qU * JU + 0],
                fU = eU[OU * UU.size * JU + qU * JU + 1],
                tU = eU[OU * UU.size * JU + qU * JU + 2];
              isNaN(zU) && (zU = 0), isNaN(fU) && (fU = 0), isNaN(tU) && (tU = 0), 0 === UU.type && (zU /= 255, fU /= 255, tU /= 255), UU.gammaSpace && (zU = Math.pow((0, FU.e)(zU), pU.i), fU = Math.pow((0, FU.e)(fU), pU.i), tU = Math.pow((0, FU.e)(tU), pU.i));
              const HU = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const UU = Math.max(zU, fU, tU);
                if (UU > HU) {
                  const jU = HU / UU;
                  zU *= jU, fU *= jU, tU *= jU
                }
              } else zU = (0, FU.e)(zU, 0, HU), fU = (0, FU.e)(fU, 0, HU), tU = (0, FU.e)(tU, 0, HU);
              const DU = new KU.c(zU, fU, tU);
              nU.addLight(AU, DU, aU), TU += aU, WU += wU
            }
            lU += qU
          }
        }
        const lU = 6 * (4 * Math.PI) / 6 / TU;
        return nU.scaleInPlace(lU), nU.convertIncidentRadianceToIrradiance(), nU.convertIrradianceToLambertianRadiance(), OU.c.FromHarmonics(nU)
      }
    }
    wU._FileFaces = [new TU("right", new nU.s(1, 0, 0), new nU.s(0, 0, -1), new nU.s(0, -1, 0)), new TU("left", new nU.s(-1, 0, 0), new nU.s(0, 0, 1), new nU.s(0, -1, 0)), new TU("up", new nU.s(0, 1, 0), new nU.s(1, 0, 0), new nU.s(0, 0, 1)), new TU("down", new nU.s(0, -1, 0), new nU.s(1, 0, 0), new nU.s(0, 0, -1)), new TU("front", new nU.s(0, 0, 1), new nU.s(1, 0, 0), new nU.s(0, -1, 0)), new TU("back", new nU.s(0, 0, -1), new nU.s(-1, 0, 0), new nU.s(0, -1, 0))], wU.MAX_HDRI_VALUE = 4096, wU.PRESERVE_CLAMPED_COLORS = !1
  },
  56327: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Dispose: () => fU,
      DumpData: () => zU,
      DumpDataAsync: () => aU,
      DumpFramebuffer: () => WU,
      DumpTools: () => tU,
      EncodeImageAsync: () => JU,
      RegisterDumpTools: () => DU
    });
    var nU = eU(43581),
      FU = eU(56325),
      OU = eU(43673),
      pU = eU(43562),
      KU = eU(43383),
      TU = eU(43397),
      wU = eU(43635),
      qU = eU(43589);
    let uU = null;
    async function AU() {
      return uU || (uU = async function() {
        const UU = KU.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        UU instanceof OffscreenCanvas && TU.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: jU
        } = await Promise.resolve().then((() => eU(43392)));
        if (!jU.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const nU = new jU(UU, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        KU.b.Instances.pop(), KU.b.OnEnginesDisposedObservable.add((UU => {
          nU && UU !== nU && !nU.Qv && 0 === KU.b.Instances.length && fU()
        })), nU.getCaps().parallelShaderCompile = void 0;
        const OU = new FU.c(nU),
          {
            passPixelShader: pU
          } = await eU.e(419).then((() => eU(67294))),
          wU = new FU.e({
            engine: nU,
            name: pU.name,
            fragmentShader: pU.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: UU,
          dumpEngine: {
            engine: nU,
            renderer: OU,
            wrapper: wU
          }
        }
      }()), await uU
    }
    let lU = (() => {
      var UU;
      let jU, eU = [];
      return UU = class {
        static async EncodeImageAsync(UU, jU, eU, nU, FU, pU) {
          const KU = await AU(),
            TU = KU.dumpEngine;
          TU.engine.setSize(jU, eU, !0);
          const wU = TU.engine.createRawTexture(UU, jU, eU, 5, !1, !FU, 1);
          return TU.renderer.setViewport(), TU.renderer.applyEffectWrapper(TU.wrapper), TU.wrapper.effect._bindTexture("textureSampler", wU), TU.renderer.draw(), wU.dispose(), await new Promise(((UU, jU) => {
            OU.f.ToBlob(KU.canvas, (eU => {
              eU ? UU(eU) : jU(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), nU, pU)
          }))
        }
      }, (() => {
        const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jU = [qU.e], (0, nU.i)(UU, null, jU, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: UU => "EncodeImageAsync" in UU,
            get: UU => UU.EncodeImageAsync
          },
          metadata: FU
        }, null, eU), FU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FU
        }), (0, nU.l)(UU, eU)
      })(), UU
    })();
    const JU = lU.EncodeImageAsync;
    async function WU(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        OU = arguments.length > 5 ? arguments[5] : void 0,
        pU = arguments.length > 6 ? arguments[6] : void 0;
      const KU = await eU.readPixels(0, 0, UU, jU);
      zU(UU, jU, new Uint8Array(KU.buffer), nU, FU, OU, !0, void 0, pU)
    }
    async function aU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        FU = arguments.length > 4 ? arguments[4] : void 0,
        KU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        qU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        uU = arguments.length > 7 ? arguments[7] : void 0;
      if (eU instanceof Float32Array) {
        const UU = new Uint8Array(eU.length);
        let jU = eU.length;
        for (; jU--;) {
          const nU = eU[jU];
          UU[jU] = Math.round(255 * (0, pU.e)(nU))
        }
        eU = UU
      }
      const AU = await lU.EncodeImageAsync(eU, UU, jU, nU, KU, uU);
      void 0 !== FU && OU.f.DownloadBlob(AU, FU), AU.type !== nU && TU.d.Warn(`DumpData: The requested mimeType '${nU}' is not supported. The result has mimeType '${AU.type}' instead.`);
      const JU = await AU.arrayBuffer();
      return qU ? JU : `data:${nU};base64,${(0,wU.i)(JU)}`
    }

    function zU(UU, jU, eU, nU) {
      let FU = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== FU || nU || (FU = ""), aU(UU, jU, eU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", FU, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((UU => {
        nU && nU(UU)
      }))
    }

    function fU() {
      uU && (uU?.then((UU => {
        UU.canvas instanceof HTMLCanvasElement && UU.canvas.remove(), UU.dumpEngine && (UU.dumpEngine.engine.dispose(), UU.dumpEngine.renderer.dispose(), UU.dumpEngine.wrapper.dispose())
      })), uU = null)
    }
    const tU = {
      DumpData: zU,
      DumpDataAsync: aU,
      DumpFramebuffer: WU,
      Dispose: fU
    };
    let HU = !1;

    function DU() {
      if (HU) return;
      HU = !0;
      OU.f.DumpData = zU, OU.f.DumpDataAsync = aU, OU.f.DumpFramebuffer = WU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);