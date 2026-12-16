export const id = 381;
export const ids = [381];
export const modules = {
  56732: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      _ENVTextureLoader: () => BI
    });
    var pI = iI(43554),
      rI = iI(43596),
      mI = iI(43620),
      EI = iI(43587),
      gI = iI(43435),
      wI = iI(43635),
      MI = (iI(43732), iI(43640)),
      uI = iI(43747),
      xI = iI(43440),
      kI = iI(43454),
      eI = iI(43642),
      PI = iI(43662),
      DI = iI(43627),
      LI = iI(43520),
      XI = iI(56740);
    let HI = (() => {
        var II;
        let JI, mI, EI, gI, wI, kI, LI, HI, qI, ZI, KI, yI, cI, nI, CI, FI, NI = [],
          AI = [],
          VI = [],
          bI = [],
          WI = [],
          GI = [],
          jI = [],
          oI = [],
          fI = [],
          sI = [],
          tI = [],
          SI = [],
          TI = [],
          dI = [],
          aI = [],
          OI = [],
          YI = [],
          RI = [],
          QI = [],
          UI = [],
          lI = [],
          vI = [],
          zI = [],
          BI = [],
          IJ = [],
          JJ = [],
          iJ = [],
          pJ = [],
          rJ = [];
        return II = class {
          static get ForceGLSL() {
            return XI.h.ForceGLSL
          }
          static set ForceGLSL(II) {
            XI.h.ForceGLSL = II
          }
          static RegisterShaderCodeProcessing(II, JI) {
            XI.h.RegisterShaderCodeProcessing(II, JI)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(II) {
            this._effectWrapper.name = II
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(II) {
            this._effectWrapper.alphaMode = II
          }
          get samples() {
            return this._samples
          }
          set samples(II) {
            this._samples = Math.min(II, this._engine.getCaps().maxMSAASamples), this._textures.forEach((II => {
              II.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(II) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), II && (this._onActivateObserver = this.onActivateObservable.add(II))
          }
          set onSizeChanged(II) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(II)
          }
          set onApply(II) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(II)
          }
          set onBeforeRender(II) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
          }
          set onAfterRender(II) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(II) {
            this._forcedOutputTexture = II
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.biI
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.WiI(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(JI, iI, pI, mI, EI, gI) {
            let wI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              kI = arguments.length > 7 ? arguments[7] : void 0,
              eI = arguments.length > 8 ? arguments[8] : void 0,
              PI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              DI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              LI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              HI = arguments.length > 12 ? arguments[12] : void 0,
              qI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              ZI = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              KI = arguments.length > 15 ? arguments[15] : void 0,
              yI = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, MI.i)(this, NI), null), this.uniqueId = (0, MI.i)(this, AI, void 0), this.width = ((0, MI.i)(this, VI), (0, MI.i)(this, bI, -1)), this.height = ((0, MI.i)(this, WI), (0, MI.i)(this, GI, -1)), this.nodeMaterialSource = ((0, MI.i)(this, jI), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, MI.i)(this, oI, void 0), this.clearColor = ((0, MI.i)(this, fI), (0, MI.i)(this, sI, void 0)), this.autoClear = ((0, MI.i)(this, tI), (0, MI.i)(this, SI, !0)), this.forceAutoClearInAlphaMode = ((0, MI.i)(this, TI), (0, MI.i)(this, dI, !1)), this.alphaConstants = ((0, MI.i)(this, aI), (0, MI.i)(this, OI, void 0)), this.animations = ((0, MI.i)(this, YI), []), this.enablePixelPerfectMode = (0, MI.i)(this, RI, !1), this.forceFullscreenViewport = ((0, MI.i)(this, QI), (0, MI.i)(this, UI, !0)), this.inspectableCustomProperties = (0, MI.i)(this, lI), this.scaleMode = (0, MI.i)(this, vI, 1), this.alwaysForcePOT = ((0, MI.i)(this, zI), (0, MI.i)(this, BI, !1)), this._samples = ((0, MI.i)(this, IJ), (0, MI.i)(this, JJ, 1)), this.adaptScaleToCurrentViewport = ((0, MI.i)(this, iJ), (0, MI.i)(this, pJ, !1)), this.doNotSerialize = ((0, MI.i)(this, rJ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new uI.d(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new rI.t(1, 1), this._texelSize = rI.t.Zero(), this.onActivateObservable = new xI.c, this.onSizeChangedObservable = new xI.c, this.onApplyObservable = new xI.c, this.onBeforeRenderObservable = new xI.c, this.onAfterRenderObservable = new xI.c, this.y_ = new xI.c, hI();
            let cI, nI = 1,
              CI = null;
            if (pI && !Array.isArray(pI)) {
              const II = pI;
              pI = II.uniforms ?? null, mI = II.samplers ?? null, nI = II.size ?? 1, gI = II.camera ?? null, wI = II.samplingMode ?? 1, kI = II.engine, eI = II.reusable, PI = Array.isArray(II.defines) ? II.defines.join("\n") : II.defines ?? null, DI = II.textureType ?? 0, LI = II.vertexUrl ?? "postprocess", HI = II.indexParameters, qI = II.blockCompilation ?? !1, ZI = II.textureFormat ?? 5, KI = II.shaderLanguage ?? 0, CI = II.uniformBuffers ?? null, yI = II.extraInitializations, cI = II.effectWrapper
            } else EI && (nI = "number" === typeof EI ? EI : {
              width: EI.width,
              height: EI.height
            });
            if (this._useExistingThinPostProcess = !!cI, this._effectWrapper = cI ?? new XI.h({
                name: JI,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: iI,
                engine: kI || gI?.k_().DH(),
                uniforms: pI,
                samplers: mI,
                uniformBuffers: CI,
                defines: PI,
                vertexUrl: LI,
                indexParameters: HI,
                blockCompilation: !0,
                shaderLanguage: KI,
                extraInitializations: void 0
              }), this.name = JI, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != gI ? (this.biI = gI, this._scene = gI.k_(), gI.attachPostProcess(this), this._engine = this._scene.DH(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : kI && (this._engine = kI, this._engine.postProcesses.push(this)), this._options = nI, this.renderTargetSamplingMode = wI || 1, this._reusable = eI || !1, this._textureType = DI, this._textureFormat = ZI, this._shaderLanguage = KI || 0, this._samplers = mI || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = iI, this._vertexUrl = LI, this._parameters = pI || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = CI || [], this._indexParameters = HI, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const JI = [];
              this._gatherImports(this._engine.isWebGPU && !II.ForceGLSL, JI), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(qI, PI, yI, JI)
            }
          }
          _gatherImports() {
            let II = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? II.push(Promise.all([iI.e(413).then((() => iI(67550)))])) : II.push(Promise.all([iI.e(414).then((() => iI(67553)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          DH() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(II) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = II, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new uI.d(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pI = arguments.length > 3 ? arguments[3] : void 0,
              rI = arguments.length > 4 ? arguments[4] : void 0,
              mI = arguments.length > 5 ? arguments[5] : void 0,
              EI = arguments.length > 6 ? arguments[6] : void 0,
              gI = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(II, JI, iI, pI, rI, mI, EI, gI), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let rI = 0; rI < this._textureCache.length; rI++)
              if (this._textureCache[rI].texture.width === II.width && this._textureCache[rI].texture.height === II.height && this._textureCache[rI].postProcessChannel === iI && this._textureCache[rI].texture._generateDepthBuffer === JI.generateDepthBuffer && this._textureCache[rI].texture.samples === JI.samples) return this._textureCache[rI].texture;
            const pI = this._engine.createRenderTargetTexture(II, JI);
            return this._textureCache.push({
              texture: pI,
              postProcessChannel: iI,
              lastUsedRenderId: -1
            }), pI
          }
          _flushTextureCache() {
            const II = this._renderId;
            for (let JI = this._textureCache.length - 1; JI >= 0; JI--)
              if (II - this._textureCache[JI].lastUsedRenderId > 100) {
                let II = !1;
                for (let iI = 0; iI < this._textures.length; iI++)
                  if (this._textures.data[iI] === this._textureCache[JI].texture) {
                    II = !0;
                    break
                  } II || (this._textureCache[JI].texture.dispose(), this._textureCache.splice(JI, 1))
              }
          }
          resize(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = II, this.height = JI;
            let mI = null;
            if (iI)
              for (let wI = 0; wI < iI._postProcesses.length; wI++)
                if (null !== iI._postProcesses[wI]) {
                  mI = iI._postProcesses[wI];
                  break
                } const EI = {
                width: this.width,
                height: this.height
              },
              gI = {
                generateMipMaps: pI,
                generateDepthBuffer: rI || mI === this,
                generateStencilBuffer: (rI || mI === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(EI, gI, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(EI, gI, 1)), this._texelSize.WiI(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let II;
            if (this._shareOutputWithPostProcess) II = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) II = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let JI;
              II = this.inputTexture;
              for (let iI = 0; iI < this._textureCache.length; iI++)
                if (this._textureCache[iI].texture === II) {
                  JI = this._textureCache[iI];
                  break
                } JI && (JI.lastUsedRenderId = this._renderId)
            }
            return II
          }
          activate(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              iI = arguments.length > 2 ? arguments[2] : void 0;
            const rI = null === II || void 0 !== II.cameraRigMode ? II || this.biI : null,
              mI = rI?.k_() ?? II,
              EI = mI.DH(),
              gI = EI.getCaps().maxTextureSize,
              wI = (JI ? JI.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              MI = (JI ? JI.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let uI = this._options.width || wI,
              xI = this._options.height || MI;
            const kI = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let eI = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const II = EI.currentViewport;
                II && (uI *= II.width, xI *= II.height)
              }(kI || this.alwaysForcePOT) && (this._options.width || (uI = EI.needPOTTextures ? (0, pI.i)(uI, gI, this.scaleMode) : uI), this._options.height || (xI = EI.needPOTTextures ? (0, pI.i)(xI, gI, this.scaleMode) : xI)), this.width === uI && this.height === xI && (eI = this._getTarget()) || this.resize(uI, xI, rI, kI, iI), this._textures.forEach((II => {
                II.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(II, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return eI || (eI = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.WiI(wI / uI, MI / xI), this._engine.bindFramebuffer(eI, 0, wI, MI, this.forceFullscreenViewport)) : (this._scaleRatio.WiI(1, 1), this._engine.bindFramebuffer(eI, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(rI), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : mI.clearColor, mI._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), eI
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
            let II;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.DH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), II = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", II?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let II = this._textureCache.length - 1; II >= 0; II--) this._textureCache[II].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(II) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = II.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(II) {
            let JI;
            if (II = II || this.biI, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (JI = this._parentContainer.postProcesses.indexOf(this), JI > -1 && this._parentContainer.postProcesses.splice(JI, 1), this._parentContainer = null), JI = this._engine.postProcesses.indexOf(this), -1 !== JI && this._engine.postProcesses.splice(JI, 1), this.y_.notifyObservers(), II) {
              if (II.detachPostProcess(this), JI = II._postProcesses.indexOf(this), 0 === JI && II._postProcesses.length > 0) {
                const II = this.biI._getFirstPostProcess();
                II && II.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const II = PI.c.Serialize(this),
              JI = this.getCamera() || this._scene && this._scene.activeCamera;
            return II.customType = "BABYLON." + this.getClassName(), II.cameraId = JI ? JI.id : null, II.reusable = this._reusable, II.textureType = this._textureType, II.fragmentUrl = this._fragmentUrl, II.parameters = this._parameters, II.samplers = this._samplers, II.uniformBuffers = this._uniformBuffers, II.options = this._options, II.defines = this._postProcessDefines, II.textureFormat = this._textureFormat, II.vertexUrl = this._vertexUrl, II.indexParameters = this._indexParameters, II
          }
          clone() {
            const JI = this.serialize();
            JI._engine = this._engine, JI.cameraId = null;
            const iI = II.Parse(JI, this._scene, "");
            return iI ? (iI.onActivateObservable = this.onActivateObservable.clone(), iI.onSizeChangedObservable = this.onSizeChangedObservable.clone(), iI.onApplyObservable = this.onApplyObservable.clone(), iI.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), iI.onAfterRenderObservable = this.onAfterRenderObservable.clone(), iI._prePassEffectConfiguration = this._prePassEffectConfiguration, iI) : null
          }
          static Parse(II, JI, iI) {
            const pI = (0, DI.e)(II.customType);
            if (!pI || !pI._Parse) return null;
            const rI = JI ? JI.getCameraById(II.cameraId) : null;
            return pI._Parse(II, rI, JI, iI)
          }
          static _Parse(JI, iI, pI, rI) {
            return PI.c.Parse((() => new II(JI.name, JI.fragmentUrl, JI.parameters, JI.samplers, JI.options, iI, JI.renderTargetSamplingMode, JI._engine, JI.reusable, JI.defines, JI.textureType, JI.vertexUrl, JI.indexParameters, !1, JI.textureFormat)), JI, pI, rI)
          }
        }, (() => {
          const iI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JI = [(0, eI.L)()], mI = [(0, eI.L)()], EI = [(0, eI.L)()], gI = [(0, eI.L)()], wI = [(0, eI.L)()], kI = [(0, eI.s)()], LI = [(0, eI.L)()], HI = [(0, eI.L)()], qI = [(0, eI.L)()], ZI = [(0, eI.L)()], KI = [(0, eI.L)()], yI = [(0, eI.L)()], cI = [(0, eI.L)()], nI = [(0, eI.L)()], CI = [(0, eI.L)("samples")], FI = [(0, eI.L)()], (0, MI.g)(II, null, mI, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name
            },
            metadata: iI
          }, null, NI), (0, MI.g)(II, null, qI, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaMode" in II,
              get: II => II.alphaMode
            },
            metadata: iI
          }, null, NI), (0, MI.g)(null, null, JI, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: II => "uniqueId" in II,
              get: II => II.uniqueId,
              set: (II, JI) => {
                II.uniqueId = JI
              }
            },
            metadata: iI
          }, AI, VI), (0, MI.g)(null, null, EI, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: II => "width" in II,
              get: II => II.width,
              set: (II, JI) => {
                II.width = JI
              }
            },
            metadata: iI
          }, bI, WI), (0, MI.g)(null, null, gI, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: II => "height" in II,
              get: II => II.height,
              set: (II, JI) => {
                II.height = JI
              }
            },
            metadata: iI
          }, GI, jI), (0, MI.g)(null, null, wI, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: II => "renderTargetSamplingMode" in II,
              get: II => II.renderTargetSamplingMode,
              set: (II, JI) => {
                II.renderTargetSamplingMode = JI
              }
            },
            metadata: iI
          }, oI, fI), (0, MI.g)(null, null, kI, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: II => "clearColor" in II,
              get: II => II.clearColor,
              set: (II, JI) => {
                II.clearColor = JI
              }
            },
            metadata: iI
          }, sI, tI), (0, MI.g)(null, null, LI, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: II => "autoClear" in II,
              get: II => II.autoClear,
              set: (II, JI) => {
                II.autoClear = JI
              }
            },
            metadata: iI
          }, SI, TI), (0, MI.g)(null, null, HI, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "forceAutoClearInAlphaMode" in II,
              get: II => II.forceAutoClearInAlphaMode,
              set: (II, JI) => {
                II.forceAutoClearInAlphaMode = JI
              }
            },
            metadata: iI
          }, dI, aI), (0, MI.g)(null, null, ZI, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaConstants" in II,
              get: II => II.alphaConstants,
              set: (II, JI) => {
                II.alphaConstants = JI
              }
            },
            metadata: iI
          }, OI, YI), (0, MI.g)(null, null, KI, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: II => "enablePixelPerfectMode" in II,
              get: II => II.enablePixelPerfectMode,
              set: (II, JI) => {
                II.enablePixelPerfectMode = JI
              }
            },
            metadata: iI
          }, RI, QI), (0, MI.g)(null, null, yI, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "forceFullscreenViewport" in II,
              get: II => II.forceFullscreenViewport,
              set: (II, JI) => {
                II.forceFullscreenViewport = JI
              }
            },
            metadata: iI
          }, UI, lI), (0, MI.g)(null, null, cI, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: II => "scaleMode" in II,
              get: II => II.scaleMode,
              set: (II, JI) => {
                II.scaleMode = JI
              }
            },
            metadata: iI
          }, vI, zI), (0, MI.g)(null, null, nI, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: II => "alwaysForcePOT" in II,
              get: II => II.alwaysForcePOT,
              set: (II, JI) => {
                II.alwaysForcePOT = JI
              }
            },
            metadata: iI
          }, BI, IJ), (0, MI.g)(null, null, CI, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: II => "_samples" in II,
              get: II => II._samples,
              set: (II, JI) => {
                II._samples = JI
              }
            },
            metadata: iI
          }, JJ, iJ), (0, MI.g)(null, null, FI, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "adaptScaleToCurrentViewport" in II,
              get: II => II.adaptScaleToCurrentViewport,
              set: (II, JI) => {
                II.adaptScaleToCurrentViewport = JI
              }
            },
            metadata: iI
          }, pJ, rJ), iI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: iI
          })
        })(), II
      })(),
      qI = !1;

    function hI() {
      qI || (qI = !0, LI.d.prototype.setTextureFromPostProcess = function(II, JI, iI) {
        let pI = null;
        JI && (JI._forcedOutputTexture ? pI = JI._forcedOutputTexture : JI._textures.data[JI._currentRenderTextureInd] && (pI = JI._textures.data[JI._currentRenderTextureInd])), this._bindTexture(II, pI?.texture ?? null, iI)
      }, LI.d.prototype.setTextureFromPostProcessOutput = function(II, JI, iI) {
        this._bindTexture(II, JI?._outputTexture?.texture ?? null, iI)
      }, kI.b.prototype.setTextureFromPostProcess = function(II, JI) {
        this._engine.setTextureFromPostProcess(this._samplers[II], JI, II)
      }, kI.b.prototype.setTextureFromPostProcessOutput = function(II, JI) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[II], JI, II)
      }, (0, DI.g)("BABYLON.PostProcess", HI))
    }
    var ZI = iI(43461),
      KI = iI(46174),
      yI = iI(43782),
      cI = iI(43766),
      nI = iI(43797),
      CI = iI(43613),
      FI = iI(43515),
      NI = iI(43854);
    class AI {
      get renderList() {
        return this._renderList
      }
      set renderList(II) {
        this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, CI.k)(II, this._renderListHasChanged)), this._renderList = II)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(II) {
        II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(II) {
        this._disableDepthPrePass = II, this._renderingManager.disableDepthPrePass = II
      }
      get name() {
        return this._name
      }
      set name(II) {
        if (this._name !== II) {
          if (this._name = II, this._sceneUBOs)
            for (let II = 0; II < this._sceneUBOs.length; ++II) this._sceneUBOs[II].name = `Scene ubo #${II} for ${this.name}`;
          if (this._scene)
            for (let II = 0; II < this._renderPassIds.length; ++II) {
              const JI = this._renderPassIds[II];
              this._engine._renderPassNames[JI] = `${this._name}#${II}`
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
      setMaterialForRendering(II, JI) {
        let iI;
        iI = Array.isArray(II) ? II : [II];
        for (let pI = 0; pI < iI.length; ++pI)
          for (let II = 0; II < this.options.numPasses; ++II) {
            let rI = iI[pI];
            iI[pI].jiI && (rI = iI[pI].oiI), rI.setMaterialForRenderPass(this._renderPassIds[II], void 0 !== JI ? Array.isArray(JI) ? JI[II] : JI : void 0)
          }
      }
      _freezeActiveMeshes(II) {
        this._freezeActiveMeshesCancel = (0, FI.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, II)
            for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((II, JI) => {
          this._freezeActiveMeshesCancel = null, JI ? (ZI.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), II && ZI.e.Error(II)) : (ZI.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), II && (ZI.e.Error(II), II.stack && ZI.e.Error(II.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._unFreeze();
        this._isFrozen = !1
      }
      constructor(II, JI, iI) {
        this._unObserveRenderList = null, this._renderListHasChanged = (II, JI) => {
          const iI = this._renderList ? this._renderList.length : 0;
          if (0 === JI && iI > 0 || 0 === iI)
            for (const pI of this._scene.meshes) pI._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new xI.c, this.onAfterRenderObservable = new xI.c, this.onBeforeRenderingManagerRenderObservable = new xI.c, this.onAfterRenderingManagerRenderObservable = new xI.c, this.onInitRenderingObservable = new xI.c, this.onFinishRenderingObservable = new xI.c, this.onFastPathRenderObservable = new xI.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new uI.d(256), this._activeBoundingBoxes = new uI.d(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = II, this._scene = JI, this._engine = this._scene.DH(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...iI
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new nI.d(JI), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const II of this._scene.lights) II.getTypeID() === NI.d.LIGHTTYPEID_CLUSTERED_CONTAINER && II.isSupported && II._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let II = 0; II < this.options.numPasses; ++II) this._engine.releaseRenderPassId(this._renderPassIds[II]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let II = 0; II < this.options.numPasses; ++II) this._renderPassIds[II] = this._engine.createRenderPassId(`${this.name}#${II}`)
      }
      _createSceneUBO(II, JI) {
        const iI = this._scene.DH(),
          pI = new cI.e(iI, void 0, JI, II, void 0, !1);
        return pI.addUniform("viewProjection", 16), JI && pI.addUniform("viewProjectionR", 16), pI.addUniform("view", 16), pI.addUniform("projection", 16), pI.addUniform("vEyePosition", 4), pI.addUniform("inverseProjection", 16), pI
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const II = this._engine._currentRenderTarget,
          JI = !(!II || !II.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const II = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${II} for ${this.name}`, JI)), this._sceneUBOIsMultiview.push(JI)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== JI && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, JI), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = JI);
        const iI = this._sceneUBOs[this._currentSceneUBOIndex++];
        return iI.unbindEffect(), iI
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(II) {
        this._refreshRate = II, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(II, JI) {
        this.prepareRenderList(), this.initRender(II, JI);
        const iI = this._checkReadiness();
        return this.finishRender(), iI
      }
      prepareRenderList() {
        const II = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let JI = 0; JI < this._waitingRenderList.length; JI++) {
              const iI = this._waitingRenderList[JI],
                pI = II.getMeshById(iI);
              pI && this.renderList.push(pI)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const II = this._scene.meshes;
          for (let JI = 0; JI < II.length; JI++) {
            const iI = II[JI];
            this.renderListPredicate(iI) && this.renderList.push(iI)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(II, JI) {
        const iI = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), iI && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(iI.getViewMatrix(), iI.getProjectionMatrix(!0)), this._scene._activeCamera = iI, this._engine.setViewport(iI.rigParent ? iI.rigParent.viewport : iI.viewport, II, JI)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const II = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (II.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), II._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== II.activeCamera && II.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), II.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[II], this.onBeforeRenderObservable.notifyObservers(II);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(II);
        else {
          const JI = this._prepareRenderingManager(II),
            iI = this._scene.getOutlineRenderer?.(),
            pI = iI?.enabled;
          iI && (iI.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(II), this._renderingManager.render(this.customRenderFunction, JI, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(II), iI && (iI.enabled = pI)
        }
        JI || this.onAfterRenderObservable.notifyObservers(II), this._engine.currentRenderPassId = iI
      }
      _checkReadiness() {
        const II = this._scene,
          JI = this._engine.currentRenderPassId;
        let iI = !0;
        II.getViewMatrix() || II.updateTransformMatrix();
        const pI = this.options.numPasses;
        for (let rI = 0; rI < pI && iI; rI++) {
          const JI = this.renderList ? this.renderList : II.frameGraph ? II.meshes : II.getActiveMeshes().data,
            mI = this.renderList || II.frameGraph ? JI.length : II.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[rI], this.onBeforeRenderObservable.notifyObservers(rI);
          let EI = null,
            gI = mI;
          this.getCustomRenderList && (EI = this.getCustomRenderList(rI, JI, mI), EI && (gI = EI.length)), EI || (EI = JI), this.options.doNotChangeAspectRatio || II.updateTransformMatrix(!0);
          for (let II = 0; II < gI && iI; ++II) {
            const JI = EI[II];
            if (!JI.isEnabled() || JI.isBlocked || !JI.isVisible || !JI.gC) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(JI, this.refreshRate, !0)) {
                iI = !1;
                continue
              }
            } else if (!JI.isReady(!0)) {
              iI = !1;
              continue
            }
            let pI = JI._edgesRenderer,
              rI = JI.hasThinInstances;
            if (JI.jiI) {
              const II = JI.oiI;
              II.edgesShareWithInstances && II._edgesRenderer?.isEnabled && (pI = II._edgesRenderer, rI = !0)
            } else JI.fiI && JI.edgesShareWithInstances && (rI = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && pI?.isEnabled && (pI.isReady(rI) || (iI = !1))
          }
          if (this.renderParticles && II.particlesEnabled) {
            const JI = this.particleSystemList || II.uC;
            for (const II of JI) II.isReady() || (iI = !1)
          }
          if (this.renderSprites && II.spritesEnabled) {
            const JI = this.spriteManagerList || II.spriteManagers;
            if (JI)
              for (const pI of JI) II.activeCamera && 0 === (pI.layerMask & II.activeCamera.layerMask) || pI.isReady && !pI.isReady() && (iI = !1)
          }
          this.onAfterRenderObservable.notifyObservers(rI), pI > 1 && (II.incrementRenderId(), II.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = JI, iI
      }
      _prepareRenderingManager() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this._scene;
        let pI, rI, mI = null;
        const EI = this.renderList ? this.renderList : iI.frameGraph ? iI.meshes : iI.getActiveMeshes().data,
          gI = this.renderList || iI.frameGraph ? EI.length : iI.getActiveMeshes().length;
        if (this.getCustomRenderList && (mI = this.getCustomRenderList(II, EI, gI)), mI) pI = mI.length, rI = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !JI && !this._engine.isWebGPU) return EI;
          this._defaultRenderListPrepared = !0, mI = EI, pI = gI, rI = !this.renderList || this.forceLayerMaskCheck
        }
        const wI = iI.activeCamera,
          MI = this.cameraForLOD ?? wI,
          uI = iI.getBoundingBoxRenderer?.();
        if (iI._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && uI) {
            uI.reset();
            for (let II = 0; II < this._activeBoundingBoxes.length; II++) {
              const JI = this._activeBoundingBoxes.data[II];
              uI.renderList.push(JI)
            }
          }
          return mI
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), uI && uI.reset(), this.renderMeshes) {
          const II = iI.getRenderId(),
            JI = iI.getFrameId();
          for (let EI = 0; EI < pI; EI++) {
            const pI = mI[EI];
            if (pI && !pI.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(pI, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!pI.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let mI, EI;
              if (MI) {
                const II = pI._internalAbstractMeshDataInfo._currentLOD.get(MI);
                II && II[1] === JI ? mI = II[0] : (mI = iI.customLODSelector ? iI.customLODSelector(pI, MI) : pI.getLOD(MI), II ? (II[0] = mI, II[1] = JI) : pI._internalAbstractMeshDataInfo._currentLOD.set(MI, [mI, JI]))
              } else mI = pI;
              if (!mI) continue;
              if (mI !== pI && 0 !== mI.billboardMode && mI.computeWorldMatrix(), mI._preActivateForIntermediateRendering(II), EI = !(!rI || !wI) && 0 === (pI.layerMask & wI.layerMask), pI.isEnabled() && pI.isVisible && pI.gC && !EI) {
                if (this._activeMeshes.push(pI), mI._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, mI !== pI && mI._activate(II, !0), this.enableBoundingBoxRendering && uI && uI._preActiveMesh(pI), pI._activate(II, !0) && pI.gC.length) {
                  pI.jiI ? pI._internalAbstractMeshDataInfo._actAsRegularMesh && (mI = pI) : mI._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, mI._internalAbstractMeshDataInfo._isActiveIntermediate = !0, iI._prepareSkeleton(mI);
                  for (let II = 0; II < mI.gC.length; II++) {
                    const JI = mI.gC[II];
                    this.enableBoundingBoxRendering && uI && uI._evaluateSubMesh(pI, JI), this._renderingManager.dispatch(JI, mI)
                  }
                }
                pI._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && uI && JI)
          for (let xI = 0; xI < uI.renderList.length; xI++) {
            const II = uI.renderList.data[xI];
            this._activeBoundingBoxes.push(II)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const II = this.particleSystemList || iI.uC;
          for (let JI = 0; JI < II.length; JI++) {
            const iI = II[JI],
              pI = iI.emitter;
            iI.isStarted() && pI && (!pI.position || pI.isEnabled()) && this._renderingManager.dispatchParticles(iI)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return mI
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(II, JI, iI, pI)
      }
      setRenderingAutoClearDepthStencil(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(II, JI, iI, pI), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const II = new AI(this.name, this._scene, this.options);
        return this.renderList && (II.renderList = this.renderList.slice(0)), II
      }
      dispose() {
        const II = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          JI = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let iI = 0; iI < JI; iI++) {
          const JI = II[iI];
          JI && void 0 !== JI.getMaterialForRenderPass(this.renderPassId) && JI.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const iI of this._sceneUBOs) iI.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === AI.REFRESHRATE_RENDER_ONCE && (this.refreshRate = AI.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    AI.REFRESHRATE_RENDER_ONCE = 0, AI.REFRESHRATE_RENDER_ONEVERYFRAME = 1, AI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var VI = iI(43498);
    class bI extends KI.h {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(II) {
        this._objectRenderer.renderListPredicate = II
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(II) {
        this._objectRenderer.renderList = II
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(II) {
        this._objectRenderer.particleSystemList = II
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(II) {
        this._objectRenderer.getCustomRenderList = II
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(II) {
        this._objectRenderer.renderParticles = II
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(II) {
        this._objectRenderer.renderSprites = II
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(II) {
        this._objectRenderer.enableBoundingBoxRendering = II
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(II) {
        this._objectRenderer.enableOutlineRendering = II
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(II) {
        this._objectRenderer.forceLayerMaskCheck = II
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(II) {
        this._objectRenderer.activeCamera = II
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(II) {
        this._objectRenderer.cameraForLOD = II
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(II) {
        this._objectRenderer.disableImageProcessing = II
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(II) {
        this._objectRenderer.customIsReadyFunction = II
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(II) {
        this._objectRenderer.customRenderFunction = II
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(II) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(II)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(II) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(II) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
      }
      set onClear(II) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(II)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(II) {
        this._objectRenderer._waitingRenderList = II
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
      setMaterialForRendering(II, JI) {
        this._objectRenderer.setMaterialForRendering(II, JI)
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
      set boundingBoxSize(II) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(II)) return;
        this._boundingBoxSize = II;
        const JI = this.k_();
        JI && JI.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(II, JI, iI) {
        let pI, mI, EI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          wI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          MI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          uI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : KI.h.TRILINEAR_SAMPLINGMODE,
          kI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          eI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          PI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          DI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          LI = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          XI = arguments.length > 13 ? arguments[13] : void 0,
          HI = arguments.length > 14 ? arguments[14] : void 0,
          qI = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          hI = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          yI = !0,
          cI = !1;
        if ("object" === typeof EI) {
          const II = EI;
          EI = !!II.generateMipMaps, gI = II.doNotChangeAspectRatio ?? !0, wI = II.type ?? 0, MI = !!II.isCube, uI = II.samplingMode ?? KI.h.TRILINEAR_SAMPLINGMODE, kI = II.generateDepthBuffer ?? !0, eI = !!II.generateStencilBuffer, PI = !!II.isMulti, DI = II.format ?? 5, LI = !!II.delayAllocation, XI = II.samples, HI = II.creationFlags, qI = !!II.noColorAttachment, hI = !!II.useSRGBBuffer, pI = II.colorAttachment, yI = II.gammaSpace ?? yI, mI = II.existingObjectRenderer, cI = !!II.enableClusteredLights
        }
        if (super(null, iI, !EI, void 0, uI, void 0, void 0, void 0, void 0, DI), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new xI.c, this.onAfterUnbindObservable = new xI.c, this.onClearObservable = new xI.c, this.onResizeObservable = new xI.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = rI.v.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(iI = this.k_())) return;
        const nI = this.k_().DH();
        this._gammaSpace = yI, this._coordinatesMode = KI.h.PROJECTION_MODE, this.name = II, this.isRenderTarget = !0, this._initialSizeParameter = JI, this._dontDisposeObjectRenderer = !!mI, this._processSizeParameter(JI), this._objectRenderer = mI ?? new AI(II, iI, {
          numPasses: MI ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: gI,
          enableClusteredLights: cI
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const II = this._scene;
          if (!this._disableEngineStages)
            for (const JI of II._beforeRenderTargetClearStage) JI.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(nI) : this.skipInitialClear || nI.clear(this.clearColor ?? II.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || II.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const JI of II._beforeRenderTargetDrawStage) JI.action(this, this._currentFaceIndex, this._currentLayer);
          nI._debugPushGroup && nI._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (nI._debugPopGroup && nI._debugPopGroup(), !this._disableEngineStages)
            for (const JI of this._scene._afterRenderTargetDrawStage) JI.action(this, this._currentFaceIndex, this._currentLayer);
          const II = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const JI of this._scene._afterRenderTargetPostProcessStage) JI.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = II), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), nI) : ZI.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(nI) : this.skipInitialClear || nI.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = nI.onResizeObservable.add((() => {})), this._generateMipMaps = !!EI, this._doNotChangeAspectRatio = gI, PI || (this._renderTargetOptions = {
          generateMipMaps: EI,
          type: wI,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: kI,
          generateStencilBuffer: eI,
          samples: XI,
          creationFlags: HI,
          noColorAttachment: qI,
          useSRGBBuffer: hI,
          colorAttachment: pI,
          label: this.name
        }, this.samplingMode === KI.h.NEAREST_SAMPLINGMODE && (this.wrapU = KI.h.CLAMP_ADDRESSMODE, this.wrapV = KI.h.CLAMP_ADDRESSMODE), LI || (MI ? (this._renderTarget = iI.DH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = KI.h.INVCUBIC_MODE, this._textureMatrix = rI.e.Identity()) : this._renderTarget = iI.DH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== XI && (this.samples = XI)))
      }
      createDepthStencilTexture() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          mI = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(II, JI, iI, pI, rI, mI)
      }
      _processSizeParameter(II) {
        if (II.ratio) {
          this._sizeRatio = II.ratio;
          const JI = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(JI.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(JI.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = II
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(II) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(II))
      }
      addPostProcess(II) {
        if (!this._postProcessManager) {
          const II = this.k_();
          if (!II) return;
          this._postProcessManager = new yI.b(II), this._postProcesses = new Array
        }
        this._postProcesses.push(II), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (II)
            for (const II of this._postProcesses) II.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(II) {
        if (!this._postProcesses) return;
        const JI = this._postProcesses.indexOf(II); - 1 !== JI && (this._postProcesses.splice(JI, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(II) {
        this._objectRenderer.refreshRate = II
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
        const II = this._size.layers;
        if (II) return II;
        const JI = this._size.depth;
        return JI || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(II) {
        const JI = Math.max(1, this.getRenderSize() * II);
        this.resize(JI)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(II) {
        const JI = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const iI = this.k_();
        iI && (this._processSizeParameter(II), this._renderTarget = JI ? iI.DH().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : iI.DH().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(II, JI)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => iI(56746))).then((II => this._dumpTools = II))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const II = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), II
      }
      _render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this.k_();
        if (!iI) return;
        void 0 !== this.useCameraPostProcesses && (II = this.useCameraPostProcesses);
        const pI = iI.DH();
        if (pI._debugPushGroup && pI._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let rI = 0; rI < 6; rI++) this._renderToTarget(rI, II, JI), iI.incrementRenderId(), iI.resetCachedMaterial();
          else this._renderToTarget(0, II, JI);
        else
          for (let rI = 0; rI < this.getRenderLayers(); rI++) this._renderToTarget(0, II, JI, rI), iI.incrementRenderId(), iI.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), pI._debugPopGroup && pI._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(II, JI) {
        const iI = II * JI,
          rI = (0, pI.r)(iI + 16384 / (128 + iI));
        return Math.min((0, pI.e)(II), rI)
      }
      _bindFrameBuffer() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = this.k_();
        if (!iI) return;
        const pI = iI.DH();
        this._renderTarget && pI.bindFramebuffer(this._renderTarget, this.isCube ? II : void 0, void 0, void 0, this.ignoreCameraViewport, 0, JI)
      }
      _unbindFrameBuffer(II, JI) {
        this._renderTarget && II.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(JI)
        }))
      }
      _prepareFrame(II, JI, iI, pI) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(JI, iI) : pI && II.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(JI, iI)
      }
      _renderToTarget(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const rI = this.k_();
        if (!rI) return;
        const mI = rI.DH();
        this._currentFaceIndex = II, this._currentLayer = pI, this._currentUseCameraPostProcess = JI, this._currentDumpForDebug = iI, this._prepareFrame(rI, II, pI, JI), this._objectRenderer.render(II + pI, !0), this._unbindFrameBuffer(mI, II), this._texture && this.isCube && 5 === II && mI.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(II, JI, iI, pI)
      }
      setRenderingAutoClearDepthStencil(II, JI) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(II, JI)
      }
      clone() {
        const II = this.getSize(),
          JI = new bI(this.name, II, this.k_(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return JI.hasAlpha = this.hasAlpha, JI.level = this.level, JI.coordinatesMode = this.coordinatesMode, this.renderList && (JI.renderList = this.renderList.slice(0)), JI
      }
      serialize() {
        if (!this.name) return null;
        const II = super.serialize();
        if (II.renderTargetSize = this.getRenderSize(), II.renderList = [], this.renderList)
          for (let JI = 0; JI < this.renderList.length; JI++) II.renderList.push(this.renderList[JI].id);
        return II
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.k_().DH().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const II = this.k_();
        if (!II) return;
        let JI = II.customRenderTargets.indexOf(this);
        JI >= 0 && II.customRenderTargets.splice(JI, 1);
        for (const iI of II.cameras) JI = iI.customRenderTargets.indexOf(this), JI >= 0 && iI.customRenderTargets.splice(JI, 1);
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
    bI.REFRESHRATE_RENDER_ONCE = AI.REFRESHRATE_RENDER_ONCE, bI.REFRESHRATE_RENDER_ONEVERYFRAME = AI.REFRESHRATE_RENDER_ONEVERYFRAME, bI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = AI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(bI.prototype, "noPrePassRenderer") || Object.defineProperty(bI.prototype, "noPrePassRenderer", (0, VI.f)("RenderTargetTexture", "noPrePassRenderer"));
    var WI = iI(43446);
    class GI extends XI.h {
      _gatherImports(II, JI) {
        II ? (this._webGPUReady = !0, JI.push(Promise.all([iI.e(421).then((() => iI(67602)))]))) : JI.push(Promise.all([iI.e(422).then((() => iI(67611)))])), super._gatherImports(II, JI)
      }
      constructor(II) {
        let JI = arguments.length > 2 ? arguments[2] : void 0;
        const iI = {
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || WI.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: GI.FragmentUrl,
          ...JI
        };
        iI.engine || (iI.engine = WI.c.LastCreatedEngine), super(iI)
      }
    }
    GI.FragmentUrl = "pass";
    class jI extends XI.h {
      _gatherImports(II, JI) {
        II ? (this._webGPUReady = !0, JI.push(Promise.all([iI.e(423).then((() => iI(67616)))]))) : JI.push(Promise.all([iI.e(424).then((() => iI(67620)))])), super._gatherImports(II, JI)
      }
      constructor(II) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || WI.c.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: jI.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(II) {
        if (!(II < 0 || II > 5)) switch (this._face = II, this._face) {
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
    jI.FragmentUrl = "passCube";
    (() => {
      var II;
      let JI, iI = HI,
        pI = [];
      II = class extends iI {
        get face() {
          return this._effectWrapper.face
        }
        set face(II) {
          this._effectWrapper.face = II
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(II, JI) {
          let iI = arguments.length > 4 ? arguments[4] : void 0;
          const rI = {
            size: "number" === typeof JI ? JI : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: iI,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...JI
          };
          super(II, GI.FragmentUrl, {
            effectWrapper: "number" !== typeof JI && JI.effectWrapper ? void 0 : new jI(II, iI, rI),
            ...rI
          }), (0, MI.i)(this, pI)
        }
        static _Parse(JI, iI, pI, rI) {
          return PI.c.Parse((() => new II(JI.name, JI.options, iI, JI.renderTargetSamplingMode, JI._engine, JI.reusable)), JI, pI, rI)
        }
      }, (() => {
        const rI = "function" === typeof Symbol && Symbol.metadata ? Object.create(iI[Symbol.metadata] ?? null) : void 0;
        JI = [(0, eI.L)()], (0, MI.g)(II, null, JI, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: II => "face" in II,
            get: II => II.face
          },
          metadata: rI
        }, null, pI), rI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rI
        })
      })()
    })();
    var oI = iI(43710);
    oI.h, oI.c;
    iI(56746);
    var fI = iI(43701);
    const sI = "image/png",
      tI = [134, 22, 135, 150, 246, 214, 150, 54];

    function SI(II) {
      const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      let iI = 0;
      for (let EI = 0; EI < tI.length; EI++)
        if (JI.getUint8(iI++) !== tI[EI]) return ZI.e.Error("Not a babylon environment map"), null;
      let pI, rI = "";
      for (; pI = JI.getUint8(iI++);) rI += String.fromCharCode(pI);
      let mI = JSON.parse(rI);
      return mI = TI(mI), mI.binaryDataPosition = iI, mI.specular && (mI.specular.lodGenerationScale = mI.specular.lodGenerationScale || .8), mI
    }

    function TI(II) {
      if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
      return 2 === II.version ? II : II = {
        ...II,
        version: 2,
        imageType: sI
      }
    }

    function dI(II, JI) {
      const iI = (JI = TI(JI)).specular;
      let pI = Math.log2(JI.width);
      if (pI = Math.round(pI) + 1, iI.mipmaps.length !== 6 * pI) throw new Error(`Unsupported specular mipmaps number "${iI.mipmaps.length}"`);
      const rI = new Array(pI);
      for (let mI = 0; mI < pI; mI++) {
        rI[mI] = new Array(6);
        for (let pI = 0; pI < 6; pI++) {
          const EI = iI.mipmaps[6 * mI + pI];
          rI[mI][pI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + EI.position, EI.length)
        }
      }
      return rI
    }

    function aI(II, JI) {
      JI = TI(JI);
      const iI = new Array(6),
        pI = JI.irradiance?.irradianceTexture;
      if (pI) {
        if (6 !== pI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pI.faces.length}"`);
        for (let rI = 0; rI < 6; rI++) {
          const mI = pI.faces[rI];
          iI[rI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + mI.position, mI.length)
        }
      }
      return iI
    }

    function OI(II, JI, iI) {
      const pI = (iI = TI(iI)).specular;
      if (!pI) return Promise.resolve([]);
      II._lodGenerationScale = pI.lodGenerationScale;
      const mI = [],
        EI = dI(JI, iI);
      mI.push(RI(II, EI, iI.imageType));
      const gI = iI.irradiance?.irradianceTexture;
      if (gI) {
        const pI = aI(JI, iI);
        let EI = null;
        iI.irradiance?.irradianceTexture?.dominantDirection && (EI = rI.v.FromArray(iI.irradiance.irradianceTexture.dominantDirection)), mI.push(QI(II, pI, gI.size, iI.imageType, EI))
      }
      return Promise.all(mI)
    }
    async function YI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
      return await new Promise(((xI, kI) => {
        if (iI) {
          const iI = JI.createTexture(null, !0, !0, null, 1, null, (II => {
            kI(II)
          }), II);
          pI?.onEffectCreatedObservable.addOnce((gI => {
            gI.executeWhenCompiled((() => {
              pI.externalTextureSamplerBinding = !0, pI.onApply = pI => {
                pI._bindTexture("textureSampler", iI), pI.setFloat2("scale", 1, JI._features.needsInvertingBitmap && II instanceof ImageBitmap ? -1 : 1)
              }, JI.scenes.length && (JI.scenes[0].postProcessManager.directRender([pI], MI, !0, mI, EI), JI.restoreDefaultFramebuffer(), iI.dispose(), URL.revokeObjectURL(rI), xI())
            }))
          }))
        } else {
          if (JI._uploadImageToTexture(uI, II, mI, EI), gI) {
            const iI = wI[EI];
            iI && JI._uploadImageToTexture(iI._texture, II, mI, 0)
          }
          xI()
        }
      }))
    }
    async function RI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sI;
      const pI = II.DH();
      II.format = 5, II.type = 0, II.generateMipMaps = !0, II._cachedAnisotropicFilteringLevel = null, pI.updateTextureSamplingMode(3, II), await UI(II, JI, !0, iI), II.isReady = !0
    }
    async function QI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI,
        rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const mI = II.DH(),
        EI = new gI.d(mI, 5),
        MI = new wI.c(mI, EI);
      II._irradianceTexture = MI, MI._dominantDirection = rI, EI.isCube = !0, EI.format = 5, EI.type = 0, EI.generateMipMaps = !0, EI._cachedAnisotropicFilteringLevel = null, EI.generateMipMaps = !0, EI.width = iI, EI.height = iI, mI.updateTextureSamplingMode(3, EI), await UI(EI, [JI], !1, pI), mI.generateMipMapsForCubemap(EI), EI.isReady = !0
    }
    async function UI(II, JI, rI) {
      let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI;
      if (!(0, pI.l)(II.width)) throw new Error("Texture size must be a power of two");
      const MI = (0, mI.j)(II.width) + 1,
        uI = II.DH();
      let xI = !1,
        kI = !1,
        eI = null,
        PI = null,
        DI = null;
      const LI = uI.getCaps();
      LI.textureLOD ? uI._features.supportRenderAndCopyToLodForFloatTextures ? LI.textureHalfFloatRender && LI.textureHalfFloatLinearFiltering ? (xI = !0, II.type = 2) : LI.textureFloatRender && LI.textureFloatLinearFiltering && (xI = !0, II.type = 1) : xI = !1 : (xI = !1, kI = rI);
      let XI = 0;
      if (xI) uI.isWebGPU ? (XI = 1, await iI.e(402).then((() => iI(67536)))) : await iI.e(392).then((() => iI(67541))), eI = new HI("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, uI, !1, void 0, II.type, void 0, null, !1, void 0, XI), II._isRGBD = !1, II.invertY = !1, PI = uI.createRenderTargetCubeTexture(II.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: II.type,
        format: 5
      });
      else if (II._isRGBD = !0, II.invertY = !0, kI) {
        const JI = 3;
        DI = {};
        const iI = II._lodGenerationScale,
          pI = II._lodGenerationOffset;
        for (let rI = 0; rI < JI; rI++) {
          const mI = (MI - 1) * iI + pI,
            EI = pI + (mI - pI) * (1 - rI / (JI - 1)),
            xI = Math.round(Math.min(Math.max(EI, 0), mI)),
            kI = new gI.d(uI, 2);
          kI.isCube = !0, kI.invertY = !0, kI.generateMipMaps = !1, uI.updateTextureSamplingMode(2, kI);
          const eI = new wI.c(null);
          switch (eI._isCube = !0, eI._texture = kI, DI[xI] = eI, rI) {
            case 0:
              II._lodTextureLow = eI;
              break;
            case 1:
              II._lodTextureMid = eI;
              break;
            case 2:
              II._lodTextureHigh = eI
          }
        }
      }
      const qI = [];
      for (let iI = 0; iI < JI.length; iI++)
        for (let pI = 0; pI < 6; pI++) {
          const rI = JI[iI][pI],
            mI = (0, fI.h)(rI),
            gI = new Blob([mI], {
              type: EI
            }),
            wI = URL.createObjectURL(gI);
          let MI;
          if (uI._features.forceBitmapOverHTMLImageElement) MI = uI.createImageBitmap(gI, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async JI => await YI(JI, uI, xI, eI, wI, pI, iI, kI, DI, PI, II)));
          else {
            const JI = new Image;
            JI.src = wI, MI = new Promise(((rI, mI) => {
              JI.onload = () => {
                YI(JI, uI, xI, eI, wI, pI, iI, kI, DI, PI, II).then((() => rI())).catch((II => {
                  mI(II)
                }))
              }, JI.onerror = II => {
                mI(II)
              }
            }))
          }
          qI.push(MI)
        }
      if (await Promise.all(qI), JI.length < MI) {
        let iI;
        const pI = Math.pow(2, MI - 1 - JI.length),
          rI = pI * pI * 4;
        switch (II.type) {
          case 0:
            iI = new Uint8Array(rI);
            break;
          case 2:
            iI = new Uint16Array(rI);
            break;
          case 1:
            iI = new Float32Array(rI)
        }
        for (let mI = JI.length; mI < MI; mI++)
          for (let JI = 0; JI < 6; JI++) uI._uploadArrayBufferViewToTexture(PI?.texture || II, iI, JI, mI)
      }
      if (PI) {
        const JI = II._irradianceTexture;
        II._irradianceTexture = null, uI._releaseTexture(II), PI._swapAndDie(II), II._irradianceTexture = JI
      }
      eI && eI.dispose(), kI && (II._lodTextureHigh && II._lodTextureHigh._texture && (II._lodTextureHigh._texture.isReady = !0), II._lodTextureMid && II._lodTextureMid._texture && (II._lodTextureMid._texture.isReady = !0), II._lodTextureLow && II._lodTextureLow._texture && (II._lodTextureLow._texture.isReady = !0))
    }

    function lI(II, JI) {
      const iI = (JI = TI(JI)).irradiance;
      if (!iI) return;
      const pI = new EI.d;
      rI.v.FromArrayToRef(iI.x, 0, pI.x), rI.v.FromArrayToRef(iI.y, 0, pI.y), rI.v.FromArrayToRef(iI.z, 0, pI.z), rI.v.FromArrayToRef(iI.xx, 0, pI.xx), rI.v.FromArrayToRef(iI.yy, 0, pI.yy), rI.v.FromArrayToRef(iI.zz, 0, pI.zz), rI.v.FromArrayToRef(iI.yz, 0, pI.yz), rI.v.FromArrayToRef(iI.zx, 0, pI.zx), rI.v.FromArrayToRef(iI.xy, 0, pI.xy), II._sphericalPolynomial = pI
    }
    var vI = iI(56709);
    let zI = !1;
    class BI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(II, JI, iI, pI, rI) {
        if (Array.isArray(II)) return;
        const mI = SI(II);
        if (mI) {
          JI.width = mI.width, JI.height = mI.width;
          try {
            zI || (zI = !0, wI.c.prototype._sphericalPolynomialTargetSize = 0, wI.c.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(wI.c.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = vI.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((II => {
                    this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(II) {
                this._texture && (this._texture._sphericalPolynomial = II)
              },
              enumerable: !0,
              configurable: !0
            })), lI(JI, mI), OI(JI, II, mI).then((() => {
              JI.isReady = !0, JI.onLoadedObservable.notifyObservers(JI), JI.onLoadedObservable.clear(), pI && pI()
            }), (II => {
              rI?.("Can not upload environment levels", II)
            }))
          } catch (EI) {
            rI?.("Can not upload environment file", EI)
          }
        } else rI && rI("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56740: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      h: () => uI
    });
    var pI = iI(43780),
      rI = iI(43884),
      mI = iI(43440),
      EI = iI(43454),
      gI = iI(43962);
    const wI = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class MI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI;
        this._fullscreenViewport = new rI.e(0, 0, 1, 1);
        const iI = JI.positions ?? wI.positions,
          mI = JI.indices ?? wI.indices;
        this.engine = II, this._vertexBuffers = {
          [pI.l.PositionKind]: new pI.l(II, iI, pI.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = II.createIndexBuffer(mI), this._indexBufferLength = mI.length, this._onContextRestoredObserver = II.siI.add((() => {
          this._indexBuffer = II.createIndexBuffer(mI);
          for (const II in this._vertexBuffers) {
            this._vertexBuffers[II]._rebuild()
          }
        }))
      }
      setViewport() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(II)
      }
      bindBuffers(II) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, II)
      }
      applyEffectWrapper(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = JI, this.engine.stencilState.stencilTest = iI, this.engine.enableEffect(II.drawWrapper), this.bindBuffers(II.effect), II.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(II) {
        return void 0 !== II.renderTarget
      }
      render(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!II.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const iI = null === JI ? null : this._isRenderTargetTexture(JI) ? JI.renderTarget : JI;
        iI && this.engine.bindFramebuffer(iI), this.applyEffectWrapper(II), this.draw(), iI && this.engine.unBindFramebuffer(iI), this.restoreStates()
      }
      dispose() {
        const II = this._vertexBuffers[pI.l.PositionKind];
        II && (II.dispose(), delete this._vertexBuffers[pI.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.siI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class uI {
      static RegisterShaderCodeProcessing(II, JI) {
        JI ? uI._CustomShaderCodeProcessing[II ?? ""] = JI : delete uI._CustomShaderCodeProcessing[II ?? ""]
      }
      static _GetShaderCodeProcessing(II) {
        return uI._CustomShaderCodeProcessing[II] ?? uI._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(II) {
        this.options.name = II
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
      set effect(II) {
        this._drawWrapper.effect = II
      }
      constructor(II) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new mI.c(void 0, !0), this.onApplyObservable = new mI.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...II,
          name: II.name || "effectWrapper",
          engine: II.engine,
          uniforms: II.uniforms || II.uniformNames || [],
          uniformNames: void 0,
          samplers: II.samplers || II.samplerNames || [],
          samplerNames: void 0,
          attributeNames: II.attributeNames || ["position"],
          uniformBuffers: II.uniformBuffers || [],
          defines: II.defines || "",
          useShaderStore: II.useShaderStore || !1,
          vertexUrl: II.vertexUrl || II.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: II.fragmentShader || "pass",
          indexParameters: II.indexParameters,
          blockCompilation: II.blockCompilation || !1,
          shaderLanguage: II.shaderLanguage || 0,
          onCompiled: II.onCompiled || void 0,
          extraInitializations: II.extraInitializations || void 0,
          extraInitializationsAsync: II.extraInitializationsAsync || void 0,
          useAsPostProcess: II.useAsPostProcess ?? !1,
          allowEmptySourceTexture: II.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), II.vertexUrl || II.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.siI.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new gI.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const JI = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, JI, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pI = arguments.length > 2 ? arguments[2] : void 0,
          rI = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, rI && this._importPromises.push(...rI);
        const mI = this.options.engine.isWebGPU && !uI.ForceGLSL;
        this._gatherImports(mI, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(mI && this._webGPUReady ? iI.e(413).then((() => iI(67550))) : iI.e(414).then((() => iI(67553)))), void 0 !== pI && pI(mI, this._importPromises), mI && this._webGPUReady && (this.options.shaderLanguage = 1), II || this.updateEffect(JI)
      }
      updateEffect() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pI = arguments.length > 3 ? arguments[3] : void 0,
          rI = arguments.length > 4 ? arguments[4] : void 0,
          mI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 ? arguments[6] : void 0,
          wI = arguments.length > 7 ? arguments[7] : void 0;
        const MI = uI._GetShaderCodeProcessing(this.name);
        if (MI?.defineCustomBindings) {
          const pI = JI?.slice() ?? [];
          pI.push(...this.options.uniforms);
          const rI = iI?.slice() ?? [];
          rI.push(...this.options.samplers), II = MI.defineCustomBindings(this.name, II, pI, rI), JI = pI, iI = rI
        }
        this.options.defines = II || "";
        const xI = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let kI;
        kI = this.options.extraInitializationsAsync ? async () => {
          await (xI?.()), await this.options.extraInitializationsAsync()
        }: xI, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: gI ?? this._shaderPath.vertex,
          fragment: wI ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: JI || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: iI || this.options.samplers,
          defines: null !== II ? II : "",
          fallbacks: null,
          onCompiled: rI ?? this.options.onCompiled,
          onError: mI ?? null,
          indexParameters: pI || this.options.indexParameters,
          processCodeAfterIncludes: MI?.processCodeAfterIncludes ? (II, JI) => MI.processCodeAfterIncludes(this.name, II, JI) : null,
          processFinalCode: MI?.processFinalCode ? (II, JI) => MI.processFinalCode(this.name, II, JI) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: kI
        }, this.options.engine) : this._drawWrapper.effect = new EI.b(this._shaderPath, this.options.attributeNames, JI || this.options.uniforms, iI || this.options.samplerNames, this.options.engine, II, void 0, rI || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, kI), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !II && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), uI._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.DH().siI.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    uI.ForceGLSL = !1, uI._CustomShaderCodeProcessing = {}
  },
  56709: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(43596),
      rI = iI(43620),
      mI = iI(43587),
      EI = iI(43605),
      gI = iI(43672);
    class wI {
      constructor(II, JI, iI, pI) {
        this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
      }
    }
    class MI {
      static _NearestPow2Floor(II) {
        return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(II) {
        if (!II.isCube) return null;
        II.k_()?.DH().flushFramebuffer();
        const JI = II.getSize().width,
          iI = II._sphericalPolynomialTargetSize,
          pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
          rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
          mI = pI > 0 && pI < JI && rI,
          EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
          gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
          wI = II.readPixels(0, EI, void 0, !1),
          MI = II.readPixels(1, EI, void 0, !1);
        let uI, xI;
        II.isRenderTarget ? (uI = II.readPixels(3, EI, void 0, !1), xI = II.readPixels(2, EI, void 0, !1)) : (uI = II.readPixels(2, EI, void 0, !1), xI = II.readPixels(3, EI, void 0, !1));
        const kI = II.readPixels(4, EI, void 0, !1),
          eI = II.readPixels(5, EI, void 0, !1),
          PI = II.gammaSpace,
          DI = pI > 0 && pI < JI && !mI;
        return new Promise((II => {
          Promise.all([MI, wI, uI, xI, kI, eI]).then((iI => {
            let [rI, mI, EI, wI, MI, uI] = iI, xI = gI;
            if (DI) {
              const II = 4;
              rI = this._DownsampleFace(rI, JI, pI, II), mI = this._DownsampleFace(mI, JI, pI, II), EI = this._DownsampleFace(EI, JI, pI, II), wI = this._DownsampleFace(wI, JI, pI, II), MI = this._DownsampleFace(MI, JI, pI, II), uI = this._DownsampleFace(uI, JI, pI, II), xI = pI
            }
            const kI = {
              size: xI,
              right: mI,
              left: rI,
              up: EI,
              down: wI,
              front: MI,
              back: uI,
              format: 5,
              type: rI instanceof Float32Array ? 1 : 0,
              gammaSpace: PI
            };
            II(this.ConvertCubeMapToSphericalPolynomial(kI))
          }))
        }))
      }
      static _AreaElement(II, JI) {
        return Math.atan2(II * JI, Math.sqrt(II * II + JI * JI + 1))
      }
      static _DownsampleFace(II, JI, iI, pI) {
        const rI = II instanceof Float32Array ? II : Float32Array.from(II),
          mI = iI * iI * pI,
          EI = new Float32Array(mI),
          gI = JI / iI,
          wI = 1 / (gI * gI);
        for (let uI = 0; uI < iI; uI++) {
          const II = Math.floor(uI * gI),
            mI = Math.floor((uI + 1) * gI);
          for (let MI = 0; MI < iI; MI++) {
            const xI = Math.floor(MI * gI),
              kI = Math.floor((MI + 1) * gI),
              eI = (uI * iI + MI) * pI;
            for (let iI = 0; iI < pI; iI++) {
              let gI = 0;
              for (let EI = II; EI < mI; EI++)
                for (let II = xI; II < kI; II++) gI += rI[(EI * JI + II) * pI + iI];
              EI[eI + iI] = gI * wI
            }
          }
        }
        if (II instanceof Float32Array) return EI;
        const MI = new(0, II.constructor)(mI);
        for (let uI = 0; uI < mI; uI++) MI[uI] = EI[uI] + .5 | 0;
        return MI
      }
      static ConvertCubeMapToSphericalPolynomial(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const iI = JI > 0 ? this._NearestPow2Floor(JI) : 0;
        if (iI > 0 && II.size > iI) {
          const JI = 5 === II.format ? 4 : 3,
            pI = ["right", "left", "up", "down", "front", "back"],
            rI = {};
          for (const mI of pI) rI[mI] = this._DownsampleFace(II[mI], II.size, iI, JI);
          II = {
            ...II,
            ...rI,
            size: iI
          }
        }
        const pI = new mI.c;
        let wI = 0;
        const MI = 2 / II.size,
          uI = MI,
          xI = .5 * MI,
          kI = xI - 1;
        for (let mI = 0; mI < 6; mI++) {
          const JI = this._FileFaces[mI],
            iI = II[JI.name];
          let eI = kI;
          const PI = 5 === II.format ? 4 : 3;
          for (let mI = 0; mI < II.size; mI++) {
            let DI = kI;
            for (let uI = 0; uI < II.size; uI++) {
              const kI = JI.worldAxisForFileX.scale(DI).add(JI.worldAxisForFileY.scale(eI)).add(JI.worldAxisForNormal);
              kI.normalize();
              const LI = this._AreaElement(DI - xI, eI - xI) - this._AreaElement(DI - xI, eI + xI) - this._AreaElement(DI + xI, eI - xI) + this._AreaElement(DI + xI, eI + xI);
              let XI = iI[mI * II.size * PI + uI * PI + 0],
                HI = iI[mI * II.size * PI + uI * PI + 1],
                qI = iI[mI * II.size * PI + uI * PI + 2];
              isNaN(XI) && (XI = 0), isNaN(HI) && (HI = 0), isNaN(qI) && (qI = 0), 0 === II.type && (XI /= 255, HI /= 255, qI /= 255), II.gammaSpace && (XI = Math.pow((0, rI.e)(XI), EI.f), HI = Math.pow((0, rI.e)(HI), EI.f), qI = Math.pow((0, rI.e)(qI), EI.f));
              const hI = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const II = Math.max(XI, HI, qI);
                if (II > hI) {
                  const JI = hI / II;
                  XI *= JI, HI *= JI, qI *= JI
                }
              } else XI = (0, rI.e)(XI, 0, hI), HI = (0, rI.e)(HI, 0, hI), qI = (0, rI.e)(qI, 0, hI);
              const ZI = new gI.b(XI, HI, qI);
              pI.addLight(kI, ZI, LI), wI += LI, DI += MI
            }
            eI += uI
          }
        }
        const eI = 6 * (4 * Math.PI) / 6 / wI;
        return pI.scaleInPlace(eI), pI.convertIncidentRadianceToIrradiance(), pI.convertIrradianceToLambertianRadiance(), mI.d.FromHarmonics(pI)
      }
    }
    MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, -1)), new wI("front", new pI.v(0, 0, 1), new pI.v(1, 0, 0), new pI.v(0, -1, 0)), new wI("back", new pI.v(0, 0, -1), new pI.v(-1, 0, 0), new pI.v(0, -1, 0))], MI.MAX_HDRI_VALUE = 4096, MI.PRESERVE_CLAMPED_COLORS = !1
  },
  56746: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Dispose: () => HI,
      DumpData: () => XI,
      DumpDataAsync: () => LI,
      DumpFramebuffer: () => DI,
      DumpTools: () => qI,
      EncodeImageAsync: () => PI,
      RegisterDumpTools: () => ZI
    });
    var pI = iI(43640),
      rI = iI(56740),
      mI = iI(43740),
      EI = iI(43620),
      gI = iI(43446),
      wI = iI(43461),
      MI = iI(43693),
      uI = iI(43642);
    let xI = null;
    async function kI() {
      return xI || (xI = async function() {
        const II = gI.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        II instanceof OffscreenCanvas && wI.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: JI
        } = await Promise.resolve().then((() => iI(43450)));
        if (!JI.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const pI = new JI(II, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        gI.c.Instances.pop(), gI.c.OnEnginesDisposedObservable.add((II => {
          pI && II !== pI && !pI.pB && 0 === gI.c.Instances.length && HI()
        })), pI.getCaps().parallelShaderCompile = void 0;
        const mI = new rI.e(pI),
          {
            passPixelShader: EI
          } = await iI.e(422).then((() => iI(67611))),
          MI = new rI.h({
            engine: pI,
            name: EI.name,
            fragmentShader: EI.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: II,
          dumpEngine: {
            engine: pI,
            renderer: mI,
            wrapper: MI
          }
        }
      }()), await xI
    }
    let eI = (() => {
      var II;
      let JI, iI = [];
      return II = class {
        static async EncodeImageAsync(II, JI, iI, pI, rI, EI) {
          const gI = await kI(),
            wI = gI.dumpEngine;
          wI.engine.setSize(JI, iI, !0);
          const MI = wI.engine.createRawTexture(II, JI, iI, 5, !1, !rI, 1);
          return wI.renderer.setViewport(), wI.renderer.applyEffectWrapper(wI.wrapper), wI.wrapper.effect._bindTexture("textureSampler", MI), wI.renderer.draw(), MI.dispose(), await new Promise(((II, JI) => {
            mI.c.ToBlob(gI.canvas, (iI => {
              iI ? II(iI) : JI(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), pI, EI)
          }))
        }
      }, (() => {
        const rI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JI = [uI.h], (0, pI.g)(II, null, JI, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: II => "EncodeImageAsync" in II,
            get: II => II.EncodeImageAsync
          },
          metadata: rI
        }, null, iI), rI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: rI
        }), (0, pI.i)(II, iI)
      })(), II
    })();
    const PI = eI.EncodeImageAsync;
    async function DI(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        mI = arguments.length > 5 ? arguments[5] : void 0,
        EI = arguments.length > 6 ? arguments[6] : void 0;
      const gI = await iI.readPixels(0, 0, II, JI);
      XI(II, JI, new Uint8Array(gI.buffer), pI, rI, mI, !0, void 0, EI)
    }
    async function LI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        rI = arguments.length > 4 ? arguments[4] : void 0,
        gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        xI = arguments.length > 7 ? arguments[7] : void 0;
      if (iI instanceof Float32Array) {
        const II = new Uint8Array(iI.length);
        let JI = iI.length;
        for (; JI--;) {
          const pI = iI[JI];
          II[JI] = Math.round(255 * (0, EI.e)(pI))
        }
        iI = II
      }
      const kI = await eI.EncodeImageAsync(iI, II, JI, pI, gI, xI);
      void 0 !== rI && mI.c.DownloadBlob(kI, rI), kI.type !== pI && wI.e.Warn(`DumpData: The requested mimeType '${pI}' is not supported. The result has mimeType '${kI.type}' instead.`);
      const PI = await kI.arrayBuffer();
      return uI ? PI : `data:${pI};base64,${(0,MI.h)(PI)}`
    }

    function XI(II, JI, iI, pI) {
      let rI = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== rI || pI || (rI = ""), LI(II, JI, iI, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", rI, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((II => {
        pI && pI(II)
      }))
    }

    function HI() {
      xI && (xI?.then((II => {
        II.canvas instanceof HTMLCanvasElement && II.canvas.remove(), II.dumpEngine && (II.dumpEngine.engine.dispose(), II.dumpEngine.renderer.dispose(), II.dumpEngine.wrapper.dispose())
      })), xI = null)
    }
    const qI = {
      DumpData: XI,
      DumpDataAsync: LI,
      DumpFramebuffer: DI,
      Dispose: HI
    };
    let hI = !1;

    function ZI() {
      if (hI) return;
      hI = !0;
      mI.c.DumpData = XI, mI.c.DumpDataAsync = LI, mI.c.DumpFramebuffer = DI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);