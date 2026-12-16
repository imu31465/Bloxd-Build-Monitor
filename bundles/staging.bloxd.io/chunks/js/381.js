export const id = 381;
export const ids = [381];
export const modules = {
  55968: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _ENVTextureLoader: () => wP
    });
    var Fw = Uw(43028),
      Dw = Uw(43082),
      uw = Uw(43094),
      jw = Uw(43077),
      pw = Uw(42905),
      ow = Uw(43104),
      Lw = (Uw(43197), Uw(43112)),
      Kw = Uw(43224),
      tw = Uw(42913),
      ew = Uw(42926),
      Qw = Uw(43117),
      hw = Uw(43140),
      Ew = Uw(43099),
      Zw = Uw(42981),
      gw = Uw(55970);
    let Ww = (() => {
        var ww;
        let Pw, uw, jw, pw, ow, ew, Zw, Ww, nw, aw, Aw, lw, dw, Hw, qw, Mw, mw = [],
          fw = [],
          Bw = [],
          zw = [],
          Yw = [],
          Sw = [],
          iw = [],
          kw = [],
          xw = [],
          Gw = [],
          vw = [],
          Cw = [],
          yw = [],
          Rw = [],
          Ow = [],
          Tw = [],
          Jw = [],
          Vw = [],
          rw = [],
          Iw = [],
          Xw = [],
          Nw = [],
          bw = [],
          wP = [],
          PP = [],
          UP = [],
          FP = [],
          DP = [],
          uP = [];
        return ww = class {
          static get ForceGLSL() {
            return gw.f.ForceGLSL
          }
          static set ForceGLSL(ww) {
            gw.f.ForceGLSL = ww
          }
          static RegisterShaderCodeProcessing(ww, Pw) {
            gw.f.RegisterShaderCodeProcessing(ww, Pw)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(ww) {
            this._effectWrapper.name = ww
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(ww) {
            this._effectWrapper.alphaMode = ww
          }
          get samples() {
            return this._samples
          }
          set samples(ww) {
            this._samples = Math.min(ww, this._engine.getCaps().maxMSAASamples), this._textures.forEach((ww => {
              ww.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(ww) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), ww && (this._onActivateObserver = this.onActivateObservable.add(ww))
          }
          set onSizeChanged(ww) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(ww)
          }
          set onApply(ww) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(ww)
          }
          set onBeforeRender(ww) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ww)
          }
          set onAfterRender(ww) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ww)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(ww) {
            this._forcedOutputTexture = ww
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.lUw
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.dUw(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(Pw, Uw, Fw, uw, jw, pw) {
            let ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              ew = arguments.length > 7 ? arguments[7] : void 0,
              Qw = arguments.length > 8 ? arguments[8] : void 0,
              hw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              Ew = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              Zw = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              Ww = arguments.length > 12 ? arguments[12] : void 0,
              nw = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              aw = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              Aw = arguments.length > 15 ? arguments[15] : void 0,
              lw = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, Lw.h)(this, mw), null), this.uniqueId = (0, Lw.h)(this, fw, void 0), this.width = ((0, Lw.h)(this, Bw), (0, Lw.h)(this, zw, -1)), this.height = ((0, Lw.h)(this, Yw), (0, Lw.h)(this, Sw, -1)), this.nodeMaterialSource = ((0, Lw.h)(this, iw), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, Lw.h)(this, kw, void 0), this.clearColor = ((0, Lw.h)(this, xw), (0, Lw.h)(this, Gw, void 0)), this.autoClear = ((0, Lw.h)(this, vw), (0, Lw.h)(this, Cw, !0)), this.forceAutoClearInAlphaMode = ((0, Lw.h)(this, yw), (0, Lw.h)(this, Rw, !1)), this.alphaConstants = ((0, Lw.h)(this, Ow), (0, Lw.h)(this, Tw, void 0)), this.animations = ((0, Lw.h)(this, Jw), []), this.enablePixelPerfectMode = (0, Lw.h)(this, Vw, !1), this.forceFullscreenViewport = ((0, Lw.h)(this, rw), (0, Lw.h)(this, Iw, !0)), this.inspectableCustomProperties = (0, Lw.h)(this, Xw), this.scaleMode = (0, Lw.h)(this, Nw, 1), this.alwaysForcePOT = ((0, Lw.h)(this, bw), (0, Lw.h)(this, wP, !1)), this._samples = ((0, Lw.h)(this, PP), (0, Lw.h)(this, UP, 1)), this.adaptScaleToCurrentViewport = ((0, Lw.h)(this, FP), (0, Lw.h)(this, DP, !1)), this.doNotSerialize = ((0, Lw.h)(this, uP), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new Kw.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new Dw.n(1, 1), this._texelSize = Dw.n.Zero(), this.onActivateObservable = new tw.c, this.onSizeChangedObservable = new tw.c, this.onApplyObservable = new tw.c, this.onBeforeRenderObservable = new tw.c, this.onAfterRenderObservable = new tw.c, this.u6 = new tw.c, sw();
            let dw, Hw = 1,
              qw = null;
            if (Fw && !Array.isArray(Fw)) {
              const ww = Fw;
              Fw = ww.uniforms ?? null, uw = ww.samplers ?? null, Hw = ww.size ?? 1, pw = ww.camera ?? null, ow = ww.samplingMode ?? 1, ew = ww.engine, Qw = ww.reusable, hw = Array.isArray(ww.defines) ? ww.defines.join("\n") : ww.defines ?? null, Ew = ww.textureType ?? 0, Zw = ww.vertexUrl ?? "postprocess", Ww = ww.indexParameters, nw = ww.blockCompilation ?? !1, aw = ww.textureFormat ?? 5, Aw = ww.shaderLanguage ?? 0, qw = ww.uniformBuffers ?? null, lw = ww.extraInitializations, dw = ww.effectWrapper
            } else jw && (Hw = "number" === typeof jw ? jw : {
              width: jw.width,
              height: jw.height
            });
            if (this._useExistingThinPostProcess = !!dw, this._effectWrapper = dw ?? new gw.f({
                name: Pw,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: Uw,
                engine: ew || pw?.K4().jW(),
                uniforms: Fw,
                samplers: uw,
                uniformBuffers: qw,
                defines: hw,
                vertexUrl: Zw,
                indexParameters: Ww,
                blockCompilation: !0,
                shaderLanguage: Aw,
                extraInitializations: void 0
              }), this.name = Pw, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != pw ? (this.lUw = pw, this._scene = pw.K4(), pw.attachPostProcess(this), this._engine = this._scene.jW(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : ew && (this._engine = ew, this._engine.postProcesses.push(this)), this._options = Hw, this.renderTargetSamplingMode = ow || 1, this._reusable = Qw || !1, this._textureType = Ew, this._textureFormat = aw, this._shaderLanguage = Aw || 0, this._samplers = uw || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = Uw, this._vertexUrl = Zw, this._parameters = Fw || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = qw || [], this._indexParameters = Ww, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const Pw = [];
              this._gatherImports(this._engine.isWebGPU && !ww.ForceGLSL, Pw), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(nw, hw, lw, Pw)
            }
          }
          _gatherImports() {
            let ww = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? ww.push(Promise.all([Uw.e(413).then((() => Uw(67030)))])) : ww.push(Promise.all([Uw.e(414).then((() => Uw(67036)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          jW() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(ww) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = ww, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new Kw.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Fw = arguments.length > 3 ? arguments[3] : void 0,
              Dw = arguments.length > 4 ? arguments[4] : void 0,
              uw = arguments.length > 5 ? arguments[5] : void 0,
              jw = arguments.length > 6 ? arguments[6] : void 0,
              pw = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(ww, Pw, Uw, Fw, Dw, uw, jw, pw), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let Dw = 0; Dw < this._textureCache.length; Dw++)
              if (this._textureCache[Dw].texture.width === ww.width && this._textureCache[Dw].texture.height === ww.height && this._textureCache[Dw].postProcessChannel === Uw && this._textureCache[Dw].texture._generateDepthBuffer === Pw.generateDepthBuffer && this._textureCache[Dw].texture.samples === Pw.samples) return this._textureCache[Dw].texture;
            const Fw = this._engine.createRenderTargetTexture(ww, Pw);
            return this._textureCache.push({
              texture: Fw,
              postProcessChannel: Uw,
              lastUsedRenderId: -1
            }), Fw
          }
          _flushTextureCache() {
            const ww = this._renderId;
            for (let Pw = this._textureCache.length - 1; Pw >= 0; Pw--)
              if (ww - this._textureCache[Pw].lastUsedRenderId > 100) {
                let ww = !1;
                for (let Uw = 0; Uw < this._textures.length; Uw++)
                  if (this._textures.data[Uw] === this._textureCache[Pw].texture) {
                    ww = !0;
                    break
                  } ww || (this._textureCache[Pw].texture.dispose(), this._textureCache.splice(Pw, 1))
              }
          }
          resize(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = ww, this.height = Pw;
            let uw = null;
            if (Uw)
              for (let ow = 0; ow < Uw._postProcesses.length; ow++)
                if (null !== Uw._postProcesses[ow]) {
                  uw = Uw._postProcesses[ow];
                  break
                } const jw = {
                width: this.width,
                height: this.height
              },
              pw = {
                generateMipMaps: Fw,
                generateDepthBuffer: Dw || uw === this,
                generateStencilBuffer: (Dw || uw === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(jw, pw, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(jw, pw, 1)), this._texelSize.dUw(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let ww;
            if (this._shareOutputWithPostProcess) ww = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) ww = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let Pw;
              ww = this.inputTexture;
              for (let Uw = 0; Uw < this._textureCache.length; Uw++)
                if (this._textureCache[Uw].texture === ww) {
                  Pw = this._textureCache[Uw];
                  break
                } Pw && (Pw.lastUsedRenderId = this._renderId)
            }
            return ww
          }
          activate(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              Uw = arguments.length > 2 ? arguments[2] : void 0;
            const Dw = null === ww || void 0 !== ww.cameraRigMode ? ww || this.lUw : null,
              uw = Dw?.K4() ?? ww,
              jw = uw.jW(),
              pw = jw.getCaps().maxTextureSize,
              ow = (Pw ? Pw.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              Lw = (Pw ? Pw.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let Kw = this._options.width || ow,
              tw = this._options.height || Lw;
            const ew = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let Qw = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const ww = jw.currentViewport;
                ww && (Kw *= ww.width, tw *= ww.height)
              }(ew || this.alwaysForcePOT) && (this._options.width || (Kw = jw.needPOTTextures ? (0, Fw.e)(Kw, pw, this.scaleMode) : Kw), this._options.height || (tw = jw.needPOTTextures ? (0, Fw.e)(tw, pw, this.scaleMode) : tw)), this.width === Kw && this.height === tw && (Qw = this._getTarget()) || this.resize(Kw, tw, Dw, ew, Uw), this._textures.forEach((ww => {
                ww.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(ww, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return Qw || (Qw = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.dUw(ow / Kw, Lw / tw), this._engine.bindFramebuffer(Qw, 0, ow, Lw, this.forceFullscreenViewport)) : (this._scaleRatio.dUw(1, 1), this._engine.bindFramebuffer(Qw, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(Dw), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : uw.clearColor, uw._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), Qw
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
            let ww;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.jW().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), ww = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", ww?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let ww = this._textureCache.length - 1; ww >= 0; ww--) this._textureCache[ww].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(ww) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = ww.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(ww) {
            let Pw;
            if (ww = ww || this.lUw, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (Pw = this._parentContainer.postProcesses.indexOf(this), Pw > -1 && this._parentContainer.postProcesses.splice(Pw, 1), this._parentContainer = null), Pw = this._engine.postProcesses.indexOf(this), -1 !== Pw && this._engine.postProcesses.splice(Pw, 1), this.u6.notifyObservers(), ww) {
              if (ww.detachPostProcess(this), Pw = ww._postProcesses.indexOf(this), 0 === Pw && ww._postProcesses.length > 0) {
                const ww = this.lUw._getFirstPostProcess();
                ww && ww.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const ww = hw.c.Serialize(this),
              Pw = this.getCamera() || this._scene && this._scene.activeCamera;
            return ww.customType = "BABYLON." + this.getClassName(), ww.cameraId = Pw ? Pw.id : null, ww.reusable = this._reusable, ww.textureType = this._textureType, ww.fragmentUrl = this._fragmentUrl, ww.parameters = this._parameters, ww.samplers = this._samplers, ww.uniformBuffers = this._uniformBuffers, ww.options = this._options, ww.defines = this._postProcessDefines, ww.textureFormat = this._textureFormat, ww.vertexUrl = this._vertexUrl, ww.indexParameters = this._indexParameters, ww
          }
          clone() {
            const Pw = this.serialize();
            Pw._engine = this._engine, Pw.cameraId = null;
            const Uw = ww.Parse(Pw, this._scene, "");
            return Uw ? (Uw.onActivateObservable = this.onActivateObservable.clone(), Uw.onSizeChangedObservable = this.onSizeChangedObservable.clone(), Uw.onApplyObservable = this.onApplyObservable.clone(), Uw.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), Uw.onAfterRenderObservable = this.onAfterRenderObservable.clone(), Uw._prePassEffectConfiguration = this._prePassEffectConfiguration, Uw) : null
          }
          static Parse(ww, Pw, Uw) {
            const Fw = (0, Ew.b)(ww.customType);
            if (!Fw || !Fw._Parse) return null;
            const Dw = Pw ? Pw.getCameraById(ww.cameraId) : null;
            return Fw._Parse(ww, Dw, Pw, Uw)
          }
          static _Parse(Pw, Uw, Fw, Dw) {
            return hw.c.Parse((() => new ww(Pw.name, Pw.fragmentUrl, Pw.parameters, Pw.samplers, Pw.options, Uw, Pw.renderTargetSamplingMode, Pw._engine, Pw.reusable, Pw.defines, Pw.textureType, Pw.vertexUrl, Pw.indexParameters, !1, Pw.textureFormat)), Pw, Fw, Dw)
          }
        }, (() => {
          const Uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pw = [(0, Qw.D)()], uw = [(0, Qw.D)()], jw = [(0, Qw.D)()], pw = [(0, Qw.D)()], ow = [(0, Qw.D)()], ew = [(0, Qw.n)()], Zw = [(0, Qw.D)()], Ww = [(0, Qw.D)()], nw = [(0, Qw.D)()], aw = [(0, Qw.D)()], Aw = [(0, Qw.D)()], lw = [(0, Qw.D)()], dw = [(0, Qw.D)()], Hw = [(0, Qw.D)()], qw = [(0, Qw.D)("samples")], Mw = [(0, Qw.D)()], (0, Lw.g)(ww, null, uw, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ww => "name" in ww,
              get: ww => ww.name
            },
            metadata: Uw
          }, null, mw), (0, Lw.g)(ww, null, nw, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "alphaMode" in ww,
              get: ww => ww.alphaMode
            },
            metadata: Uw
          }, null, mw), (0, Lw.g)(null, null, Pw, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: ww => "uniqueId" in ww,
              get: ww => ww.uniqueId,
              set: (ww, Pw) => {
                ww.uniqueId = Pw
              }
            },
            metadata: Uw
          }, fw, Bw), (0, Lw.g)(null, null, jw, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: ww => "width" in ww,
              get: ww => ww.width,
              set: (ww, Pw) => {
                ww.width = Pw
              }
            },
            metadata: Uw
          }, zw, Yw), (0, Lw.g)(null, null, pw, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: ww => "height" in ww,
              get: ww => ww.height,
              set: (ww, Pw) => {
                ww.height = Pw
              }
            },
            metadata: Uw
          }, Sw, iw), (0, Lw.g)(null, null, ow, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "renderTargetSamplingMode" in ww,
              get: ww => ww.renderTargetSamplingMode,
              set: (ww, Pw) => {
                ww.renderTargetSamplingMode = Pw
              }
            },
            metadata: Uw
          }, kw, xw), (0, Lw.g)(null, null, ew, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: ww => "clearColor" in ww,
              get: ww => ww.clearColor,
              set: (ww, Pw) => {
                ww.clearColor = Pw
              }
            },
            metadata: Uw
          }, Gw, vw), (0, Lw.g)(null, null, Zw, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: ww => "autoClear" in ww,
              get: ww => ww.autoClear,
              set: (ww, Pw) => {
                ww.autoClear = Pw
              }
            },
            metadata: Uw
          }, Cw, yw), (0, Lw.g)(null, null, Ww, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "forceAutoClearInAlphaMode" in ww,
              get: ww => ww.forceAutoClearInAlphaMode,
              set: (ww, Pw) => {
                ww.forceAutoClearInAlphaMode = Pw
              }
            },
            metadata: Uw
          }, Rw, Ow), (0, Lw.g)(null, null, aw, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: ww => "alphaConstants" in ww,
              get: ww => ww.alphaConstants,
              set: (ww, Pw) => {
                ww.alphaConstants = Pw
              }
            },
            metadata: Uw
          }, Tw, Jw), (0, Lw.g)(null, null, Aw, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "enablePixelPerfectMode" in ww,
              get: ww => ww.enablePixelPerfectMode,
              set: (ww, Pw) => {
                ww.enablePixelPerfectMode = Pw
              }
            },
            metadata: Uw
          }, Vw, rw), (0, Lw.g)(null, null, lw, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: ww => "forceFullscreenViewport" in ww,
              get: ww => ww.forceFullscreenViewport,
              set: (ww, Pw) => {
                ww.forceFullscreenViewport = Pw
              }
            },
            metadata: Uw
          }, Iw, Xw), (0, Lw.g)(null, null, dw, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: ww => "scaleMode" in ww,
              get: ww => ww.scaleMode,
              set: (ww, Pw) => {
                ww.scaleMode = Pw
              }
            },
            metadata: Uw
          }, Nw, bw), (0, Lw.g)(null, null, Hw, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: ww => "alwaysForcePOT" in ww,
              get: ww => ww.alwaysForcePOT,
              set: (ww, Pw) => {
                ww.alwaysForcePOT = Pw
              }
            },
            metadata: Uw
          }, wP, PP), (0, Lw.g)(null, null, qw, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: ww => "_samples" in ww,
              get: ww => ww._samples,
              set: (ww, Pw) => {
                ww._samples = Pw
              }
            },
            metadata: Uw
          }, UP, FP), (0, Lw.g)(null, null, Mw, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: ww => "adaptScaleToCurrentViewport" in ww,
              get: ww => ww.adaptScaleToCurrentViewport,
              set: (ww, Pw) => {
                ww.adaptScaleToCurrentViewport = Pw
              }
            },
            metadata: Uw
          }, DP, uP), Uw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Uw
          })
        })(), ww
      })(),
      nw = !1;

    function sw() {
      nw || (nw = !0, Zw.c.prototype.setTextureFromPostProcess = function(ww, Pw, Uw) {
        let Fw = null;
        Pw && (Pw._forcedOutputTexture ? Fw = Pw._forcedOutputTexture : Pw._textures.data[Pw._currentRenderTextureInd] && (Fw = Pw._textures.data[Pw._currentRenderTextureInd])), this._bindTexture(ww, Fw?.texture ?? null, Uw)
      }, Zw.c.prototype.setTextureFromPostProcessOutput = function(ww, Pw, Uw) {
        this._bindTexture(ww, Pw?._outputTexture?.texture ?? null, Uw)
      }, ew.d.prototype.setTextureFromPostProcess = function(ww, Pw) {
        this._engine.setTextureFromPostProcess(this._samplers[ww], Pw, ww)
      }, ew.d.prototype.setTextureFromPostProcessOutput = function(ww, Pw) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[ww], Pw, ww)
      }, (0, Ew.e)("BABYLON.PostProcess", Ww))
    }
    var aw = Uw(42929),
      Aw = Uw(45610),
      lw = Uw(43261),
      dw = Uw(43246),
      Hw = Uw(43272),
      qw = Uw(43087),
      Mw = Uw(42973),
      mw = Uw(43320);
    class fw {
      get renderList() {
        return this._renderList
      }
      set renderList(ww) {
        this._renderList !== ww && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ww && (this._unObserveRenderList = (0, qw.l)(ww, this._renderListHasChanged)), this._renderList = ww)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(ww) {
        ww !== this._disableImageProcessing && (this._disableImageProcessing = ww, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ww) {
        this._disableDepthPrePass = ww, this._renderingManager.disableDepthPrePass = ww
      }
      get name() {
        return this._name
      }
      set name(ww) {
        if (this._name !== ww) {
          if (this._name = ww, this._sceneUBOs)
            for (let ww = 0; ww < this._sceneUBOs.length; ++ww) this._sceneUBOs[ww].name = `Scene ubo #${ww} for ${this.name}`;
          if (this._scene)
            for (let ww = 0; ww < this._renderPassIds.length; ++ww) {
              const Pw = this._renderPassIds[ww];
              this._engine._renderPassNames[Pw] = `${this._name}#${ww}`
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
      setMaterialForRendering(ww, Pw) {
        let Uw;
        Uw = Array.isArray(ww) ? ww : [ww];
        for (let Fw = 0; Fw < Uw.length; ++Fw)
          for (let ww = 0; ww < this.options.numPasses; ++ww) {
            let Dw = Uw[Fw];
            Uw[Fw].qUw && (Dw = Uw[Fw].MUw), Dw.setMaterialForRenderPass(this._renderPassIds[ww], void 0 !== Pw ? Array.isArray(Pw) ? Pw[ww] : Pw : void 0)
          }
      }
      _freezeActiveMeshes(ww) {
        this._freezeActiveMeshesCancel = (0, Mw.d)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, ww)
            for (let ww = 0; ww < this._activeMeshes.length; ww++) this._activeMeshes.data[ww]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((ww, Pw) => {
          this._freezeActiveMeshesCancel = null, Pw ? (aw.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), ww && aw.b.Error(ww)) : (aw.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), ww && (aw.b.Error(ww), ww.stack && aw.b.Error(ww.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let ww = 0; ww < this._activeMeshes.length; ww++) this._activeMeshes.data[ww]._unFreeze();
        this._isFrozen = !1
      }
      constructor(ww, Pw, Uw) {
        this._unObserveRenderList = null, this._renderListHasChanged = (ww, Pw) => {
          const Uw = this._renderList ? this._renderList.length : 0;
          if (0 === Pw && Uw > 0 || 0 === Uw)
            for (const Fw of this._scene.meshes) Fw._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new tw.c, this.onAfterRenderObservable = new tw.c, this.onBeforeRenderingManagerRenderObservable = new tw.c, this.onAfterRenderingManagerRenderObservable = new tw.c, this.onInitRenderingObservable = new tw.c, this.onFinishRenderingObservable = new tw.c, this.onFastPathRenderObservable = new tw.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new Kw.e(256), this._activeBoundingBoxes = new Kw.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = ww, this._scene = Pw, this._engine = this._scene.jW(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...Uw
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new Hw.c(Pw), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const ww of this._scene.lights) ww.getTypeID() === mw.b.LIGHTTYPEID_CLUSTERED_CONTAINER && ww.isSupported && ww._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let ww = 0; ww < this.options.numPasses; ++ww) this._engine.releaseRenderPassId(this._renderPassIds[ww]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let ww = 0; ww < this.options.numPasses; ++ww) this._renderPassIds[ww] = this._engine.createRenderPassId(`${this.name}#${ww}`)
      }
      _createSceneUBO(ww, Pw) {
        const Uw = this._scene.jW(),
          Fw = new dw.d(Uw, void 0, Pw, ww, void 0, !1);
        return Fw.addUniform("viewProjection", 16), Pw && Fw.addUniform("viewProjectionR", 16), Fw.addUniform("view", 16), Fw.addUniform("projection", 16), Fw.addUniform("vEyePosition", 4), Fw.addUniform("inverseProjection", 16), Fw
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const ww = this._engine._currentRenderTarget,
          Pw = !(!ww || !ww.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const ww = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${ww} for ${this.name}`, Pw)), this._sceneUBOIsMultiview.push(Pw)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== Pw && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, Pw), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = Pw);
        const Uw = this._sceneUBOs[this._currentSceneUBOIndex++];
        return Uw.unbindEffect(), Uw
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(ww) {
        this._refreshRate = ww, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(ww, Pw) {
        this.prepareRenderList(), this.initRender(ww, Pw);
        const Uw = this._checkReadiness();
        return this.finishRender(), Uw
      }
      prepareRenderList() {
        const ww = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let Pw = 0; Pw < this._waitingRenderList.length; Pw++) {
              const Uw = this._waitingRenderList[Pw],
                Fw = ww.getMeshById(Uw);
              Fw && this.renderList.push(Fw)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const ww = this._scene.meshes;
          for (let Pw = 0; Pw < ww.length; Pw++) {
            const Uw = ww[Pw];
            this.renderListPredicate(Uw) && this.renderList.push(Uw)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(ww, Pw) {
        const Uw = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), Uw && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(Uw.getViewMatrix(), Uw.getProjectionMatrix(!0)), this._scene._activeCamera = Uw, this._engine.setViewport(Uw.rigParent ? Uw.rigParent.viewport : Uw.viewport, ww, Pw)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const ww = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (ww.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), ww._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== ww.activeCamera && ww.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), ww.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[ww], this.onBeforeRenderObservable.notifyObservers(ww);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(ww);
        else {
          const Pw = this._prepareRenderingManager(ww),
            Uw = this._scene.getOutlineRenderer?.(),
            Fw = Uw?.enabled;
          Uw && (Uw.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(ww), this._renderingManager.render(this.customRenderFunction, Pw, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(ww), Uw && (Uw.enabled = Fw)
        }
        Pw || this.onAfterRenderObservable.notifyObservers(ww), this._engine.currentRenderPassId = Uw
      }
      _checkReadiness() {
        const ww = this._scene,
          Pw = this._engine.currentRenderPassId;
        let Uw = !0;
        ww.getViewMatrix() || ww.updateTransformMatrix();
        const Fw = this.options.numPasses;
        for (let Dw = 0; Dw < Fw && Uw; Dw++) {
          const Pw = this.renderList ? this.renderList : ww.frameGraph ? ww.meshes : ww.getActiveMeshes().data,
            uw = this.renderList || ww.frameGraph ? Pw.length : ww.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[Dw], this.onBeforeRenderObservable.notifyObservers(Dw);
          let jw = null,
            pw = uw;
          this.getCustomRenderList && (jw = this.getCustomRenderList(Dw, Pw, uw), jw && (pw = jw.length)), jw || (jw = Pw), this.options.doNotChangeAspectRatio || ww.updateTransformMatrix(!0);
          for (let ww = 0; ww < pw && Uw; ++ww) {
            const Pw = jw[ww];
            if (!Pw.isEnabled() || Pw.isBlocked || !Pw.isVisible || !Pw.ZY) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(Pw, this.refreshRate, !0)) {
                Uw = !1;
                continue
              }
            } else if (!Pw.isReady(!0)) {
              Uw = !1;
              continue
            }
            let Fw = Pw._edgesRenderer,
              Dw = Pw.hasThinInstances;
            if (Pw.qUw) {
              const ww = Pw.MUw;
              ww.edgesShareWithInstances && ww._edgesRenderer?.isEnabled && (Fw = ww._edgesRenderer, Dw = !0)
            } else Pw.mUw && Pw.edgesShareWithInstances && (Dw = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && Fw?.isEnabled && (Fw.isReady(Dw) || (Uw = !1))
          }
          if (this.renderParticles && ww.particlesEnabled) {
            const Pw = this.particleSystemList || ww.aY;
            for (const ww of Pw) ww.isReady() || (Uw = !1)
          }
          if (this.renderSprites && ww.spritesEnabled) {
            const Pw = this.spriteManagerList || ww.spriteManagers;
            if (Pw)
              for (const Fw of Pw) ww.activeCamera && 0 === (Fw.layerMask & ww.activeCamera.layerMask) || Fw.isReady && !Fw.isReady() && (Uw = !1)
          }
          this.onAfterRenderObservable.notifyObservers(Dw), Fw > 1 && (ww.incrementRenderId(), ww.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = Pw, Uw
      }
      _prepareRenderingManager() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this._scene;
        let Fw, Dw, uw = null;
        const jw = this.renderList ? this.renderList : Uw.frameGraph ? Uw.meshes : Uw.getActiveMeshes().data,
          pw = this.renderList || Uw.frameGraph ? jw.length : Uw.getActiveMeshes().length;
        if (this.getCustomRenderList && (uw = this.getCustomRenderList(ww, jw, pw)), uw) Fw = uw.length, Dw = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !Pw && !this._engine.isWebGPU) return jw;
          this._defaultRenderListPrepared = !0, uw = jw, Fw = pw, Dw = !this.renderList || this.forceLayerMaskCheck
        }
        const ow = Uw.activeCamera,
          Lw = this.cameraForLOD ?? ow,
          Kw = Uw.getBoundingBoxRenderer?.();
        if (Uw._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Kw) {
            Kw.reset();
            for (let ww = 0; ww < this._activeBoundingBoxes.length; ww++) {
              const Pw = this._activeBoundingBoxes.data[ww];
              Kw.renderList.push(Pw)
            }
          }
          return uw
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Kw && Kw.reset(), this.renderMeshes) {
          const ww = Uw.getRenderId(),
            Pw = Uw.getFrameId();
          for (let jw = 0; jw < Fw; jw++) {
            const Fw = uw[jw];
            if (Fw && !Fw.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(Fw, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!Fw.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let uw, jw;
              if (Lw) {
                const ww = Fw._internalAbstractMeshDataInfo._currentLOD.get(Lw);
                ww && ww[1] === Pw ? uw = ww[0] : (uw = Uw.customLODSelector ? Uw.customLODSelector(Fw, Lw) : Fw.getLOD(Lw), ww ? (ww[0] = uw, ww[1] = Pw) : Fw._internalAbstractMeshDataInfo._currentLOD.set(Lw, [uw, Pw]))
              } else uw = Fw;
              if (!uw) continue;
              if (uw !== Fw && 0 !== uw.billboardMode && uw.computeWorldMatrix(), uw._preActivateForIntermediateRendering(ww), jw = !(!Dw || !ow) && 0 === (Fw.layerMask & ow.layerMask), Fw.isEnabled() && Fw.isVisible && Fw.ZY && !jw) {
                if (this._activeMeshes.push(Fw), uw._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, uw !== Fw && uw._activate(ww, !0), this.enableBoundingBoxRendering && Kw && Kw._preActiveMesh(Fw), Fw._activate(ww, !0) && Fw.ZY.length) {
                  Fw.qUw ? Fw._internalAbstractMeshDataInfo._actAsRegularMesh && (uw = Fw) : uw._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, uw._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Uw._prepareSkeleton(uw);
                  for (let ww = 0; ww < uw.ZY.length; ww++) {
                    const Pw = uw.ZY[ww];
                    this.enableBoundingBoxRendering && Kw && Kw._evaluateSubMesh(Fw, Pw), this._renderingManager.dispatch(Pw, uw)
                  }
                }
                Fw._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && Kw && Pw)
          for (let tw = 0; tw < Kw.renderList.length; tw++) {
            const ww = Kw.renderList.data[tw];
            this._activeBoundingBoxes.push(ww)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const ww = this.particleSystemList || Uw.aY;
          for (let Pw = 0; Pw < ww.length; Pw++) {
            const Uw = ww[Pw],
              Fw = Uw.emitter;
            Uw.isStarted() && Fw && (!Fw.position || Fw.isEnabled()) && this._renderingManager.dispatchParticles(Uw)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return uw
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ww, Pw, Uw, Fw)
      }
      setRenderingAutoClearDepthStencil(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ww, Pw, Uw, Fw), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const ww = new fw(this.name, this._scene, this.options);
        return this.renderList && (ww.renderList = this.renderList.slice(0)), ww
      }
      dispose() {
        const ww = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          Pw = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let Uw = 0; Uw < Pw; Uw++) {
          const Pw = ww[Uw];
          Pw && void 0 !== Pw.getMaterialForRenderPass(this.renderPassId) && Pw.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const Uw of this._sceneUBOs) Uw.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === fw.REFRESHRATE_RENDER_ONCE && (this.refreshRate = fw.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    fw.REFRESHRATE_RENDER_ONCE = 0, fw.REFRESHRATE_RENDER_ONEVERYFRAME = 1, fw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var Bw = Uw(42965);
    class zw extends Aw.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(ww) {
        this._objectRenderer.renderListPredicate = ww
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(ww) {
        this._objectRenderer.renderList = ww
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(ww) {
        this._objectRenderer.particleSystemList = ww
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(ww) {
        this._objectRenderer.getCustomRenderList = ww
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(ww) {
        this._objectRenderer.renderParticles = ww
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(ww) {
        this._objectRenderer.renderSprites = ww
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(ww) {
        this._objectRenderer.enableBoundingBoxRendering = ww
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(ww) {
        this._objectRenderer.enableOutlineRendering = ww
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(ww) {
        this._objectRenderer.forceLayerMaskCheck = ww
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(ww) {
        this._objectRenderer.activeCamera = ww
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(ww) {
        this._objectRenderer.cameraForLOD = ww
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(ww) {
        this._objectRenderer.disableImageProcessing = ww
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(ww) {
        this._objectRenderer.customIsReadyFunction = ww
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(ww) {
        this._objectRenderer.customRenderFunction = ww
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(ww) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(ww)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(ww) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ww)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(ww) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(ww)
      }
      set onClear(ww) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(ww)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(ww) {
        this._objectRenderer._waitingRenderList = ww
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
      setMaterialForRendering(ww, Pw) {
        this._objectRenderer.setMaterialForRendering(ww, Pw)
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
      set boundingBoxSize(ww) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(ww)) return;
        this._boundingBoxSize = ww;
        const Pw = this.K4();
        Pw && Pw.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(ww, Pw, Uw) {
        let Fw, uw, jw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Lw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Kw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Aw.f.TRILINEAR_SAMPLINGMODE,
          ew = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Qw = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          hw = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          Ew = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          Zw = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          gw = arguments.length > 13 ? arguments[13] : void 0,
          Ww = arguments.length > 14 ? arguments[14] : void 0,
          nw = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          sw = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          lw = !0,
          dw = !1;
        if ("object" === typeof jw) {
          const ww = jw;
          jw = !!ww.generateMipMaps, pw = ww.doNotChangeAspectRatio ?? !0, ow = ww.type ?? 0, Lw = !!ww.isCube, Kw = ww.samplingMode ?? Aw.f.TRILINEAR_SAMPLINGMODE, ew = ww.generateDepthBuffer ?? !0, Qw = !!ww.generateStencilBuffer, hw = !!ww.isMulti, Ew = ww.format ?? 5, Zw = !!ww.delayAllocation, gw = ww.samples, Ww = ww.creationFlags, nw = !!ww.noColorAttachment, sw = !!ww.useSRGBBuffer, Fw = ww.colorAttachment, lw = ww.gammaSpace ?? lw, uw = ww.existingObjectRenderer, dw = !!ww.enableClusteredLights
        }
        if (super(null, Uw, !jw, void 0, Kw, void 0, void 0, void 0, void 0, Ew), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new tw.c, this.onAfterUnbindObservable = new tw.c, this.onClearObservable = new tw.c, this.onResizeObservable = new tw.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = Dw.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(Uw = this.K4())) return;
        const Hw = this.K4().jW();
        this._gammaSpace = lw, this._coordinatesMode = Aw.f.PROJECTION_MODE, this.name = ww, this.isRenderTarget = !0, this._initialSizeParameter = Pw, this._dontDisposeObjectRenderer = !!uw, this._processSizeParameter(Pw), this._objectRenderer = uw ?? new fw(ww, Uw, {
          numPasses: Lw ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: pw,
          enableClusteredLights: dw
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const ww = this._scene;
          if (!this._disableEngineStages)
            for (const Pw of ww._beforeRenderTargetClearStage) Pw.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Hw) : this.skipInitialClear || Hw.clear(this.clearColor ?? ww.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || ww.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const Pw of ww._beforeRenderTargetDrawStage) Pw.action(this, this._currentFaceIndex, this._currentLayer);
          Hw._debugPushGroup && Hw._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (Hw._debugPopGroup && Hw._debugPopGroup(), !this._disableEngineStages)
            for (const Pw of this._scene._afterRenderTargetDrawStage) Pw.action(this, this._currentFaceIndex, this._currentLayer);
          const ww = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const Pw of this._scene._afterRenderTargetPostProcessStage) Pw.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = ww), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), Hw) : aw.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(Hw) : this.skipInitialClear || Hw.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = Hw.onResizeObservable.add((() => {})), this._generateMipMaps = !!jw, this._doNotChangeAspectRatio = pw, hw || (this._renderTargetOptions = {
          generateMipMaps: jw,
          type: ow,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: ew,
          generateStencilBuffer: Qw,
          samples: gw,
          creationFlags: Ww,
          noColorAttachment: nw,
          useSRGBBuffer: sw,
          colorAttachment: Fw,
          label: this.name
        }, this.samplingMode === Aw.f.NEAREST_SAMPLINGMODE && (this.wrapU = Aw.f.CLAMP_ADDRESSMODE, this.wrapV = Aw.f.CLAMP_ADDRESSMODE), Zw || (Lw ? (this._renderTarget = Uw.jW().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = Aw.f.INVCUBIC_MODE, this._textureMatrix = Dw.d.Identity()) : this._renderTarget = Uw.jW().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== gw && (this.samples = gw)))
      }
      createDepthStencilTexture() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          uw = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(ww, Pw, Uw, Fw, Dw, uw)
      }
      _processSizeParameter(ww) {
        if (ww.ratio) {
          this._sizeRatio = ww.ratio;
          const Pw = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(Pw.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(Pw.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = ww
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(ww) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(ww))
      }
      addPostProcess(ww) {
        if (!this._postProcessManager) {
          const ww = this.K4();
          if (!ww) return;
          this._postProcessManager = new lw.c(ww), this._postProcesses = new Array
        }
        this._postProcesses.push(ww), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (ww)
            for (const ww of this._postProcesses) ww.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(ww) {
        if (!this._postProcesses) return;
        const Pw = this._postProcesses.indexOf(ww); - 1 !== Pw && (this._postProcesses.splice(Pw, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(ww) {
        this._objectRenderer.refreshRate = ww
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
        const ww = this._size.layers;
        if (ww) return ww;
        const Pw = this._size.depth;
        return Pw || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(ww) {
        const Pw = Math.max(1, this.getRenderSize() * ww);
        this.resize(Pw)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(ww) {
        const Pw = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const Uw = this.K4();
        Uw && (this._processSizeParameter(ww), this._renderTarget = Pw ? Uw.jW().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : Uw.jW().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(ww, Pw)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => Uw(55973))).then((ww => this._dumpTools = ww))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const ww = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), ww
      }
      _render() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this.K4();
        if (!Uw) return;
        void 0 !== this.useCameraPostProcesses && (ww = this.useCameraPostProcesses);
        const Fw = Uw.jW();
        if (Fw._debugPushGroup && Fw._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let Dw = 0; Dw < 6; Dw++) this._renderToTarget(Dw, ww, Pw), Uw.incrementRenderId(), Uw.resetCachedMaterial();
          else this._renderToTarget(0, ww, Pw);
        else
          for (let Dw = 0; Dw < this.getRenderLayers(); Dw++) this._renderToTarget(0, ww, Pw, Dw), Uw.incrementRenderId(), Uw.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), Fw._debugPopGroup && Fw._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(ww, Pw) {
        const Uw = ww * Pw,
          Dw = (0, Fw.m)(Uw + 16384 / (128 + Uw));
        return Math.min((0, Fw.d)(ww), Dw)
      }
      _bindFrameBuffer() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = this.K4();
        if (!Uw) return;
        const Fw = Uw.jW();
        this._renderTarget && Fw.bindFramebuffer(this._renderTarget, this.isCube ? ww : void 0, void 0, void 0, this.ignoreCameraViewport, 0, Pw)
      }
      _unbindFrameBuffer(ww, Pw) {
        this._renderTarget && ww.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Pw)
        }))
      }
      _prepareFrame(ww, Pw, Uw, Fw) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Pw, Uw) : Fw && ww.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Pw, Uw)
      }
      _renderToTarget(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Dw = this.K4();
        if (!Dw) return;
        const uw = Dw.jW();
        this._currentFaceIndex = ww, this._currentLayer = Fw, this._currentUseCameraPostProcess = Pw, this._currentDumpForDebug = Uw, this._prepareFrame(Dw, ww, Fw, Pw), this._objectRenderer.render(ww + Fw, !0), this._unbindFrameBuffer(uw, ww), this._texture && this.isCube && 5 === ww && uw.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(ww, Pw, Uw, Fw)
      }
      setRenderingAutoClearDepthStencil(ww, Pw) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(ww, Pw)
      }
      clone() {
        const ww = this.getSize(),
          Pw = new zw(this.name, ww, this.K4(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return Pw.hasAlpha = this.hasAlpha, Pw.level = this.level, Pw.coordinatesMode = this.coordinatesMode, this.renderList && (Pw.renderList = this.renderList.slice(0)), Pw
      }
      serialize() {
        if (!this.name) return null;
        const ww = super.serialize();
        if (ww.renderTargetSize = this.getRenderSize(), ww.renderList = [], this.renderList)
          for (let Pw = 0; Pw < this.renderList.length; Pw++) ww.renderList.push(this.renderList[Pw].id);
        return ww
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.K4().jW().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const ww = this.K4();
        if (!ww) return;
        let Pw = ww.customRenderTargets.indexOf(this);
        Pw >= 0 && ww.customRenderTargets.splice(Pw, 1);
        for (const Uw of ww.cameras) Pw = Uw.customRenderTargets.indexOf(this), Pw >= 0 && Uw.customRenderTargets.splice(Pw, 1);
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
    zw.REFRESHRATE_RENDER_ONCE = fw.REFRESHRATE_RENDER_ONCE, zw.REFRESHRATE_RENDER_ONEVERYFRAME = fw.REFRESHRATE_RENDER_ONEVERYFRAME, zw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = fw.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(zw.prototype, "noPrePassRenderer") || Object.defineProperty(zw.prototype, "noPrePassRenderer", (0, Bw.f)("RenderTargetTexture", "noPrePassRenderer"));
    var Yw = Uw(42917);
    class Sw extends gw.f {
      _gatherImports(ww, Pw) {
        ww ? (this._webGPUReady = !0, Pw.push(Promise.all([Uw.e(421).then((() => Uw(67082)))]))) : Pw.push(Promise.all([Uw.e(422).then((() => Uw(67089)))])), super._gatherImports(ww, Pw)
      }
      constructor(ww) {
        let Pw = arguments.length > 2 ? arguments[2] : void 0;
        const Uw = {
          name: ww,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Yw.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: Sw.FragmentUrl,
          ...Pw
        };
        Uw.engine || (Uw.engine = Yw.d.LastCreatedEngine), super(Uw)
      }
    }
    Sw.FragmentUrl = "pass";
    class iw extends gw.f {
      _gatherImports(ww, Pw) {
        ww ? (this._webGPUReady = !0, Pw.push(Promise.all([Uw.e(423).then((() => Uw(67097)))]))) : Pw.push(Promise.all([Uw.e(424).then((() => Uw(67103)))])), super._gatherImports(ww, Pw)
      }
      constructor(ww) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: ww,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Yw.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: iw.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(ww) {
        if (!(ww < 0 || ww > 5)) switch (this._face = ww, this._face) {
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
    iw.FragmentUrl = "passCube";
    (() => {
      var ww;
      let Pw, Uw = Ww,
        Fw = [];
      ww = class extends Uw {
        get face() {
          return this._effectWrapper.face
        }
        set face(ww) {
          this._effectWrapper.face = ww
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(ww, Pw) {
          let Uw = arguments.length > 4 ? arguments[4] : void 0;
          const Dw = {
            size: "number" === typeof Pw ? Pw : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: Uw,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...Pw
          };
          super(ww, Sw.FragmentUrl, {
            effectWrapper: "number" !== typeof Pw && Pw.effectWrapper ? void 0 : new iw(ww, Uw, Dw),
            ...Dw
          }), (0, Lw.h)(this, Fw)
        }
        static _Parse(Pw, Uw, Fw, Dw) {
          return hw.c.Parse((() => new ww(Pw.name, Pw.options, Uw, Pw.renderTargetSamplingMode, Pw._engine, Pw.reusable)), Pw, Fw, Dw)
        }
      }, (() => {
        const Dw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Uw[Symbol.metadata] ?? null) : void 0;
        Pw = [(0, Qw.D)()], (0, Lw.g)(ww, null, Pw, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: ww => "face" in ww,
            get: ww => ww.face
          },
          metadata: Dw
        }, null, Fw), Dw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Dw
        })
      })()
    })();
    var kw = Uw(43175);
    kw.h, kw.c;
    Uw(55973);
    var xw = Uw(43171);
    const Gw = "image/png",
      vw = [134, 22, 135, 150, 246, 214, 150, 54];

    function Cw(ww) {
      const Pw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      let Uw = 0;
      for (let jw = 0; jw < vw.length; jw++)
        if (Pw.getUint8(Uw++) !== vw[jw]) return aw.b.Error("Not a babylon environment map"), null;
      let Fw, Dw = "";
      for (; Fw = Pw.getUint8(Uw++);) Dw += String.fromCharCode(Fw);
      let uw = JSON.parse(Dw);
      return uw = yw(uw), uw.binaryDataPosition = Uw, uw.specular && (uw.specular.lodGenerationScale = uw.specular.lodGenerationScale || .8), uw
    }

    function yw(ww) {
      if (ww.version > 2) throw new Error(`Unsupported babylon environment map version "${ww.version}". Latest supported version is "2".`);
      return 2 === ww.version ? ww : ww = {
        ...ww,
        version: 2,
        imageType: Gw
      }
    }

    function Rw(ww, Pw) {
      const Uw = (Pw = yw(Pw)).specular;
      let Fw = Math.log2(Pw.width);
      if (Fw = Math.round(Fw) + 1, Uw.mipmaps.length !== 6 * Fw) throw new Error(`Unsupported specular mipmaps number "${Uw.mipmaps.length}"`);
      const Dw = new Array(Fw);
      for (let uw = 0; uw < Fw; uw++) {
        Dw[uw] = new Array(6);
        for (let Fw = 0; Fw < 6; Fw++) {
          const jw = Uw.mipmaps[6 * uw + Fw];
          Dw[uw][Fw] = new Uint8Array(ww.buffer, ww.byteOffset + Pw.binaryDataPosition + jw.position, jw.length)
        }
      }
      return Dw
    }

    function Ow(ww, Pw) {
      Pw = yw(Pw);
      const Uw = new Array(6),
        Fw = Pw.irradiance?.irradianceTexture;
      if (Fw) {
        if (6 !== Fw.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Fw.faces.length}"`);
        for (let Dw = 0; Dw < 6; Dw++) {
          const uw = Fw.faces[Dw];
          Uw[Dw] = new Uint8Array(ww.buffer, ww.byteOffset + Pw.binaryDataPosition + uw.position, uw.length)
        }
      }
      return Uw
    }

    function Tw(ww, Pw, Uw) {
      const Fw = (Uw = yw(Uw)).specular;
      if (!Fw) return Promise.resolve([]);
      ww._lodGenerationScale = Fw.lodGenerationScale;
      const uw = [],
        jw = Rw(Pw, Uw);
      uw.push(Vw(ww, jw, Uw.imageType));
      const pw = Uw.irradiance?.irradianceTexture;
      if (pw) {
        const Fw = Ow(Pw, Uw);
        let jw = null;
        Uw.irradiance?.irradianceTexture?.dominantDirection && (jw = Dw.o.FromArray(Uw.irradiance.irradianceTexture.dominantDirection)), uw.push(rw(ww, Fw, pw.size, Uw.imageType, jw))
      }
      return Promise.all(uw)
    }
    async function Jw(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw) {
      return await new Promise(((tw, ew) => {
        if (Uw) {
          const Uw = Pw.createTexture(null, !0, !0, null, 1, null, (ww => {
            ew(ww)
          }), ww);
          Fw?.onEffectCreatedObservable.addOnce((pw => {
            pw.executeWhenCompiled((() => {
              Fw.externalTextureSamplerBinding = !0, Fw.onApply = Fw => {
                Fw._bindTexture("textureSampler", Uw), Fw.setFloat2("scale", 1, Pw._features.needsInvertingBitmap && ww instanceof ImageBitmap ? -1 : 1)
              }, Pw.scenes.length && (Pw.scenes[0].postProcessManager.directRender([Fw], Lw, !0, uw, jw), Pw.restoreDefaultFramebuffer(), Uw.dispose(), URL.revokeObjectURL(Dw), tw())
            }))
          }))
        } else {
          if (Pw._uploadImageToTexture(Kw, ww, uw, jw), pw) {
            const Uw = ow[jw];
            Uw && Pw._uploadImageToTexture(Uw._texture, ww, uw, 0)
          }
          tw()
        }
      }))
    }
    async function Vw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gw;
      const Fw = ww.jW();
      ww.format = 5, ww.type = 0, ww.generateMipMaps = !0, ww._cachedAnisotropicFilteringLevel = null, Fw.updateTextureSamplingMode(3, ww), await Iw(ww, Pw, !0, Uw), ww.isReady = !0
    }
    async function rw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gw,
        Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const uw = ww.jW(),
        jw = new pw.e(uw, 5),
        Lw = new ow.d(uw, jw);
      ww._irradianceTexture = Lw, Lw._dominantDirection = Dw, jw.isCube = !0, jw.format = 5, jw.type = 0, jw.generateMipMaps = !0, jw._cachedAnisotropicFilteringLevel = null, jw.generateMipMaps = !0, jw.width = Uw, jw.height = Uw, uw.updateTextureSamplingMode(3, jw), await Iw(jw, [Pw], !1, Fw), uw.generateMipMapsForCubemap(jw), jw.isReady = !0
    }
    async function Iw(ww, Pw, Dw) {
      let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gw;
      if (!(0, Fw.f)(ww.width)) throw new Error("Texture size must be a power of two");
      const Lw = (0, uw.m)(ww.width) + 1,
        Kw = ww.jW();
      let tw = !1,
        ew = !1,
        Qw = null,
        hw = null,
        Ew = null;
      const Zw = Kw.getCaps();
      Zw.textureLOD ? Kw._features.supportRenderAndCopyToLodForFloatTextures ? Zw.textureHalfFloatRender && Zw.textureHalfFloatLinearFiltering ? (tw = !0, ww.type = 2) : Zw.textureFloatRender && Zw.textureFloatLinearFiltering && (tw = !0, ww.type = 1) : tw = !1 : (tw = !1, ew = Dw);
      let gw = 0;
      if (tw) Kw.isWebGPU ? (gw = 1, await Uw.e(402).then((() => Uw(67020)))) : await Uw.e(392).then((() => Uw(67024))), Qw = new Ww("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Kw, !1, void 0, ww.type, void 0, null, !1, void 0, gw), ww._isRGBD = !1, ww.invertY = !1, hw = Kw.createRenderTargetCubeTexture(ww.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ww.type,
        format: 5
      });
      else if (ww._isRGBD = !0, ww.invertY = !0, ew) {
        const Pw = 3;
        Ew = {};
        const Uw = ww._lodGenerationScale,
          Fw = ww._lodGenerationOffset;
        for (let Dw = 0; Dw < Pw; Dw++) {
          const uw = (Lw - 1) * Uw + Fw,
            jw = Fw + (uw - Fw) * (1 - Dw / (Pw - 1)),
            tw = Math.round(Math.min(Math.max(jw, 0), uw)),
            ew = new pw.e(Kw, 2);
          ew.isCube = !0, ew.invertY = !0, ew.generateMipMaps = !1, Kw.updateTextureSamplingMode(2, ew);
          const Qw = new ow.d(null);
          switch (Qw._isCube = !0, Qw._texture = ew, Ew[tw] = Qw, Dw) {
            case 0:
              ww._lodTextureLow = Qw;
              break;
            case 1:
              ww._lodTextureMid = Qw;
              break;
            case 2:
              ww._lodTextureHigh = Qw
          }
        }
      }
      const nw = [];
      for (let Uw = 0; Uw < Pw.length; Uw++)
        for (let Fw = 0; Fw < 6; Fw++) {
          const Dw = Pw[Uw][Fw],
            uw = (0, xw.j)(Dw),
            pw = new Blob([uw], {
              type: jw
            }),
            ow = URL.createObjectURL(pw);
          let Lw;
          if (Kw._features.forceBitmapOverHTMLImageElement) Lw = Kw.createImageBitmap(pw, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Pw => await Jw(Pw, Kw, tw, Qw, ow, Fw, Uw, ew, Ew, hw, ww)));
          else {
            const Pw = new Image;
            Pw.src = ow, Lw = new Promise(((Dw, uw) => {
              Pw.onload = () => {
                Jw(Pw, Kw, tw, Qw, ow, Fw, Uw, ew, Ew, hw, ww).then((() => Dw())).catch((ww => {
                  uw(ww)
                }))
              }, Pw.onerror = ww => {
                uw(ww)
              }
            }))
          }
          nw.push(Lw)
        }
      if (await Promise.all(nw), Pw.length < Lw) {
        let Uw;
        const Fw = Math.pow(2, Lw - 1 - Pw.length),
          Dw = Fw * Fw * 4;
        switch (ww.type) {
          case 0:
            Uw = new Uint8Array(Dw);
            break;
          case 2:
            Uw = new Uint16Array(Dw);
            break;
          case 1:
            Uw = new Float32Array(Dw)
        }
        for (let uw = Pw.length; uw < Lw; uw++)
          for (let Pw = 0; Pw < 6; Pw++) Kw._uploadArrayBufferViewToTexture(hw?.texture || ww, Uw, Pw, uw)
      }
      if (hw) {
        const Pw = ww._irradianceTexture;
        ww._irradianceTexture = null, Kw._releaseTexture(ww), hw._swapAndDie(ww), ww._irradianceTexture = Pw
      }
      Qw && Qw.dispose(), ew && (ww._lodTextureHigh && ww._lodTextureHigh._texture && (ww._lodTextureHigh._texture.isReady = !0), ww._lodTextureMid && ww._lodTextureMid._texture && (ww._lodTextureMid._texture.isReady = !0), ww._lodTextureLow && ww._lodTextureLow._texture && (ww._lodTextureLow._texture.isReady = !0))
    }

    function Xw(ww, Pw) {
      const Uw = (Pw = yw(Pw)).irradiance;
      if (!Uw) return;
      const Fw = new jw.g;
      Dw.o.FromArrayToRef(Uw.x, 0, Fw.x), Dw.o.FromArrayToRef(Uw.y, 0, Fw.y), Dw.o.FromArrayToRef(Uw.z, 0, Fw.z), Dw.o.FromArrayToRef(Uw.xx, 0, Fw.xx), Dw.o.FromArrayToRef(Uw.yy, 0, Fw.yy), Dw.o.FromArrayToRef(Uw.zz, 0, Fw.zz), Dw.o.FromArrayToRef(Uw.yz, 0, Fw.yz), Dw.o.FromArrayToRef(Uw.zx, 0, Fw.zx), Dw.o.FromArrayToRef(Uw.xy, 0, Fw.xy), ww._sphericalPolynomial = Fw
    }
    var Nw = Uw(55948);
    let bw = !1;
    class wP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, Pw, Uw, Fw, Dw) {
        if (Array.isArray(ww)) return;
        const uw = Cw(ww);
        if (uw) {
          Pw.width = uw.width, Pw.height = uw.width;
          try {
            bw || (bw = !0, ow.d.prototype._sphericalPolynomialTargetSize = 0, ow.d.prototype.forceSphericalPolynomialsRecompute = function() {
              this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
            }, Object.defineProperty(ow.d.prototype, "sphericalPolynomial", {
              get: function() {
                if (this._texture) {
                  if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
                  if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Nw.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ww => {
                    this._texture._sphericalPolynomial = ww, this._texture._sphericalPolynomialComputed = !0
                  }))), null
                }
                return null
              },
              set: function(ww) {
                this._texture && (this._texture._sphericalPolynomial = ww)
              },
              enumerable: !0,
              configurable: !0
            })), Xw(Pw, uw), Tw(Pw, ww, uw).then((() => {
              Pw.isReady = !0, Pw.onLoadedObservable.notifyObservers(Pw), Pw.onLoadedObservable.clear(), Fw && Fw()
            }), (ww => {
              Dw?.("Can not upload environment levels", ww)
            }))
          } catch (jw) {
            Dw?.("Can not upload environment file", jw)
          }
        } else Dw && Dw("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55970: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      f: () => Kw
    });
    var Fw = Uw(43259),
      Dw = Uw(43357),
      uw = Uw(42913),
      jw = Uw(42926),
      pw = Uw(43436);
    const ow = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class Lw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow;
        this._fullscreenViewport = new Dw.c(0, 0, 1, 1);
        const Uw = Pw.positions ?? ow.positions,
          uw = Pw.indices ?? ow.indices;
        this.engine = ww, this._vertexBuffers = {
          [Fw.l.PositionKind]: new Fw.l(ww, Uw, Fw.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = ww.createIndexBuffer(uw), this._indexBufferLength = uw.length, this._onContextRestoredObserver = ww.fUw.add((() => {
          this._indexBuffer = ww.createIndexBuffer(uw);
          for (const ww in this._vertexBuffers) {
            this._vertexBuffers[ww]._rebuild()
          }
        }))
      }
      setViewport() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(ww)
      }
      bindBuffers(ww) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, ww)
      }
      applyEffectWrapper(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = Pw, this.engine.stencilState.stencilTest = Uw, this.engine.enableEffect(ww.drawWrapper), this.bindBuffers(ww.effect), ww.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(ww) {
        return void 0 !== ww.renderTarget
      }
      render(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!ww.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const Uw = null === Pw ? null : this._isRenderTargetTexture(Pw) ? Pw.renderTarget : Pw;
        Uw && this.engine.bindFramebuffer(Uw), this.applyEffectWrapper(ww), this.draw(), Uw && this.engine.unBindFramebuffer(Uw), this.restoreStates()
      }
      dispose() {
        const ww = this._vertexBuffers[Fw.l.PositionKind];
        ww && (ww.dispose(), delete this._vertexBuffers[Fw.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.fUw.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class Kw {
      static RegisterShaderCodeProcessing(ww, Pw) {
        Pw ? Kw._CustomShaderCodeProcessing[ww ?? ""] = Pw : delete Kw._CustomShaderCodeProcessing[ww ?? ""]
      }
      static _GetShaderCodeProcessing(ww) {
        return Kw._CustomShaderCodeProcessing[ww] ?? Kw._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(ww) {
        this.options.name = ww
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
      set effect(ww) {
        this._drawWrapper.effect = ww
      }
      constructor(ww) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new uw.c(void 0, !0), this.onApplyObservable = new uw.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...ww,
          name: ww.name || "effectWrapper",
          engine: ww.engine,
          uniforms: ww.uniforms || ww.uniformNames || [],
          uniformNames: void 0,
          samplers: ww.samplers || ww.samplerNames || [],
          samplerNames: void 0,
          attributeNames: ww.attributeNames || ["position"],
          uniformBuffers: ww.uniformBuffers || [],
          defines: ww.defines || "",
          useShaderStore: ww.useShaderStore || !1,
          vertexUrl: ww.vertexUrl || ww.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: ww.fragmentShader || "pass",
          indexParameters: ww.indexParameters,
          blockCompilation: ww.blockCompilation || !1,
          shaderLanguage: ww.shaderLanguage || 0,
          onCompiled: ww.onCompiled || void 0,
          extraInitializations: ww.extraInitializations || void 0,
          extraInitializationsAsync: ww.extraInitializationsAsync || void 0,
          useAsPostProcess: ww.useAsPostProcess ?? !1,
          allowEmptySourceTexture: ww.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), ww.vertexUrl || ww.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.fUw.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new pw.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const Pw = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, Pw, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Fw = arguments.length > 2 ? arguments[2] : void 0,
          Dw = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, Dw && this._importPromises.push(...Dw);
        const uw = this.options.engine.isWebGPU && !Kw.ForceGLSL;
        this._gatherImports(uw, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(uw && this._webGPUReady ? Uw.e(413).then((() => Uw(67030))) : Uw.e(414).then((() => Uw(67036)))), void 0 !== Fw && Fw(uw, this._importPromises), uw && this._webGPUReady && (this.options.shaderLanguage = 1), ww || this.updateEffect(Pw)
      }
      updateEffect() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Fw = arguments.length > 3 ? arguments[3] : void 0,
          Dw = arguments.length > 4 ? arguments[4] : void 0,
          uw = arguments.length > 5 ? arguments[5] : void 0,
          pw = arguments.length > 6 ? arguments[6] : void 0,
          ow = arguments.length > 7 ? arguments[7] : void 0;
        const Lw = Kw._GetShaderCodeProcessing(this.name);
        if (Lw?.defineCustomBindings) {
          const Fw = Pw?.slice() ?? [];
          Fw.push(...this.options.uniforms);
          const Dw = Uw?.slice() ?? [];
          Dw.push(...this.options.samplers), ww = Lw.defineCustomBindings(this.name, ww, Fw, Dw), Pw = Fw, Uw = Dw
        }
        this.options.defines = ww || "";
        const tw = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let ew;
        ew = this.options.extraInitializationsAsync ? async () => {
          await (tw?.()), await this.options.extraInitializationsAsync()
        }: tw, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: pw ?? this._shaderPath.vertex,
          fragment: ow ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: Pw || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: Uw || this.options.samplers,
          defines: null !== ww ? ww : "",
          fallbacks: null,
          onCompiled: Dw ?? this.options.onCompiled,
          onError: uw ?? null,
          indexParameters: Fw || this.options.indexParameters,
          processCodeAfterIncludes: Lw?.processCodeAfterIncludes ? (ww, Pw) => Lw.processCodeAfterIncludes(this.name, ww, Pw) : null,
          processFinalCode: Lw?.processFinalCode ? (ww, Pw) => Lw.processFinalCode(this.name, ww, Pw) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: ew
        }, this.options.engine) : this._drawWrapper.effect = new jw.d(this._shaderPath, this.options.attributeNames, Pw || this.options.uniforms, Uw || this.options.samplerNames, this.options.engine, ww, void 0, Dw || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, ew), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !ww && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), Kw._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.jW().fUw.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    Kw.ForceGLSL = !1, Kw._CustomShaderCodeProcessing = {}
  },
  55948: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(43082),
      Dw = Uw(43094),
      uw = Uw(43077),
      jw = Uw(43085),
      pw = Uw(43146);
    class ow {
      constructor(ww, Pw, Uw, Fw) {
        this.name = ww, this.worldAxisForNormal = Pw, this.worldAxisForFileX = Uw, this.worldAxisForFileY = Fw
      }
    }
    class Lw {
      static _NearestPow2Floor(ww) {
        return ww <= 1 ? 1 : 1 << Math.floor(Math.log2(ww))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ww) {
        if (!ww.isCube) return null;
        ww.K4()?.jW().flushFramebuffer();
        const Pw = ww.getSize().width,
          Uw = ww._sphericalPolynomialTargetSize,
          Fw = Uw > 0 ? this._NearestPow2Floor(Uw) : 0,
          Dw = !ww.noMipmap && !0 === ww._texture?.generateMipMaps,
          uw = Fw > 0 && Fw < Pw && Dw,
          jw = uw ? Math.max(0, Math.round(Math.log2(Pw / Fw))) : 0,
          pw = uw ? Math.max(1, Math.floor(Pw / Math.pow(2, jw))) : Pw,
          ow = ww.readPixels(0, jw, void 0, !1),
          Lw = ww.readPixels(1, jw, void 0, !1);
        let Kw, tw;
        ww.isRenderTarget ? (Kw = ww.readPixels(3, jw, void 0, !1), tw = ww.readPixels(2, jw, void 0, !1)) : (Kw = ww.readPixels(2, jw, void 0, !1), tw = ww.readPixels(3, jw, void 0, !1));
        const ew = ww.readPixels(4, jw, void 0, !1),
          Qw = ww.readPixels(5, jw, void 0, !1),
          hw = ww.gammaSpace,
          Ew = Fw > 0 && Fw < Pw && !uw;
        return new Promise((ww => {
          Promise.all([Lw, ow, Kw, tw, ew, Qw]).then((Uw => {
            let [Dw, uw, jw, ow, Lw, Kw] = Uw, tw = pw;
            if (Ew) {
              const ww = 4;
              Dw = this._DownsampleFace(Dw, Pw, Fw, ww), uw = this._DownsampleFace(uw, Pw, Fw, ww), jw = this._DownsampleFace(jw, Pw, Fw, ww), ow = this._DownsampleFace(ow, Pw, Fw, ww), Lw = this._DownsampleFace(Lw, Pw, Fw, ww), Kw = this._DownsampleFace(Kw, Pw, Fw, ww), tw = Fw
            }
            const ew = {
              size: tw,
              right: uw,
              left: Dw,
              up: jw,
              down: ow,
              front: Lw,
              back: Kw,
              format: 5,
              type: Dw instanceof Float32Array ? 1 : 0,
              gammaSpace: hw
            };
            ww(this.ConvertCubeMapToSphericalPolynomial(ew))
          }))
        }))
      }
      static _AreaElement(ww, Pw) {
        return Math.atan2(ww * Pw, Math.sqrt(ww * ww + Pw * Pw + 1))
      }
      static _DownsampleFace(ww, Pw, Uw, Fw) {
        const Dw = ww instanceof Float32Array ? ww : Float32Array.from(ww),
          uw = Uw * Uw * Fw,
          jw = new Float32Array(uw),
          pw = Pw / Uw,
          ow = 1 / (pw * pw);
        for (let Kw = 0; Kw < Uw; Kw++) {
          const ww = Math.floor(Kw * pw),
            uw = Math.floor((Kw + 1) * pw);
          for (let Lw = 0; Lw < Uw; Lw++) {
            const tw = Math.floor(Lw * pw),
              ew = Math.floor((Lw + 1) * pw),
              Qw = (Kw * Uw + Lw) * Fw;
            for (let Uw = 0; Uw < Fw; Uw++) {
              let pw = 0;
              for (let jw = ww; jw < uw; jw++)
                for (let ww = tw; ww < ew; ww++) pw += Dw[(jw * Pw + ww) * Fw + Uw];
              jw[Qw + Uw] = pw * ow
            }
          }
        }
        if (ww instanceof Float32Array) return jw;
        const Lw = new(0, ww.constructor)(uw);
        for (let Kw = 0; Kw < uw; Kw++) Lw[Kw] = jw[Kw] + .5 | 0;
        return Lw
      }
      static ConvertCubeMapToSphericalPolynomial(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = Pw > 0 ? this._NearestPow2Floor(Pw) : 0;
        if (Uw > 0 && ww.size > Uw) {
          const Pw = 5 === ww.format ? 4 : 3,
            Fw = ["right", "left", "up", "down", "front", "back"],
            Dw = {};
          for (const uw of Fw) Dw[uw] = this._DownsampleFace(ww[uw], ww.size, Uw, Pw);
          ww = {
            ...ww,
            ...Dw,
            size: Uw
          }
        }
        const Fw = new uw.d;
        let ow = 0;
        const Lw = 2 / ww.size,
          Kw = Lw,
          tw = .5 * Lw,
          ew = tw - 1;
        for (let uw = 0; uw < 6; uw++) {
          const Pw = this._FileFaces[uw],
            Uw = ww[Pw.name];
          let Qw = ew;
          const hw = 5 === ww.format ? 4 : 3;
          for (let uw = 0; uw < ww.size; uw++) {
            let Ew = ew;
            for (let Kw = 0; Kw < ww.size; Kw++) {
              const ew = Pw.worldAxisForFileX.scale(Ew).add(Pw.worldAxisForFileY.scale(Qw)).add(Pw.worldAxisForNormal);
              ew.normalize();
              const Zw = this._AreaElement(Ew - tw, Qw - tw) - this._AreaElement(Ew - tw, Qw + tw) - this._AreaElement(Ew + tw, Qw - tw) + this._AreaElement(Ew + tw, Qw + tw);
              let gw = Uw[uw * ww.size * hw + Kw * hw + 0],
                Ww = Uw[uw * ww.size * hw + Kw * hw + 1],
                nw = Uw[uw * ww.size * hw + Kw * hw + 2];
              isNaN(gw) && (gw = 0), isNaN(Ww) && (Ww = 0), isNaN(nw) && (nw = 0), 0 === ww.type && (gw /= 255, Ww /= 255, nw /= 255), ww.gammaSpace && (gw = Math.pow((0, Dw.e)(gw), jw.i), Ww = Math.pow((0, Dw.e)(Ww), jw.i), nw = Math.pow((0, Dw.e)(nw), jw.i));
              const sw = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ww = Math.max(gw, Ww, nw);
                if (ww > sw) {
                  const Pw = sw / ww;
                  gw *= Pw, Ww *= Pw, nw *= Pw
                }
              } else gw = (0, Dw.e)(gw, 0, sw), Ww = (0, Dw.e)(Ww, 0, sw), nw = (0, Dw.e)(nw, 0, sw);
              const aw = new pw.e(gw, Ww, nw);
              Fw.addLight(ew, aw, Zw), ow += Zw, Ew += Lw
            }
            Qw += Kw
          }
        }
        const Qw = 6 * (4 * Math.PI) / 6 / ow;
        return Fw.scaleInPlace(Qw), Fw.convertIncidentRadianceToIrradiance(), Fw.convertIrradianceToLambertianRadiance(), uw.g.FromHarmonics(Fw)
      }
    }
    Lw._FileFaces = [new ow("right", new Fw.o(1, 0, 0), new Fw.o(0, 0, -1), new Fw.o(0, -1, 0)), new ow("left", new Fw.o(-1, 0, 0), new Fw.o(0, 0, 1), new Fw.o(0, -1, 0)), new ow("up", new Fw.o(0, 1, 0), new Fw.o(1, 0, 0), new Fw.o(0, 0, 1)), new ow("down", new Fw.o(0, -1, 0), new Fw.o(1, 0, 0), new Fw.o(0, 0, -1)), new ow("front", new Fw.o(0, 0, 1), new Fw.o(1, 0, 0), new Fw.o(0, -1, 0)), new ow("back", new Fw.o(0, 0, -1), new Fw.o(-1, 0, 0), new Fw.o(0, -1, 0))], Lw.MAX_HDRI_VALUE = 4096, Lw.PRESERVE_CLAMPED_COLORS = !1
  },
  55973: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Dispose: () => Ww,
      DumpData: () => gw,
      DumpDataAsync: () => Zw,
      DumpFramebuffer: () => Ew,
      DumpTools: () => nw,
      EncodeImageAsync: () => hw,
      RegisterDumpTools: () => aw
    });
    var Fw = Uw(43112),
      Dw = Uw(55970),
      uw = Uw(43206),
      jw = Uw(43094),
      pw = Uw(42917),
      ow = Uw(42929),
      Lw = Uw(43169),
      Kw = Uw(43117);
    let tw = null;
    async function ew() {
      return tw || (tw = async function() {
        const ww = pw.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        ww instanceof OffscreenCanvas && ow.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: Pw
        } = await Promise.resolve().then((() => Uw(42920)));
        if (!Pw.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const Fw = new Pw(ww, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        pw.d.Instances.pop(), pw.d.OnEnginesDisposedObservable.add((ww => {
          Fw && ww !== Fw && !Fw.xI && 0 === pw.d.Instances.length && Ww()
        })), Fw.getCaps().parallelShaderCompile = void 0;
        const uw = new Dw.c(Fw),
          {
            passPixelShader: jw
          } = await Uw.e(422).then((() => Uw(67089))),
          Lw = new Dw.f({
            engine: Fw,
            name: jw.name,
            fragmentShader: jw.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: ww,
          dumpEngine: {
            engine: Fw,
            renderer: uw,
            wrapper: Lw
          }
        }
      }()), await tw
    }
    let Qw = (() => {
      var ww;
      let Pw, Uw = [];
      return ww = class {
        static async EncodeImageAsync(ww, Pw, Uw, Fw, Dw, jw) {
          const pw = await ew(),
            ow = pw.dumpEngine;
          ow.engine.setSize(Pw, Uw, !0);
          const Lw = ow.engine.createRawTexture(ww, Pw, Uw, 5, !1, !Dw, 1);
          return ow.renderer.setViewport(), ow.renderer.applyEffectWrapper(ow.wrapper), ow.wrapper.effect._bindTexture("textureSampler", Lw), ow.renderer.draw(), Lw.dispose(), await new Promise(((ww, Pw) => {
            uw.f.ToBlob(pw.canvas, (Uw => {
              Uw ? ww(Uw) : Pw(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), Fw, jw)
          }))
        }
      }, (() => {
        const Dw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Pw = [Kw.f], (0, Fw.g)(ww, null, Pw, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: ww => "EncodeImageAsync" in ww,
            get: ww => ww.EncodeImageAsync
          },
          metadata: Dw
        }, null, Uw), Dw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Dw
        }), (0, Fw.h)(ww, Uw)
      })(), ww
    })();
    const hw = Qw.EncodeImageAsync;
    async function Ew(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        uw = arguments.length > 5 ? arguments[5] : void 0,
        jw = arguments.length > 6 ? arguments[6] : void 0;
      const pw = await Uw.readPixels(0, 0, ww, Pw);
      gw(ww, Pw, new Uint8Array(pw.buffer), Fw, Dw, uw, !0, void 0, jw)
    }
    async function Zw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        Dw = arguments.length > 4 ? arguments[4] : void 0,
        pw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Kw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tw = arguments.length > 7 ? arguments[7] : void 0;
      if (Uw instanceof Float32Array) {
        const ww = new Uint8Array(Uw.length);
        let Pw = Uw.length;
        for (; Pw--;) {
          const Fw = Uw[Pw];
          ww[Pw] = Math.round(255 * (0, jw.e)(Fw))
        }
        Uw = ww
      }
      const ew = await Qw.EncodeImageAsync(Uw, ww, Pw, Fw, pw, tw);
      void 0 !== Dw && uw.f.DownloadBlob(ew, Dw), ew.type !== Fw && ow.b.Warn(`DumpData: The requested mimeType '${Fw}' is not supported. The result has mimeType '${ew.type}' instead.`);
      const hw = await ew.arrayBuffer();
      return Kw ? hw : `data:${Fw};base64,${(0,Lw.i)(hw)}`
    }

    function gw(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== Dw || Fw || (Dw = ""), Zw(ww, Pw, Uw, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Dw, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((ww => {
        Fw && Fw(ww)
      }))
    }

    function Ww() {
      tw && (tw?.then((ww => {
        ww.canvas instanceof HTMLCanvasElement && ww.canvas.remove(), ww.dumpEngine && (ww.dumpEngine.engine.dispose(), ww.dumpEngine.renderer.dispose(), ww.dumpEngine.wrapper.dispose())
      })), tw = null)
    }
    const nw = {
      DumpData: gw,
      DumpDataAsync: Zw,
      DumpFramebuffer: Ew,
      Dispose: Ww
    };
    let sw = !1;

    function aw() {
      if (sw) return;
      sw = !0;
      uw.f.DumpData = gw, uw.f.DumpDataAsync = Zw, uw.f.DumpFramebuffer = Ew
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);